from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db

from app.middlewares.auth_middleware import get_current_user

from app.schemas.task_schema import (
    TaskCreate,
    TaskStatusUpdate
)

from app.services.task_service import (
    create_task,
    update_task_status
)

from app.models.task_model import Task

router = APIRouter(prefix="/tasks")


@router.post("/")
def create_new_task(
    data: TaskCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    task = create_task(db, data, current_user)

    return task


@router.patch("/{task_id}/status")
def update_status(
    task_id: str,
    data: TaskStatusUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    if not task:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )

    updated_task = update_task_status(
        db,
        task,
        data.status
    )

    return updated_task