import { getCategory, getCategories, getPostsByCategory } from '@/lib/cosmic'
import { Category, Post } from '@/types'
import Header from '@/components/Header'
import PostCard from '@/components/PostCard'
import CategoryNav from '@/components/CategoryNav'
import Link from 'next/link'

export async function generateStaticParams() {
  const categories = await getCategories() as Category[]
  return categories.map((category) => ({
    slug: category.slug,
  }))
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategory(slug) as Category | null
  const categories = await getCategories() as Category[]

  if (!category) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Category Not Found</h1>
            <p className="text-gray-600 mb-8">The category you're looking for doesn't exist.</p>
            <Link href="/" className="text-primary hover:text-primary-dark font-medium">
              ← Back to Home
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const posts = await getPostsByCategory(category.id) as Post[]

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary-dark font-medium mb-8">
          ← Back to Home
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.title}</h1>
          {category.metadata?.description && (
            <p className="text-xl text-gray-600">{category.metadata.description}</p>
          )}
        </div>

        <CategoryNav categories={categories} currentCategory={category.slug} />

        <div className="mt-12">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No posts found in this category.</p>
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