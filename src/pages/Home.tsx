import PostCard from '../components/Postcard'
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { supabase } from "../supabase/Client"

type Post = {
  id: string
  title: string
  author: string
  content: string
}

type Like = {
  post_id: string
  user_id: string
}

//shape of a row from the "comments" table
type Comment = {
  id: string
  post_id: string
  user_id: string
  author: string  
  content: string
  created_at: string
}

function Home() {
  const navigate = useNavigate()

  const [posts, setPosts] = useState<Post[]>([])
  const [likes, setLikes] = useState<Like[]>([])
  const [comments, setComments] = useState<Comment[]>([]) // NEW
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)

  async function handleCreatePost() {
    const { data } = await supabase.auth.getSession()

    if (data.session) {
      navigate("/create-post")
    } else {
      navigate("/login")
    }
  }

  //Renamed in spirit (still same function) - now loads posts, likes, AND comments
  async function loadHomeData() {
    const { data: postsData, error: postsError } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false })

    if (postsError) {
      console.log("Fetch posts error:", postsError.message)
      return
    }

    const { data: likesData, error: likesError } = await supabase
      .from("likes")
      .select("post_id, user_id")

    if (likesError) {
      console.log("Fetch likes error:", likesError.message)
      return
    }

    //fetch all comments, oldest first so they read top-to-bottom naturally
    const { data: commentsData, error: commentsError } = await supabase
      .from("comments")
      .select("*")
      .order("created_at", { ascending: true })

    if (commentsError) {
      console.log("Fetch comments error:", commentsError.message)
      return
    }

    setPosts(postsData ?? [])
    setLikes(likesData ?? [])
    setComments(commentsData ?? []) // NEW
  }

async function toggleLike(postId: string) {
  if (!currentUserId) {
    navigate("/login")
    return
  }

  const alreadyLiked = likes.some(
    (like) => like.post_id === postId && like.user_id === currentUserId
  )

  // Optimistic update: change local state immediately, before the network call
  if (alreadyLiked) {
    setLikes((prev) =>
      prev.filter(
        (like) => !(like.post_id === postId && like.user_id === currentUserId)
      )
    )
  } else {
    setLikes((prev) => [...prev, { post_id: postId, user_id: currentUserId }])
  }

  // Now fire the actual request in the background
  if (alreadyLiked) {
    const { error } = await supabase
      .from("likes")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", currentUserId)

    if (error) {
      console.log("Unlike error:", error.message)
      // Roll back - put the like back since the delete failed
      setLikes((prev) => [...prev, { post_id: postId, user_id: currentUserId }])
    }
  } else {
    const { error } = await supabase
      .from("likes")
      .insert({ post_id: postId, user_id: currentUserId })

    if (error) {
      console.log("Like error:", error.message)
      // Roll back - remove the like since the insert failed
      setLikes((prev) =>
        prev.filter(
          (like) => !(like.post_id === postId && like.user_id === currentUserId)
        )
      )
    }
  }
}

//inserts a comment row for the given post, as the current user
  async function addComment(postId: string, content: string) {
    if (!currentUserId) {
      navigate("/login")
      return
    }

    if (!content.trim()) {
      return
    }

    // Get the current user's display name (falls back to email, then "Anonymous")
    const { data: userData } = await supabase.auth.getUser()
    const authorName =
      userData.user?.user_metadata?.full_name ??
      userData.user?.email ??
      "Anonymous"

    const { error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        user_id: currentUserId,
        author: authorName, 
        content: content.trim()
      })

    if (error) {
      console.log("Add comment error:", error.message)
      return
    }

    loadHomeData()
  }

  useEffect(() => {
    loadHomeData()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setCurrentUserId(session?.user?.id ?? null)
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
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
          {posts.map((post) => {
            const postLikes = likes.filter((like) => like.post_id === post.id)
            const likedByUser = currentUserId
              ? postLikes.some((like) => like.user_id === currentUserId)
              : false

            //only the comments that belong to this specific post
            const postComments = comments.filter((c) => c.post_id === post.id)

            return (
              <PostCard
                key={post.id}
                postId={post.id}
                title={post.title}
                author={post.author}
                content={post.content}
                likeCount={postLikes.length}
                likedByUser={likedByUser}
                onToggleLike={toggleLike}
                comments={postComments}     
                onAddComment={addComment}      
                isLoggedIn={!!currentUserId}   
              />
            )
          })}
        </div>
      </section>

    </main>
  )
}

export default Home