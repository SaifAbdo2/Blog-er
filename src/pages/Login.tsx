import { Link } from "react-router-dom"
function Login() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-lg shadow-md w-96">

        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          className="border p-3 w-full mb-4"
          placeholder="Email"
        />

        <input
          className="border p-3 w-full mb-4"
          placeholder="Password"
          type="password"
        />

        <button className="bg-blue-600 text-white p-3 w-full rounded">
          Login
        </button>

        <p className="mt-4 text-center">
        Don't have an account?{" "}
         <Link to="/register" className="text-blue-600 font-bold">
         Sign up here
         </Link>
        </p>
      </div>

    </main>
  )
}

export default Login