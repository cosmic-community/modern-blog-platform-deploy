import { getPost, getPosts } from '@/lib/cosmic'
import { Post } from '@/types'
import Header from '@/components/Header'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = await getPosts() as Post[]
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug) as Post | null

  if (!post) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-8">The post you're looking for doesn't exist.</p>
            <Link href="/" className="text-primary hover:text-primary-dark font-medium">
              ← Back to Home
            </Link>
          </div>
        </main>
      </div>
    )
  }

  const author = post.metadata?.author
  const category = post.metadata?.category
  const featuredImage = post.metadata?.featured_image

  return (
    <div className="min-h-screen">
      <Header />
      
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back link */}
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary-dark font-medium mb-8">
          ← Back to Posts
        </Link>

        {/* Featured Image */}
        {featuredImage && (
          <div className="mb-8 rounded-lg overflow-hidden">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-auto"
              width={800}
              height={400}
            />
          </div>
        )}

        {/* Category */}
        {category && (
          <div className="mb-4">
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/20 transition-colors"
            >
              {category.title}
            </Link>
          </div>
        )}

        {/* Title */}
        <h1 className="text-5xl font-bold text-gray-900 mb-6">{post.title}</h1>

        {/* Author info */}
        {author && (
          <div className="flex items-center mb-8 pb-8 border-b border-gray-200">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-12 h-12 rounded-full mr-4"
                width={48}
                height={48}
              />
            )}
            <div>
              <Link
                href={`/authors/${author.slug}`}
                className="text-gray-900 font-medium hover:text-primary"
              >
                {author.title}
              </Link>
              <p className="text-gray-600 text-sm">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="prose-custom">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.metadata?.content || ''}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  )
}