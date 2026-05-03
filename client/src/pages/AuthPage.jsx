import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { supabase } from "@/lib/supabase"
import api from "@/services/api"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function AuthPage() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  async function signUp() {

    setLoading(true)
    setMessage("")

    try {

      const { data, error } =
        await supabase.auth.signUp({
          email,
          password
        })

      if (error) {
        setMessage(error.message)
        return
      }

      if (!data.session) {
        setMessage(
          "Check your email to verify account"
        )
        return
      }

      navigate("/dashboard")

    } catch (err) {

      setMessage("Signup failed")

    } finally {

      setLoading(false)
    }
  }

  async function signIn() {

    setLoading(true)
    setMessage("")

    try {

      const { error } =
        await supabase.auth.signInWithPassword({
          email,
          password
        })

      if (error) {
        setMessage(error.message)
        return
      }

      await api.get("/protected")

      navigate("/dashboard")

    } catch (err) {

      setMessage("Backend auth failed")

    } finally {

      setLoading(false)
    }
  }

  return (

    <div className="min-h-screen bg-background flex items-center justify-center p-6">

      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-background to-background" />

      <Card className="relative z-10 w-full max-w-md border-border/50 bg-card/70 backdrop-blur-xl p-8 shadow-2xl">

        <div className="space-y-2 mb-8">

          <h1 className="text-4xl font-bold tracking-tight">
            TaskFlow
          </h1>

          <p className="text-muted-foreground">
            Manage projects like a modern SaaS team
          </p>

        </div>

        <div className="space-y-4">

          <Input
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="h-11 bg-background/50"
          />

          <Input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="h-11 bg-background/50"
          />

          {
            message && (

              <div className="rounded-lg border border-border bg-muted p-3 text-sm">
                {message}
              </div>
            )
          }

          <Button
            className="w-full h-11 text-base"
            onClick={signIn}
            disabled={loading}
          >
            {
              loading
                ? "Loading..."
                : "Login"
            }
          </Button>

          <Button
            variant="outline"
            className="w-full h-11 text-base"
            onClick={signUp}
            disabled={loading}
          >
            Signup
          </Button>

        </div>

      </Card>

    </div>
  )
}