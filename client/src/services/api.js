import axios from "axios"

import { supabase } from "@/lib/supabase"

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL
})

api.interceptors.request.use(

  async (config) => {

    const {
      data: { session }
    } = await supabase.auth.getSession()

    if (session?.access_token) {

      config.headers.Authorization =
        `Bearer ${session.access_token}`
    }

    return config
  }
)

export async function createProject(data) {

  const response = await api.post(
    "/projects/",
    data
  )

  return response.data
}

export async function getProjects() {

  const response = await api.get(
    "/projects/"
  )

  return response.data
}

export async function createTask(data) {

  const response = await api.post(
    "/tasks/",
    data
  )

  return response.data
}


export async function getTasks() {

  const response = await api.get(
    "/tasks/"
  )

  return response.data
}

export async function getDashboardStats() {

  const response = await api.get(
    "/dashboard/"
  )

  return response.data
}


export async function updateTaskStatus(
  taskId,
  status
) {

  const response = await api.patch(
    `/tasks/${taskId}/status`,
    { status }
  )

  return response.data
}

export default api
