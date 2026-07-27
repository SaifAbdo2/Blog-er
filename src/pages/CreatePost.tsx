import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../supabase/Client"

function CreatePost() {

  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")


async function handleCreatePost(){

  const { data: userData, error: userError } = await supabase.auth.getUser()

  if(userError){
    console.log("User error:", userError.message)
    return
  }


  const user = userData.user


  if(!user){
    console.log("No user logged in")
    return
  }


const { data, error } = await supabase
  .from("posts")
  .insert({
    title,
    content,
    user_id: user.id,
    author: user.email?.split("@")[0]
  })


  if(error){
    console.log("Post error:", error.message)
    return
  }


console.log("Post created:", data)

setTitle("")
setContent("")

navigate("/")

}


  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-lg shadow-md w-96">

        <h1 className="text-3xl font-bold mb-6">
          Create Post
        </h1>


        <input
          className="border p-3 w-full mb-4"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />


        <textarea
          className="border p-3 w-full mb-4 h-32"
          placeholder="Write your thoughts..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />


        <button
          onClick={handleCreatePost}
          className="bg-gray-500 text-white text-medium p-3 w-full rounded"
        >
          Publish
        </button>


      </div>

    </main>
  )
}

export default CreatePost