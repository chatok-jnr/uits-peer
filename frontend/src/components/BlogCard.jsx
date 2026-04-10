// Category badge color mapping
const CATEGORY_COLORS = {
  'Computer Science': 'bg-brand-50 dark:bg-brandDark-dim text-brand-700 dark:text-brandDark',
  'Web Development':  'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  'AI & ML':          'bg-purple-50 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300',
  'Student Life':     'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300',
  'Career':           'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300',
}

export default function BlogCard({ post, large = false }) {
  const badgeClass = CATEGORY_COLORS[post.category] ?? 'bg-ink-100 dark:bg-white/10 text-ink-600 dark:text-text-secondary'

  return (
    /* Wrapper owns the shadow + translate so overflow-hidden on article doesn't clip it */
    <div
      className={`group cursor-pointer rounded-2xl
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-[0_12px_32px_-4px_rgba(51,88,244,0.18),0_4px_12px_-2px_rgba(51,88,244,0.10)]`}
    >
      <article
        className={`bg-white dark:bg-dark-surface rounded-2xl border border-ink-200 dark:border-white/10 overflow-hidden flex flex-col h-full
          transition-colors duration-300 group-hover:border-brand-300 dark:group-hover:border-brandDark-border ${
          large ? 'md:flex-row' : ''
        }`}
      >
        {/* Placeholder image strip */}
        <div
          className={`bg-gradient-to-br from-brand-100 to-brand-200 dark:from-brandDark-dim dark:to-brandDark-border flex items-center justify-center shrink-0
            transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
            large ? 'h-52 md:h-auto md:w-64' : 'h-44'
          }`}
        >
          <span className="font-display text-4xl text-brand-400 dark:text-brandDark select-none">
            {post.category.slice(0, 2)}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 p-5 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-2xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${badgeClass}`}>
              {post.category}
            </span>
            <span className="text-ink-400 dark:text-text-muted text-xs">{post.readTime}</span>
          </div>

          <h3
            className={`font-display font-semibold text-ink-900 dark:text-text-primary leading-snug ${
              large ? 'text-xl' : 'text-lg'
            }`}
          >
            {post.title}
          </h3>

          <p className="text-sm text-ink-500 dark:text-text-secondary leading-relaxed flex-1">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-ink-200 dark:bg-white/10 flex items-center justify-center text-xs font-semibold text-ink-500 dark:text-text-secondary select-none">
                {post.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
              </span>
              <div>
                <p className="text-xs font-medium text-ink-700 dark:text-text-secondary">{post.author}</p>
                <p className="text-2xs text-ink-400 dark:text-text-muted">{post.date}</p>
              </div>
            </div>

            <button className="text-xs font-medium text-brand-500 hover:text-brand-700 transition-colors">
              Read →
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
