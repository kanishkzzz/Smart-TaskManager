from fastapi import (
    HTTPException,
    Depends
)

from app.middlewares.auth_middleware import (
    get_current_user
)


def require_role(required_role: str):

    def role_checker(
        current_user=Depends(get_current_user)
    ):

        if (
            current_user.role.lower()
            != required_role.lower()
        ):

            raise HTTPException(
                status_code=403,
                detail="Permission denied"
            )

        return current_user

    return role_checker


def admin_only(user):

    if user.role.lower() != "admin":

        raise HTTPException(
            status_code=403,
            detail="Admins only"
        )

    return user