from pydantic import BaseModel
from datetime import datetime


class TaskCreate(BaseModel):
    title: str
    description: str
    project_id: str
    assigned_to: str
    due_date: datetime


class TaskStatusUpdate(BaseModel):
    status: str