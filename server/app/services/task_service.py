from app.models.task_model import Task


def create_task(db, data, user):

    task = Task(
        title=data.title,
        description=data.description,
        project_id=data.project_id,
        assigned_to=data.assigned_to,
        due_date=data.due_date,
        created_by=user.id
    )

    db.add(task)
    db.commit()
    db.refresh(task)

    return task


def update_task_status(db, task, status):

    task.status = status

    db.commit()
    db.refresh(task)

    return task