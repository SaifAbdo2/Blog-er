import PostCard from '../components/Postcard'
import { Link } from "react-router-dom"
function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <section className="text-center">
        <h1 className="text-5xl font-bold">
          Welcome to Blog-er
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Share your thoughts with the world.
        </p>

      <Link to="/login"className="inline-block bg-blue-600 text-white mt-6 px-6 py-3 rounded-lg">
      Create Post
      </Link>
      </section>


      <section className="mt-10">
        <h2 className="text-3xl font-bold mb-6">
          Latest Posts
        </h2>

        <div className="space-y-6">
<PostCard
  title="My First Blog"
  author="Saif"
  content="Today I started learning React and it feels amazing."
  likes={23}
/>

<PostCard
  title="Understanding TypeScript"
  author="Alex"
  content="Types help us write safer applications."
  likes={15}
/>

<PostCard
  title="Building My First Website"
  author="John"
  content="Creating a blog platform from scratch."
  likes={8}
/>
        </div>
      </section>

    </main>
  )
}

export default Home