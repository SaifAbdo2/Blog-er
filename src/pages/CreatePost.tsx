import { useState } from "react"
import type { SyntheticEvent } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../supabase/Client"

function CreatePost() {

  const navigate = useNavigate()

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)


  async function handleCreatePost(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault()

    setError("")

    if (!title.trim()) {
      setError("Please enter a title.")
      return
    }

    if (!content.trim()) {
      setError("Please enter some content.")
      return
    }

    setIsSubmitting(true)

    try {

      const { data: userData, error: userError } = await supabase.auth.getUser()

      if (userError) {
        setError(userError.message)
        return
      }


      const user = userData.user


      if (!user) {
        setError("You must be logged in to create a post.")
        return
      }


      const { data, error } = await supabase
        .from("posts")
        .insert({
          title: title.trim(),
          content: content.trim(),
          user_id: user.id,
          author: user.user_metadata.username || user.email?.split("@")[0],
        })


      if (error) {
        setError(error.message)
        return
      }


      console.log("Post created:", data)

      setTitle("")
      setContent("")

      navigate("/")


    } finally {
      setIsSubmitting(false)
    }
  }


  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-8 rounded-lg shadow-md w-[600px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          Create Post
        </h1>


        <form onSubmit={handleCreatePost}>

          <input
            className="border p-3 w-full mb-4"
            placeholder="Post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
          />


          <textarea
            className="border p-3 w-full mb-4 h-32"
            placeholder="Write your thoughts..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isSubmitting}
          />


          {error && (
            <p className="text-red-500 text-sm mb-4 text-center">
              {error}
            </p>
          )}


          <button
            type="submit"
            disabled={isSubmitting}
            className="block mx-auto bg-gray-500 text-white p-3 w-42 rounded-lg hover:bg-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Publishing..." : "Publish"}
          </button>


        </form>

      </div>

    </main>
  )
}

export default CreatePost