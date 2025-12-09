import Link from 'next/link'
import { Post } from '@/types'

interface HeroProps {
  post: Post
}

export default function Hero({ post }: HeroProps) {
  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category

  return (
    <div className="relative bg-gray-900">
      <div className="absolute inset-0 overflow-hidden">
        {featuredImage && (
          <img
            src={`${featuredImage.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover opacity-40"
            width={1200}
            height={600}
          />
        )}
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-3xl">
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block bg-primary text-white px-4 py-2 rounded-full text-sm font-medium mb-4 hover:bg-primary-dark transition-colors"
            >
              {category.title}
            </Link>
          )}
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {post.title}
          </h2>
          
          {author && (
            <div className="flex items-center text-white">
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                  alt={author.title}
                  className="w-10 h-10 rounded-full mr-3"
                  width={40}
                  height={40}
                />
              )}
              <div>
                <Link
                  href={`/authors/${author.slug}`}
                  className="font-medium hover:text-gray-200"
                >
                  {author.title}
                </Link>
                <p className="text-sm text-gray-300">
                  {new Date(post.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          )}
          
          <Link
            href={`/posts/${post.slug}`}
            className="inline-block mt-6 bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  )
}