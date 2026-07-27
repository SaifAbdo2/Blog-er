import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "../supabase/Client"
function Navbar() {
  const navigate = useNavigate()
  const [userEmail, setUserEmail] = useState("")


useEffect(() => {

  async function getUser(){

    const { data } = await supabase.auth.getUser()

    if(data.user){

      const username = data.user.email?.split("@")[0]

      setUserEmail(username || "")

    }

  }


  getUser()


  const { data: listener } = supabase.auth.onAuthStateChange(
    (_event, session) => {

      if(session?.user){

        const username = session.user.email?.split("@")[0]

        setUserEmail(username || "")

      }
      else{

        setUserEmail("")

      }

    }
  )


  return () => {

    listener.subscription.unsubscribe()

  }


}, [])

async function handleLogout(){

  await supabase.auth.signOut()
  navigate("/")
}
  return (
    <nav className=" fixed top-0 left-0 w-full flex items-center justify-between px-8 py-4 bg-gray-500 text-white z-50">

      <h1 className="text-2xl font-bold">
        Blog-er
      </h1>


      <div className="flex gap-6 items-center font-medium">

        <Link to="/">
          Home
        </Link>


        {userEmail ? (

         <>
        <span>
        Welcome, {userEmail}
        </span>

        <button
        onClick={handleLogout}
        >
        Logout
        </button>
        </>

        ) : (

          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Sign Up
            </Link>
          </>

        )}

      </div>

    </nav>
  )
}

export default Navbar