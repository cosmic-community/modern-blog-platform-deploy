import Link from 'next/link'
import { Post } from '@/types'

interface PostCardProps {
  post: Post
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category

  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {featuredImage && (
        <Link href={`/posts/${post.slug}`}>
          <img
            src={`${featuredImage.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-48 object-cover hover:opacity-90 transition-opacity"
            width={400}
            height={200}
          />
        </Link>
      )}
      
      <div className="p-6">
        {category && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium mb-3 hover:bg-primary/20 transition-colors"
          >
            {category.title}
          </Link>
        )}
        
        <Link href={`/posts/${post.slug}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-primary transition-colors">
            {post.title}
          </h3>
        </Link>
        
        {author && (
          <div className="flex items-center mt-4">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={author.title}
                className="w-8 h-8 rounded-full mr-2"
                width={32}
                height={32}
              />
            )}
            <div className="text-sm">
              <Link
                href={`/authors/${author.slug}`}
                className="text-gray-900 font-medium hover:text-primary"
              >
                {author.title}
              </Link>
              <p className="text-gray-600">
                {new Date(post.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}