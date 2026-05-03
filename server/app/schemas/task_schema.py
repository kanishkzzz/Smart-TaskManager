from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel


class TaskCreate(BaseModel):

    title: str

    project_id: UUID

    deadline: Optional[datetime] = None


class TaskStatusUpdate(BaseModel):

    status: str


class TaskResponse(BaseModel):

    id: UUID

    title: str

    status: str

    project_id: UUID

    created_by: UUID

    deadline: Optional[datetime] = None

    created_at: datetime

    class Config:
        from_attributes = True
