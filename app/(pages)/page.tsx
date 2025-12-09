import { getPosts, getCategories } from '@/lib/cosmic'
import { Post, Category } from '@/types'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import PostCard from '@/components/PostCard'
import CategoryNav from '@/components/CategoryNav'

export const revalidate = 60 // Revalidate every 60 seconds

export default async function HomePage() {
  const posts = await getPosts() as Post[]
  const categories = await getCategories() as Category[]
  
  // Get featured post (most recent)
  const featuredPost = posts.length > 0 ? posts[0] : null

  return (
    <div className="min-h-screen">
      <Header />
      
      {featuredPost && <Hero post={featuredPost} />}
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CategoryNav categories={categories} currentCategory={null} />
        
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Posts</h2>
          
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No posts found. Start creating content in your Cosmic dashboard!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}