import { useState } from 'react'
import BlogCard from '../components/BlogCard'
import { BLOG_POSTS, CATEGORIES } from '../data/posts'

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter(p => p.category === activeCategory)

  return (
    <div className="bg-ink-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">

        {/* Header */}
        <div className="mb-10">
          <h1 className="font-display text-3xl text-ink-900 mb-2">All Posts</h1>
          <p className="text-ink-500 text-sm">
            {BLOG_POSTS.length} articles from UITS students
          </p>
        </div>

        {/* Filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {['All', ...CATEGORIES].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-brand-500 text-white'
                  : 'bg-white border border-ink-200 text-ink-600 hover:border-brand-400 hover:text-brand-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-ink-400 py-20">No posts found in this category.</p>
        )}
      </div>
    </div>
  )
}
