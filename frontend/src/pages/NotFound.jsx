import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="font-mono text-6xl font-bold text-ink-200 dark:text-text-muted mb-4">404</p>
      <h1 className="font-display text-2xl text-ink-800 dark:text-text-primary mb-3">Page not found</h1>
      <p className="text-ink-500 dark:text-text-secondary text-sm mb-8 max-w-xs">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-5 py-2.5 bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  )
}
