import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom"

import AuthPage from "./pages/AuthPage"

import ProtectedRoute from "./routes/ProtectedRoute"

import DashboardPage from "./pages/DashboardPage"

import ProjectsPage from "./pages/ProjectsPage"

import TasksPage from "@/pages/TasksPage"

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/auth"
          element={<AuthPage />}
        />

        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TasksPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/dashboard" />}
        />

        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <ProjectsPage />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  )
}