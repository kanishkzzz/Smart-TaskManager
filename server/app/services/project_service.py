from app.models.project_model import Project
from app.models.project_member_model import ProjectMember


def create_project(db, data, user):

    project = Project(
        title=data.title,
        description=data.description,
        created_by=user.id
    )

    db.add(project)
    db.flush()

    db.add(ProjectMember(
        project_id=project.id,
        user_id=user.id,
        role="owner"
    ))

    db.commit()
    db.refresh(project)

    return project


def add_project_member(db, project_id, user_id, role="member"):

    member = ProjectMember(
        project_id=project_id,
        user_id=user_id,
        role=role.lower()
    )

    db.add(member)
    db.commit()
    db.refresh(member)

    return member
