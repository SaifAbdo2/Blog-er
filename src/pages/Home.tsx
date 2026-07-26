import PostCard from '../components/Postcard'
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "../supabase/Client"

function Home() {
  const navigate = useNavigate()
    const [posts, setPosts] = useState<any[]>([])

  async function handleCreatePost(){

  const { data } = await supabase.auth.getSession()

  if(data.session){

    navigate("/create-post")

  }
  else{

    navigate("/login")

  }

}
useEffect(() => {

async function getPosts(){

  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false })


  if(error){

    console.log("Fetch posts error:", error.message)
    return

  }


  console.log("Posts from database:", data)

  setPosts(data)

}


  getPosts()

}, [])
  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <section className="text-center">
        <h1 className="text-5xl font-bold">
          Welcome to Blog-er
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Share your thoughts with the world.
        </p>

      <button
      onClick={handleCreatePost}
      className="inline-block bg-blue-600 text-white mt-6 px-6 py-3 rounded-lg"
      >
      Create Post
      </button>
      </section>


      <section className="mt-10">
        <h2 className="text-3xl font-bold mb-6">
          Latest Posts
        </h2>

        <div className="space-y-6">
{posts.map((post) => (

  <PostCard
    key={post.id}
    title={post.title}
    author={post.author}
    content={post.content}
    likes={0}
  />

))}
        </div>
      </section>

    </main>
  )
}

export default Home