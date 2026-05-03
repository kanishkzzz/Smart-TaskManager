import {
  useEffect,
  useState
} from "react"

import DashboardLayout from "@/components/layout/DashboardLayout"

import {
  Card
} from "@/components/ui/card"

import {
  Input
} from "@/components/ui/input"

import {
  Button
} from "@/components/ui/button"

import {
  createTask,
  getTasks,
  updateTaskStatus,
  getProjects
} from "@/services/api"

export default function TasksPage() {

  const [title, setTitle] = useState("")

  const [projectId, setProjectId] = useState("")

  const [tasks, setTasks] = useState([])

  const [projects, setProjects] = useState([])

  async function fetchTasks() {

    try {

      const data = await getTasks()

      setTasks(data)

    } catch (err) {

      console.log(err)
    }
  }

  async function fetchProjects() {

    try {

      const data = await getProjects()

      setProjects(data)

    } catch (err) {

      console.log(err)
    }
  }

  useEffect(() => {

    fetchTasks()

    fetchProjects()

  }, [])


  async function handleCreateTask() {

    if (!title || !projectId) {
      return alert("Fill all fields")
    }

    try {

      await createTask({
        title,
        project_id: projectId
      })

      setTitle("")

      setProjectId("")

      fetchTasks()

    } catch (err) {

      console.log(err)

      alert("Task creation failed")
    }
  }


  async function handleStatusUpdate(
    taskId,
    currentStatus
  ) {

    let nextStatus = "TODO"

    if (currentStatus === "TODO") {
      nextStatus = "IN_PROGRESS"
    }

    if (currentStatus === "IN_PROGRESS") {
      nextStatus = "DONE"
    }

    await updateTaskStatus(
      taskId,
      nextStatus
    )

    fetchTasks()
  }

  return (

    <DashboardLayout>

      <div className="space-y-6">

        <div>

          <h1 className="text-3xl font-bold">
            Tasks
          </h1>

          <p className="text-muted-foreground">
            Manage project tasks
          </p>

        </div>

        <Card className="p-6 space-y-4">

          <h2 className="text-xl font-semibold">
            Create Task
          </h2>

          <Input
            placeholder="Task Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <select
            className="
              border
              rounded-md
              h-10
              px-3
              bg-background
            "
            value={projectId}
            onChange={(e) =>
              setProjectId(e.target.value)
            }
          >

            <option value="">
              Select Project
            </option>

            {
              projects.map((project) => (

                <option
                  key={project.id}
                  value={project.id}
                >
                  {project.title}
                </option>
              ))
            }

          </select>

          <Button
            onClick={handleCreateTask}
          >
            Create Task
          </Button>

        </Card>

        <div className="grid grid-cols-3 gap-4">

          {
            tasks.map((task) => (

              <Card
                key={task.id}
                className="p-4 space-y-4"
              >

                <div>

                  <h3 className="text-lg font-semibold">
                    {task.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    Project ID: {task.project_id}
                  </p>

                </div>

                <div className="flex items-center justify-between">

                  <span
                    className="
                      text-xs
                      font-medium
                      border
                      rounded-full
                      px-3
                      py-1
                    "
                  >
                    {task.status}
                  </span>

                  <Button
                    size="sm"
                    onClick={() =>
                      handleStatusUpdate(
                        task.id,
                        task.status
                      )
                    }
                  >
                    Next Status
                  </Button>

                </div>

              </Card>
            ))
          }

        </div>

      </div>

    </DashboardLayout>
  )
}
