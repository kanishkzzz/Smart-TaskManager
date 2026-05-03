from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.middlewares.auth_middleware import get_current_user
from app.models.project_member_model import ProjectMember
from app.models.project_model import Project
from app.models.task_model import Task

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/")
def dashboard_stats(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    accessible_projects = (
        db.query(Project.id)
        .outerjoin(ProjectMember)
        .filter(
            (Project.created_by == current_user.id) |
            (ProjectMember.user_id == current_user.id)
        )
        .distinct()
        .subquery()
    )

    total_projects = db.query(accessible_projects.c.id).count()

    task_query = db.query(Task).filter(
        Task.project_id.in_(db.query(accessible_projects.c.id))
    )

    total_tasks = task_query.count()

    completed_tasks = task_query.filter(
        Task.status == "DONE"
    ).count()

    pending_tasks = task_query.filter(
        Task.status != "DONE"
    ).count()

    return {
        "total_projects": total_projects,
        "total_tasks": total_tasks,
        "completed_tasks": completed_tasks,
        "pending_tasks": pending_tasks
    }
