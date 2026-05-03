import { useEffect, useState } from "react"

import DashboardLayout from "@/components/layout/DashboardLayout"

import { Card } from "@/components/ui/card"

import { Input } from "@/components/ui/input"

import { Button } from "@/components/ui/button"

import {
  createProject,
  getProjects
} from "@/services/api"

export default function ProjectsPage() {

  const [title, setTitle] = useState("")

  const [description, setDescription] = useState("")

  const [projects, setProjects] = useState([])

  const [loading, setLoading] = useState(false)

  async function fetchProjects() {

    try {

      const data = await getProjects()

      setProjects(data)

    } catch (err) {

      console.log(err)
    }
  }

  useEffect(() => {

    fetchProjects()

  }, [])


  async function handleCreateProject() {

    if (!title || !description) {
      return alert("Fill all fields")
    }

    try {

      setLoading(true)

      await createProject({
        title,
        description
      })

      setTitle("")
      setDescription("")

      await fetchProjects()

    } catch (err) {

      console.log(err)

      alert("Failed to create project")

    } finally {

      setLoading(false)
    }
  }

  return (

    <DashboardLayout>

      <div className="space-y-6">

        <div>

          <h1 className="text-3xl font-bold">
            Projects
          </h1>

          <p className="text-muted-foreground">
            Manage all team projects
          </p>

        </div>

        <Card className="p-6 space-y-4">

          <h2 className="text-xl font-semibold">
            Create Project
          </h2>

          <Input
            placeholder="Project Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
          />

          <Input
            placeholder="Project Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <Button
            onClick={handleCreateProject}
            disabled={loading}
          >
            {
              loading
                ? "Creating..."
                : "Create Project"
            }
          </Button>

        </Card>

        <div className="grid grid-cols-3 gap-4">

          {
            projects.map((project) => (

              <Card
                key={project.id}
                className="p-4 space-y-2"
              >

                <h3 className="text-lg font-semibold">
                  {project.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {project.description}
                </p>

              </Card>
            ))
          }

        </div>

      </div>

    </DashboardLayout>
  )
}