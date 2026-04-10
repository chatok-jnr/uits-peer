import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import BlogCard from '../components/BlogCard'
import { BLOG_POSTS, CATEGORIES } from '../data/posts'

const STATS = [
  { value: '120+', label: 'Articles Published' },
  { value: '48',   label: 'Student Authors' },
  { value: '5',    label: 'Departments' },
  { value: '2k+',  label: 'Monthly Readers' },
]

export default function Home() {
  const { isAuth, login } = useAuth()
  const featured = BLOG_POSTS.filter(p => p.featured)
  const recent   = BLOG_POSTS.filter(p => !p.featured)

  return (
    <div className="bg-ink-50 dark:bg-dark-base">

      {/* ── Hero ──────────────────────────────────────── */}
      <section className="bg-white dark:bg-dark-elevated border-b border-ink-200 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand-500 dark:text-brandDark bg-brand-50 dark:bg-brandDark-dim px-3 py-1 rounded-full mb-5">
              Student Blog Platform
            </span>
            <h1 className="font-display text-4xl md:text-5xl text-ink-950 dark:text-text-primary leading-tight text-balance mb-5">
              Where UITS Students{' '}
              <em className="not-italic text-brand-500">Share & Grow</em>
            </h1>
            <p className="text-ink-500 dark:text-text-secondary text-lg leading-relaxed mb-8 max-w-lg">
              UITS Peer is a community-driven blog where students write about
              technology, study tips, career insights, and everything in between.
            </p>

            <div className="flex flex-wrap gap-3">
              {isAuth ? (
                <button className="px-6 py-3 bg-brand-500 text-white rounded-lg font-medium text-sm hover:bg-brand-600 transition-colors">
                  Write a Post
                </button>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="px-6 py-3 bg-brand-500 text-white rounded-lg font-medium text-sm hover:bg-brand-600 transition-colors"
                  >
                    Join the Community
                  </Link>
                  <Link
                    to="/blogs"
                    className="px-6 py-3 border border-ink-300 dark:border-white/20 text-ink-700 dark:text-text-secondary rounded-lg font-medium text-sm hover:border-ink-400 dark:hover:border-white/35 transition-colors"
                  >
                    Browse Blogs
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Stats card */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="bg-ink-50 dark:bg-dark-surface border border-ink-200 dark:border-white/10 rounded-2xl p-6 text-center"
              >
                <p className="font-display text-3xl font-bold text-brand-500">{value}</p>
                <p className="text-xs text-ink-500 dark:text-text-muted mt-1 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Category pills ────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-ink-500 dark:text-text-muted uppercase tracking-wider mr-1">
            Topics:
          </span>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className="px-3 py-1 rounded-full border border-ink-200 dark:border-white/15 text-xs text-ink-600 dark:text-text-secondary bg-white dark:bg-dark-surface hover:border-brand-400 dark:hover:border-brandDark-border hover:text-brand-600 dark:hover:text-brandDark transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured blogs ────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-display text-2xl text-ink-900 dark:text-text-primary">Featured Posts</h2>
          <button className="text-sm text-brand-500 hover:text-brand-700 transition-colors">
            View all →
          </button>
        </div>

        {/* First featured post — large */}
        <div className="mb-6">
          <BlogCard post={featured[0]} large />
        </div>

        {/* Rest of featured */}
        <div className="grid md:grid-cols-2 gap-6">
          {featured.slice(1).map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* ── CTA banner ───────────────────────────────── */}
      {!isAuth && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="bg-brand-500 rounded-2xl px-8 py-10 text-center">
            <h2 className="font-display text-2xl md:text-3xl text-white mb-3">
              Have something to share?
            </h2>
            <p className="text-brand-100 mb-6 max-w-md mx-auto text-sm leading-relaxed">
              Sign up and start writing for the UITS Peer community. Your
              experience could be exactly what another student needs to read.
            </p>
            <Link
              to="/signup"
              className="inline-block px-7 py-3 bg-white dark:bg-dark-overlay text-brand-600 dark:text-brandDark rounded-lg font-semibold text-sm hover:bg-brand-50 dark:hover:bg-white/10 transition-colors"
            >
              Get Started — it's free
            </Link>
          </div>
        </section>
      )}

      {/* ── Recent posts ─────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 pb-20">
        <h2 className="font-display text-2xl text-ink-900 dark:text-text-primary mb-6">More to Read</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {recent.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

    </div>
  )
}
