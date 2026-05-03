from app.models.project_model import Project
from app.models.project_member_model import ProjectMember

def create_project(db, data, user):

    project = Project(
        title=data.title,
        description=data.description,
        created_by=user.id
    )

    db.add(project)
    db.commit()
    db.refresh(project)

    return project


def add_project_member(db, project_id, user_id):

    member = ProjectMember(
        project_id=project_id,
        user_id=user_id
    )

    db.add(member)
    db.commit()

    return member