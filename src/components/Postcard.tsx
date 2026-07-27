import { useState } from "react"

type Comment = {
  id: string
  post_id: string
  user_id: string
  author:string
  content: string
  created_at: string
}

type PostCardProps = {
  postId: string
  title: string
  author: string
  content: string
  likeCount: number
  likedByUser: boolean
  onToggleLike: (postId: string) => void
  comments: Comment[]                              // NEW
  onAddComment: (postId: string, content: string) => void  // NEW
  isLoggedIn: boolean                               // NEW
}

function PostCard({
  postId,
  title,
  author,
  content,
  likeCount,
  likedByUser,
  onToggleLike,
  comments,
  onAddComment,
  isLoggedIn
}: PostCardProps) {

  // Local UI state - only affects THIS card, doesn't need to live in Home.
  // Think of this like a private field on a MonoBehaviour instance:
  // each PostCard has its own independent copy.
  const [showComments, setShowComments] = useState(false)

  // Holds whatever the user is currently typing in the comment box.
  // This is a "controlled input" - the <textarea> value is driven by
  // this state variable, and every keystroke updates it via onChange.
  const [newComment, setNewComment] = useState("")

  function handleSubmitComment() {
    onAddComment(postId, newComment)
    setNewComment("") // clear the box after submitting
  }

  return (
    <article className="bg-white rounded-lg shadow-md p-6">

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="text-gray-500 mt-2">
        By {author}
      </p>

      <p className="mt-3 text-gray-600">
        {content}
      </p>

      <div className="mt-5 flex gap-6">

        <button onClick={() => onToggleLike(postId)}>
          {likedByUser ? "❤️" : "🤍"} {likeCount} Likes
        </button>

        {/* Toggles the comments section open/closed */}
        <button onClick={() => setShowComments(!showComments)}>
          💬 {comments.length} Comments
        </button>

      </div>

      {/* Only rendered when showComments is true.
          This is React's version of an if-statement in your render -
          "condition && <jsx>" means: only show the JSX if condition is true. */}
       {showComments && (
      <div className={comments.length > 0 ? "mt-4 border-t pt-4" : "mt-4"}>

       {/* List of existing comments - only rendered if there are any */}
       {comments.length > 0 && (
       <ul className="space-y-3 mb-4">
        {comments.map((comment) => (
          <li
            key={comment.id}
            className="bg-gray-50 rounded-lg px-3 py-2 border border-gray-100"
           >
           <p className="text-sm font-semibold text-black">
              {comment.author.split("@")[0]}
           </p>
           <p className="text-sm text-gray-600 mt-0.5">
              {comment.content}
           </p>
          </li>
        ))}
      </ul>
    )}

    {isLoggedIn ? (
      <div className="flex gap-2">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..."
          className="flex-1 border rounded px-3 py-2 text-sm"
        />
        <button
          onClick={handleSubmitComment}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm"
        >
          Post
        </button>
      </div>
    ) : (
      <p className="text-gray-400 text-sm">Log in to leave a comment.</p>
    )}

  </div>
)}

    </article>
  )
}

export default PostCard