# Modern Blog Platform

![App Preview](https://imgix.cosmicjs.com/9c286520-d548-11f0-a679-efa620642f73-photo-1517694712202-14dd9538aa97-1765316828047.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive blog platform built with Next.js 16 and powered by Cosmic CMS. Features beautiful content display, category filtering, author profiles, and markdown rendering.

## Features

- 📝 **Dynamic Blog Posts**: Fetch and display posts from Cosmic CMS with full markdown support
- 👤 **Author Profiles**: Dedicated pages for each author with bio and profile photos
- 🏷️ **Category System**: Filter posts by category with intuitive navigation
- 📱 **Responsive Design**: Mobile-first design that works beautifully on all devices
- 🎨 **Modern UI**: Clean, contemporary design with smooth animations
- 🚀 **Server-Side Rendering**: Fast page loads with Next.js App Router
- 🖼️ **Image Optimization**: Automatic image optimization with imgix
- 🔍 **SEO Friendly**: Proper meta tags and semantic HTML

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6938989f29f51b74cc1d1ca2&clone_repository=6938998d29f51b74cc1d1cd0)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a blog with posts, authors, and categories"

### Code Generation Prompt

> "Based on the content model I created for 'Create a content model for a blog with posts, authors, and categories', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16**: React framework with App Router for server-side rendering
- **React 19**: Latest React with Server Components support
- **TypeScript**: Type-safe development experience
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Cosmic SDK**: Headless CMS integration for content management
- **React Markdown**: Markdown rendering for blog content
- **Bun**: Fast package manager and runtime

## Getting Started

### Prerequisites

- Bun installed on your machine
- A Cosmic account with your blog content

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd modern-blog-platform
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

### Fetching Posts

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with author and category data
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch posts by category
const { objects: posts } = await cosmic.objects
  .find({ 
    type: 'posts',
    'metadata.category': categoryId 
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch single post
const { object: post } = await cosmic.objects
  .findOne({ 
    type: 'posts',
    slug: postSlug 
  })
  .depth(1)
```

### Fetching Authors and Categories

```typescript
// Fetch all authors
const { objects: authors } = await cosmic.objects
  .find({ type: 'authors' })
  .props(['id', 'title', 'slug', 'metadata'])

// Fetch all categories
const { objects: categories } = await cosmic.objects
  .find({ type: 'categories' })
  .props(['id', 'title', 'slug', 'metadata'])
```

## Cosmic CMS Integration

This application uses your existing Cosmic content structure:

- **Posts**: Main blog content with markdown, featured images, authors, and categories
- **Authors**: Author profiles with names, bios, and profile photos
- **Categories**: Content organization with names and descriptions

All content is fetched server-side for optimal performance and SEO.

## Deployment Options

### Deploy to Vercel (Recommended for Next.js)

1. Push your code to GitHub
2. Import your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository to Netlify
3. Add environment variables in Netlify dashboard
4. Set build command: `bun run build`
5. Set publish directory: `.next`
6. Deploy!

## Project Structure

```
.
├── app/
│   ├── (pages)/
│   │   ├── authors/
│   │   ├── categories/
│   │   ├── posts/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── PostCard.tsx
│   ├── CategoryNav.tsx
│   └── CosmicBadge.tsx
├── lib/
│   └── cosmic.ts
├── types.ts
└── package.json
```

## Learn More

- [Cosmic Documentation](https://www.cosmicjs.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

<!-- README_END -->