import { Navigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "../supabase/Client"
import type { User } from "@supabase/supabase-js"

function ProtectedRoute({ children }: { children: React.ReactNode }) {

  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)


  useEffect(() => {

    async function checkUser() {

      const { data, error } = await supabase.auth.getUser()

      if(error){
        console.log("Auth error:", error.message)
      }

      setUser(data.user)
      setLoading(false)

    }


    checkUser()

  }, [])


if(loading){

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>
        Loading...
      </p>
    </div>
  )

}


  if(!user){

    return <Navigate to="/login" />

  }


  return children

}

export default ProtectedRoute