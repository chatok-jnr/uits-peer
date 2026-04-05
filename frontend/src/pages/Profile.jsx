import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'
import { BLOG_POSTS } from '../data/posts'

export default function Profile() {
  const { user, isAuth, logout } = useAuth()

  if (!isAuth) return <Navigate to="/" replace />

  return (
    <div className="bg-ink-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">

        {/* Profile card */}
        <div className="bg-white border border-ink-200 rounded-2xl p-8 mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-2xl font-display font-bold select-none shrink-0">
            {user.avatar}
          </div>
          <div className="text-center sm:text-left flex-1">
            <h1 className="font-display text-2xl text-ink-900">{user.name}</h1>
            <p className="text-ink-500 text-sm mt-1">{user.email}</p>
            <span className="inline-block mt-2 text-xs bg-brand-50 text-brand-600 font-semibold px-2 py-0.5 rounded-full">
              {user.role}
            </span>
          </div>
          <button
            onClick={logout}
            className="shrink-0 px-4 py-2 text-sm border border-ink-300 rounded-lg text-ink-600 hover:border-ink-400 hover:text-ink-800 transition-colors"
          >
            Sign Out
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[['Posts', '0'], ['Reads', '0'], ['Followers', '0']].map(([label, val]) => (
            <div key={label} className="bg-white border border-ink-200 rounded-xl p-5 text-center">
              <p className="font-display text-2xl font-bold text-ink-800">{val}</p>
              <p className="text-xs text-ink-500 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Placeholder empty state */}
        <div className="bg-white border border-ink-200 rounded-2xl p-10 text-center">
          <p className="font-display text-lg text-ink-700 mb-2">No posts yet</p>
          <p className="text-sm text-ink-400 mb-6">
            Share your knowledge with the UITS community.
          </p>
          <button className="px-6 py-2.5 bg-brand-500 text-white rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors">
            Write your first post
          </button>
        </div>
      </div>
    </div>
  )
}
