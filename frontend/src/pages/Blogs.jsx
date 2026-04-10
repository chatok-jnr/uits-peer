import { useState } from 'react'
import { Link } from 'react-router-dom'
import BlogCard from '../components/BlogCard'
import { useAuth } from '../context/AuthContext'
import { BLOG_POSTS, CATEGORIES } from '../data/posts'

export default function Blogs() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const { isAuth } = useAuth()

  const categoryFiltered =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter(p => p.category === activeCategory)

  const normalizedQuery = query.trim().toLowerCase()
  const filtered =
    normalizedQuery.length === 0
      ? categoryFiltered
      : categoryFiltered.filter(post =>
          [post.title, post.excerpt, post.author, post.category]
            .join(' ')
            .toLowerCase()
            .includes(normalizedQuery)
        )

  return (
    <div className="bg-ink-50 dark:bg-dark-base min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl text-ink-900 dark:text-text-primary mb-2">All Posts</h1>
            <p className="text-ink-500 dark:text-text-secondary text-sm">
              {filtered.length} {filtered.length === 1 ? 'article' : 'articles'} from UITS students
            </p>
          </div>
          <Link
            to={isAuth ? '/create-post' : '/signin'}
            className="px-6 py-2.5 bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors w-full sm:w-auto text-center"
          >
            Write your first post
          </Link>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search posts by title, topic, or author..."
            className="w-full rounded-xl border border-ink-200 dark:border-white/15 bg-white dark:bg-dark-surface px-4 py-3 text-sm text-ink-700 dark:text-text-secondary placeholder:text-ink-400 dark:placeholder:text-text-muted outline-none transition-colors focus:border-brand-400 dark:focus:border-brandDark"
          />
        </div>

        <div className="flex gap-2 flex-wrap mb-8">
          {['All', ...CATEGORIES].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-brand-500 text-white'
                  : 'bg-white dark:bg-dark-surface border border-ink-200 dark:border-white/15 text-ink-600 dark:text-text-secondary hover:border-brand-400 dark:hover:border-brandDark-border hover:text-brand-600 dark:hover:text-brandDark'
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
          <p className="text-center text-ink-400 dark:text-text-muted py-20">No posts found for your current filters.</p>
        )}
      </div>
    </div>
  )
}
