import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { supabase } from "../supabase/Client"

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()


  async function handleLogin(){

    console.log("Login started")


    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })


    if(error){
      console.log("Login error:", error.message)
      alert(error.message)
      return
    }


    console.log("Login successful:", data)

    alert("Logged in!")

    navigate("/")
  }


  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-96">

        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>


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


        <button
          onClick={handleLogin}
          className="bg-gray-500 text-white text-medium p-3 w-full rounded"
        >
          Login
        </button>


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