from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel


class ProjectCreate(BaseModel):
    title: str
    description: Optional[str] = None


class AddMemberSchema(BaseModel):
    user_id: UUID
    role: str = "member"


class ProjectResponse(BaseModel):
    id: UUID
    title: str
    description: Optional[str] = None
    created_by: UUID
    created_at: datetime

    class Config:
        from_attributes = True
