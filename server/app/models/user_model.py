import uuid

from sqlalchemy import (
    Column,
    String,
    DateTime
)

from sqlalchemy.dialects.postgresql import UUID

from sqlalchemy.orm import relationship

from sqlalchemy.sql import func

from app.core.database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    email = Column(
        String,
        unique=True,
        nullable=False
    )

    full_name = Column(
    String,
    nullable=True
    )

    role = Column(
        String,
        nullable=False,
        default="member",
        server_default="member"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    created_projects = relationship(
        "Project",
        back_populates="creator"
    )

    created_tasks = relationship(
        "Task",
        back_populates="creator"
    )

    memberships = relationship(
        "ProjectMember",
        back_populates="user",
        cascade="all, delete-orphan"
    )
