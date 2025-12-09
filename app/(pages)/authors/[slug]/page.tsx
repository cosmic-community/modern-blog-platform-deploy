import { getAuthor, getAuthors, getPosts } from '@/lib/cosmic'
import { Author, Post } from '@/types'
import Header from '@/components/Header'
import PostCard from '@/components/PostCard'
import Link from 'next/link'

export async function generateStaticParams() {
  const authors = await getAuthors() as Author[]
  return authors.map((author) => ({
    slug: author.slug,
  }))
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const author = await getAuthor(slug) as Author | null

  if (!author) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Author Not Found</h1>
            <p className="text-gray-600 mb-8">The author you're looking for doesn't exist.</p>
            <Link href="/" className="text-primary hover:text-primary-dark font-medium">
              ← Back to Home
            </Link>
          </div>
        </main>
      </div>
    )
  }

  // Get all posts and filter by author
  const allPosts = await getPosts() as Post[]
  const authorPosts = allPosts.filter(
    (post) => post.metadata?.author?.id === author.id
  )

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary-dark font-medium mb-8">
          ← Back to Home
        </Link>

        <div className="mb-12">
          <div className="flex items-start gap-6 mb-8">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-32 h-32 rounded-full"
                width={128}
                height={128}
              />
            )}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{author.title}</h1>
              {author.metadata?.bio && (
                <p className="text-lg text-gray-600">{author.metadata.bio}</p>
              )}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Posts by {author.title} ({authorPosts.length})
          </h2>
          
          {authorPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No posts found by this author.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {authorPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}