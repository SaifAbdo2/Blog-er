type PostCardProps = {
  title: string
  author: string
  content: string
  likes: number
}

function PostCard({
  title,
  author,
  content,
  likes
}: PostCardProps) {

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

        <button>
          ❤️ {likes} Likes
        </button>

        <button>
          💬 Comments
        </button>

      </div>

    </article>
  )
}

export default PostCard