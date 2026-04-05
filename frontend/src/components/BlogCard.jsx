// Category badge color mapping
const CATEGORY_COLORS = {
  'Computer Science': 'bg-brand-50 text-brand-700',
  'Web Development':  'bg-emerald-50 text-emerald-700',
  'AI & ML':          'bg-purple-50 text-purple-700',
  'Student Life':     'bg-amber-50 text-amber-700',
  'Career':           'bg-rose-50 text-rose-700',
}

export default function BlogCard({ post, large = false }) {
  const badgeClass = CATEGORY_COLORS[post.category] ?? 'bg-ink-100 text-ink-600'

  return (
    /* Wrapper owns the shadow + translate so overflow-hidden on article doesn't clip it */
    <div
      className={`group cursor-pointer rounded-2xl
        transition-all duration-300 ease-out
        hover:-translate-y-1
        hover:shadow-[0_12px_32px_-4px_rgba(51,88,244,0.18),0_4px_12px_-2px_rgba(51,88,244,0.10)]`}
    >
      <article
        className={`bg-white rounded-2xl border border-ink-200 overflow-hidden flex flex-col h-full
          transition-colors duration-300 group-hover:border-brand-300 ${
          large ? 'md:flex-row' : ''
        }`}
      >
        {/* Placeholder image strip */}
        <div
          className={`bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center shrink-0
            transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
            large ? 'h-52 md:h-auto md:w-64' : 'h-44'
          }`}
        >
          <span className="font-display text-4xl text-brand-400 select-none">
            {post.category.slice(0, 2)}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 p-5 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-2xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${badgeClass}`}>
              {post.category}
            </span>
            <span className="text-ink-400 text-xs">{post.readTime}</span>
          </div>

          <h3
            className={`font-display font-semibold text-ink-900 leading-snug ${
              large ? 'text-xl' : 'text-lg'
            }`}
          >
            {post.title}
          </h3>

          <p className="text-sm text-ink-500 leading-relaxed flex-1">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-ink-200 flex items-center justify-center text-xs font-semibold text-ink-500 select-none">
                {post.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
              </span>
              <div>
                <p className="text-xs font-medium text-ink-700">{post.author}</p>
                <p className="text-2xs text-ink-400">{post.date}</p>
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
