import { Link } from "react-router-dom"
function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-blue-600 text-white">
      <h1 className="text-2xl font-bold">
        Blog-er
      </h1>

      <div className="flex gap-6">
        <Link to="/">
          Home
        </Link>

        <Link to="/login">
          Login
        </Link>

        <Link to="/register">
          Sign Up
        </Link>
      </div>
    </nav>
  )
}

export default Navbar