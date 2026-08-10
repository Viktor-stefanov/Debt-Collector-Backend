import { Link } from 'react-router-dom'
import { Logo } from '../shared/components/ui/Logo'
import { useTheme } from '../shared/theme/ThemeContext'

export function LandingNav() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="border-b border-line bg-bg px-6 md:px-8 lg:px-11 py-4 2xl:py-5">
      <nav className="mx-auto flex w-full max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl items-center gap-7">
        <Logo />
        {/* dropped below md so the mobile bar keeps room for the two auth actions */}
        <a
          href="#how-it-works"
          className="hidden text-eyebrow uppercase text-muted transition-colors hover:text-fg md:inline outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          How it works
        </a>
        <div className="ml-auto flex items-center gap-3.5">
          <Link
            to="/sign-up"
            className="text-eyebrow uppercase text-muted transition-colors hover:text-fg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Log in
          </Link>
          <Link
            to="/sign-up"
            className="inline-flex h-10 items-center rounded-card bg-accent px-4 text-button uppercase text-accent-fg transition-colors hover:bg-accent-hover outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {/* full label overflows narrow phones at this tracking */}
            <span className="sm:hidden">Sign up</span>
            <span className="hidden sm:inline">Create free account</span>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-10 w-10 items-center justify-center rounded border border-line text-fg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <circle cx="12" cy="12" r="4" />
                <path
                  strokeLinecap="round"
                  d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  )
}
