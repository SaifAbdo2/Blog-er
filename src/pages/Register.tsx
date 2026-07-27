import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { supabase } from "../supabase/Client"

function Register() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()
async function handleRegister(){

  console.log("register started")

  const { data, error } = await supabase.auth.signUp({
    email,
    password
  })

if(error){
  console.log("Signup error:", error)
  return
}

console.log("Signup successful:", data)
alert("Account created!")
    navigate("/")
}

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-96">

        <h1 className="text-3xl font-bold mb-6">
          Create Account
        </h1>

       <input
       className="border p-3 w-full mb-4"
       placeholder="Username"
       value={username}
       onChange={(e) => setUsername(e.target.value)}
       />

        <input
        className="border p-3 w-full mb-4"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        />

        <input
        className="border p-3 w-full mb-4"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        />

<button
  onClick={handleRegister}
  className="bg-gray-500 text-white text-medium p-3 w-full rounded"
>
  Sign Up
</button>

       <p className="mt-4 text-center">
        Already have an account?{" "}
        <Link to="/login" className="text-gray-500 font-bold">
         Login here
        </Link>
      </p>
      </div>

    </main>
  )
}

export default Register