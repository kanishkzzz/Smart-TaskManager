import { useState } from "react"
import { supabase } from "../lib/supabase"
import api from "../services/api"

export default function AuthPage() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function signUp() {

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    })

    console.log(data)
    console.error(error)

    if (error) {
      alert(error.message)
      return
    }

    alert("Signup successful")
  }

  async function signIn() {

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert(error.message)
      return
    }

    try {

      const response = await api.get("/protected")

      console.log(response.data)

      alert("Backend auth working")

    } catch (err) {

      console.error(err)

      alert("Backend auth failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">

      <div className="w-[350px] space-y-4">

        <input
          className="border p-2 w-full"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="border px-4 py-2 w-full"
          onClick={signIn}
        >
          Login
        </button>

        <button
          className="border px-4 py-2 w-full"
          onClick={signUp}
        >
          Signup
        </button>

      </div>
    </div>
  )
}