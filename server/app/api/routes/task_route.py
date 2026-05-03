from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.core.database import get_db
from app.middlewares.auth_middleware import get_current_user
from app.models.project_member_model import ProjectMember
from app.models.project_model import Project
from app.models.task_model import Task
from app.services.task_service import create_task as create_task_service
from app.services.task_service import update_task_status
from app.schemas.task_schema import (
    TaskCreate,
    TaskResponse,
    TaskStatusUpdate
)

router = APIRouter(
    prefix="/tasks",
    tags=["Tasks"]
)


@router.post(
    "/",
    response_model=TaskResponse
)
def create_task(
    data: TaskCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    project = (
        db.query(Project)
        .outerjoin(ProjectMember)
        .filter(
            Project.id == data.project_id,
            (Project.created_by == current_user.id) |
            (ProjectMember.user_id == current_user.id)
        )
        .first()
    )

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    return create_task_service(db, data, current_user)


@router.get(
    "/",
    response_model=list[TaskResponse]
)
def get_tasks(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    tasks = (
        db.query(Task)
        .join(Project)
        .outerjoin(ProjectMember)
        .filter(
            (Task.created_by == current_user.id) |
            (Project.created_by == current_user.id) |
            (ProjectMember.user_id == current_user.id)
        )
        .distinct()
        .all()
    )

    return tasks


@router.patch(
    "/{task_id}/status"
)
def update_status(
    task_id: UUID,
    data: TaskStatusUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    if data.status not in {"TODO", "IN_PROGRESS", "DONE"}:
        raise HTTPException(status_code=422, detail="Invalid task status")

    task = (
        db.query(Task)
        .join(Project)
        .outerjoin(ProjectMember)
        .filter(
            Task.id == task_id,
            (Task.created_by == current_user.id) |
            (Project.created_by == current_user.id) |
            (ProjectMember.user_id == current_user.id)
        )
        .first()
    )

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    update_task_status(db, task, data.status)

    db.refresh(task)

    return {
        "message": "Task updated",
        "task": TaskResponse.model_validate(task)
    }
