import { Link, useNavigate } from "react-router-dom"
import type { SyntheticEvent } from "react"
import { useState } from "react"
import { supabase } from "../supabase/Client"

function Register() {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()


  async function handleRegister(e: SyntheticEvent<HTMLFormElement>) {

    e.preventDefault()

    setError("")

    if (!username.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields.")
      return
    }

    setIsSubmitting(true)

    try {

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            username: username.trim()
          }
        }
      })


      if (error) {
        setError(error.message)
        return
      }


      console.log("Signup successful:", data)

      navigate("/")


    } finally {

      setIsSubmitting(false)

    }
  }


  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-96">

        <h1 className="text-3xl font-bold mb-6">
          Create Account
        </h1>


        <form onSubmit={handleRegister}>

          <input
            className="border p-3 w-full mb-4"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isSubmitting}
            required
          />


          <input
            className="border p-3 w-full mb-4"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isSubmitting}
            required
          />


          <input
            className="border p-3 w-full mb-4"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isSubmitting}
            required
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
            {isSubmitting ? "Creating account..." : "Sign Up"}
          </button>

        </form>


        <p className="mt-4 text-center">
          Already have an account?{" "}
          <Link 
            to="/login"
            className="text-gray-500 font-bold"
          >
            Login here
          </Link>
        </p>

      </div>

    </main>
  )
}

export default Register