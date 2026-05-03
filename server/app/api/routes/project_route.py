from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.middlewares.auth_middleware import get_current_user
from app.models.project_member_model import ProjectMember
from app.models.project_model import Project
from app.services.project_service import create_project as create_project_service
from app.services.project_service import add_project_member
from app.schemas.project_schema import (
    AddMemberSchema,
    ProjectCreate,
    ProjectResponse
)

router = APIRouter(
    prefix="/projects",
    tags=["Projects"]
)


@router.post("/", response_model=ProjectResponse)
def create_project(
    data: ProjectCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return create_project_service(db, data, current_user)


@router.get("/", response_model=list[ProjectResponse])
def get_projects(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    projects = (
        db.query(Project)
        .outerjoin(ProjectMember)
        .filter(
            (Project.created_by == current_user.id) |
            (ProjectMember.user_id == current_user.id)
        )
        .distinct()
        .all()
    )

    return projects


@router.post("/{project_id}/members")
def add_member(
    project_id: UUID,
    data: AddMemberSchema,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    project = db.get(Project, project_id)

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    if project.created_by != current_user.id:
        raise HTTPException(status_code=403, detail="Only project owners can add members")

    add_project_member(db, project_id, data.user_id, data.role)

    return {
        "message": "Member added"
    }
