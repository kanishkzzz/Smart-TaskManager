from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.dashboard_route import router as dashboard_router
from app.api.routes.test_route import router as test_router
from app.api.routes.project_route import router as project_router
from app.api.routes.task_route import router as task_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)   
app.include_router(dashboard_router)
app.include_router(test_router)
app.include_router(project_router)
app.include_router(task_router)


@app.get("/")
def root():
    return {"message": "Task Manager API Running"}