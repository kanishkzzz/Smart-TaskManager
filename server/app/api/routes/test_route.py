from fastapi import APIRouter, Depends

from app.middlewares.auth_middleware import get_current_user
from app.middlewares.role_middleware import require_role

router = APIRouter()


@router.get("/protected")
def protected_route(
    current_user=Depends(get_current_user)
):
    return {
        "message": "Protected route works",
        "user": current_user.email
    }


@router.get("/admin-only")
def admin_route(
    current_user=Depends(require_role("admin"))
):
    return {
        "message": "Admin route works"
    }
