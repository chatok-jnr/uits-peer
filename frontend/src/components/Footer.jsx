import { Link } from 'react-router-dom'

const FOOTER_LINKS = {
  Platform: [
    { label: 'Home',     to: '/' },
    { label: 'Blogs',    to: '/blogs' },
    { label: 'About',    to: '/about' },
  ],
  Community: [
    { label: 'Write for Us', to: '/write' },
    { label: 'Guidelines',   to: '/guidelines' },
    { label: 'Events',       to: '/events' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Use',   to: '/terms' },
    { label: 'Contact',        to: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-8">

        {/* Top row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">

          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-md bg-brand-500 flex items-center justify-center text-white font-display font-bold text-sm">
                UP
              </span>
              <span className="font-display font-semibold text-white text-lg">
                UITS <span className="text-brand-400">Peer</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-ink-400 max-w-xs">
              A student-run blog platform at UITS where peers share knowledge,
              experiences, and ideas — one post at a time.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-ink-500 mb-4">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-sm text-ink-400 hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-ink-700 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} UITS Peer. Built with ❤️ by chatok junior.
          </p>
          <p className="text-xs text-ink-600">
            University of Information Technology &amp; Sciences · Dhaka, Bangladesh
          </p>
        </div>
      </div>
    </footer>
  )
}
