import { NavLink } from 'react-router-dom'
import { useAuth } from '../../store/AuthContext'
import { useTheme } from '../../theme/ThemeContext'
import { Logo } from '../ui/Logo'

type NavItem = { to: string; label: string; end?: boolean }

const NAV_LINKS: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', end: true },
  { to: '/dashboard/clients', label: 'Clients' },
  { to: '/dashboard/payments', label: 'Payments' },
  { to: '/dashboard/analytics', label: 'Analytics' },
]

const ADMIN_LINK: NavItem = { to: '/dashboard/users', label: 'Users' }

export function NavBar() {
  const { theme, toggleTheme } = useTheme()
  const { user } = useAuth()

  const links = user?.is_admin ? [...NAV_LINKS, ADMIN_LINK] : NAV_LINKS

  return (
    <nav className="flex items-center justify-between border-b border-line bg-bg px-6 py-4">
      <Logo />
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-6">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `text-eyebrow uppercase transition-colors ${
                  isActive ? 'text-accent' : 'text-muted hover:text-fg'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          className="flex h-8 w-8 items-center justify-center rounded border border-line text-fg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <circle cx="12" cy="12" r="4" />
              <path
                strokeLinecap="round"
                d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  )
}
