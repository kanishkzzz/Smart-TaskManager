from fastapi import Header, HTTPException, Depends
from jose import jwt, JWTError
from sqlalchemy.orm import Session
from app.core.config import settings
from app.core.database import get_db
from app.models.user_model import User

def get_current_user(
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):
    if not authorization:
        raise HTTPException(status_code=401, detail="Authorization header missing")

    try:
        # Robust splitting of the Bearer token
        parts = authorization.split()
        if len(parts) != 2 or parts[0].lower() != 'bearer':
            raise HTTPException(status_code=401, detail="Invalid auth scheme. Use 'Bearer <token>'")
        
        token = parts[1]

        # The Fix: Allow any algorithm the library supports to find the right one
        # Supabase default is HS256, but let's be safe.
        payload = jwt.decode(
            token,
            settings.SUPABASE_JWT_SECRET,
            algorithms=["HS256", "RS256"], 
            options={
                "verify_aud": False,  # Supabase uses 'authenticated'
                "verify_signature": True
            }
        )

        user_email = payload.get("email")
        if not user_email:
            raise HTTPException(status_code=401, detail="Invalid token: missing email claim")

        # Database Sync
        user = db.query(User).filter(User.email == user_email).first()

        if not user:
            user = User(
                email=user_email,
                full_name=payload.get("user_metadata", {}).get("full_name", "Unknown User"),
                role="member"
            )
            db.add(user)
            db.commit()
            db.refresh(user)

        return user

    except JWTError as e:
        # This will print the EXACT reason to your terminal
        print(f"JWT Decode Failed: {str(e)}")
        raise HTTPException(status_code=401, detail=f"Authentication failed: {str(e)}")
    except Exception as e:
        print(f"Auth Middleware Error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal Server Error")