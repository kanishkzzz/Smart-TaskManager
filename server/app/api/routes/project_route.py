from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db

from app.middlewares.auth_middleware import get_current_user
from app.middlewares.role_middleware import require_role

from app.schemas.project_schema import (
    ProjectCreate,
    AddMemberSchema
)

from app.services.project_service import (
    create_project,
    add_project_member
)

from app.models.project_model import Project

router = APIRouter(prefix="/projects")


@router.post("/")
def create_new_project(
    data: ProjectCreate,
    db: Session = Depends(get_db),
    current_user=Depends(require_role("admin"))
):

    project = create_project(db, data, current_user)

    return project


@router.get("/")
def get_projects(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    projects = db.query(Project).all()

    return projects


@router.post("/{project_id}/members")
def add_member(
    project_id: str,
    data: AddMemberSchema,
    db: Session = Depends(get_db),
    current_user=Depends(require_role("admin"))
):

    member = add_project_member(
        db,
        project_id,
        data.user_id
    )

    return member