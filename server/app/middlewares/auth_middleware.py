from fastapi import (
    Header,
    HTTPException,
    Depends
)

from functools import lru_cache

from jose import jwt, JWTError

import requests

from uuid import UUID

from sqlalchemy.orm import Session

from app.core.config import settings

from app.core.database import get_db

from app.models.user_model import User


ASYMMETRIC_ALGORITHMS = {
    "RS256",
    "RS384",
    "RS512",
    "ES256",
    "ES384",
    "ES512"
}

LEGACY_SECRET_ALGORITHMS = {
    "HS256",
    "HS384",
    "HS512"
}


@lru_cache(maxsize=1)
def get_supabase_jwks():

    if not settings.SUPABASE_URL:

        raise HTTPException(
            status_code=500,
            detail="SUPABASE_URL is not configured"
        )

    jwks_url = (
        f"{settings.SUPABASE_URL.rstrip('/')}"
        "/auth/v1/.well-known/jwks.json"
    )

    try:

        response = requests.get(
            jwks_url,
            timeout=5
        )

        if response.status_code != 200:

            raise HTTPException(
                status_code=503,
                detail="Unable to fetch Supabase JWKS"
            )

        return response.json()

    except requests.RequestException:

        raise HTTPException(
            status_code=503,
            detail="Supabase auth service unavailable"
        )


def decode_supabase_token(token: str):

    header = jwt.get_unverified_header(token)

    algorithm = header.get("alg")

    if algorithm in LEGACY_SECRET_ALGORITHMS:

        if not settings.SUPABASE_JWT_SECRET:

            raise HTTPException(
                status_code=500,
                detail="SUPABASE_JWT_SECRET is not configured"
            )

        return jwt.decode(
            token,
            settings.SUPABASE_JWT_SECRET,
            algorithms=[algorithm],
            options={"verify_aud": False},
        )

    if algorithm not in ASYMMETRIC_ALGORITHMS:

        raise HTTPException(
            status_code=401,
            detail=f"Unsupported token algorithm: {algorithm}"
        )

    kid = header.get("kid")

    if not kid:

        raise HTTPException(
            status_code=401,
            detail="Invalid token: missing key id"
        )

    jwks = get_supabase_jwks()

    signing_key = next(
        (
            key for key in jwks.get("keys", [])
            if key.get("kid") == kid
        ),
        None
    )

    if not signing_key:

        raise HTTPException(
            status_code=401,
            detail="Invalid token: signing key not found"
        )

    return jwt.decode(
        token,
        signing_key,
        algorithms=[algorithm],
        options={"verify_aud": False},
    )


def get_current_user(
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):

    if not authorization:

        raise HTTPException(
            status_code=401,
            detail="Authorization header missing"
        )

    try:

        parts = authorization.split()

        if (
            len(parts) != 2
            or parts[0].lower() != "bearer"
        ):

            raise HTTPException(
                status_code=401,
                detail="Invalid auth scheme"
            )

        token = parts[1]

        payload = decode_supabase_token(token)

        user_email = payload.get("email")

        if not user_email:

            raise HTTPException(
                status_code=401,
                detail="Invalid token: missing email"
            )

        user_id = payload.get("sub")

        if not user_id:

            raise HTTPException(
                status_code=401,
                detail="Invalid token: missing subject"
            )

        try:

            user_uuid = UUID(user_id)

        except ValueError:

            raise HTTPException(
                status_code=401,
                detail="Invalid UUID in token"
            )

        user = db.get(User, user_uuid)

        if not user:

            user = db.query(User).filter(
                User.email == user_email
            ).first()

        if not user:

            metadata = payload.get("user_metadata") or {}

            user = User(
                id=user_uuid,
                email=user_email,
                full_name=(
                    metadata.get("full_name")
                    or metadata.get("name")
                    or user_email.split("@")[0]
                ),
                role="member"
            )

            db.add(user)

            db.commit()

            db.refresh(user)

        return user

    except HTTPException:
        raise

    except JWTError:

        raise HTTPException(
            status_code=401,
            detail="Authentication failed"
        )

    except Exception:

        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )