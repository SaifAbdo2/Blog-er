import { Link, useNavigate } from "react-router-dom"
import type { SyntheticEvent } from "react"
import { useState } from "react"
import { supabase } from "../supabase/Client"

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()
  

 async function handleLogin(e: SyntheticEvent<HTMLFormElement>) {
  e.preventDefault()

  setError("")

  if (!email.trim() || !password.trim()) {
    setError("Please enter your email and password.")
    return
  }

  setIsSubmitting(true)

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password
  })

  if (error) {
    setError(error.message)
    setIsSubmitting(false)
    return
  }

  console.log("Login successful:", data)

  setIsSubmitting(false)

  navigate("/")
}


  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-96">

        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

     <form onSubmit={handleLogin}>
        <input
          className="border p-3 w-full mb-4"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />


        <input
          className="border p-3 w-full mb-4"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        {error && (
        <p className="text-red-500 text-sm mb-4 text-center">
        {error}
        </p>
        )}

    <button
    type="submit"
    disabled={isSubmitting}
    className="bg-gray-500 text-white p-3 w-full rounded-lg hover:bg-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
     >
     {isSubmitting ? "Logging in..." : "Login"}
    </button>
    </form>

        <p className="mt-4 text-center">
          Don't have an account?{" "}
          <Link 
            to="/register"
            className="text-gray-500 font-bold"
          >
            Sign up here
          </Link>
        </p>


      </div>

    </main>
  )
}

export default Login