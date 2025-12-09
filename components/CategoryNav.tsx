import Link from 'next/link'
import { Category } from '@/types'

interface CategoryNavProps {
  categories: Category[]
  currentCategory: string | null
}

export default function CategoryNav({ categories, currentCategory }: CategoryNavProps) {
  if (categories.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href="/"
        className={`px-4 py-2 rounded-full font-medium transition-colors ${
          currentCategory === null
            ? 'bg-primary text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        All Posts
      </Link>
      
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/categories/${category.slug}`}
          className={`px-4 py-2 rounded-full font-medium transition-colors ${
            currentCategory === category.slug
              ? 'bg-primary text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {category.title}
        </Link>
      ))}
    </div>
  )
}