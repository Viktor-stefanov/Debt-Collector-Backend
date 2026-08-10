import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <rect x="3" y="9" width="4" height="12" />
      <circle cx="5" cy="4.5" r="2" />
      <path d="M11 9v12M11 13.5c0-2.5 2-4.5 4.5-4.5S20 11 20 13.5V21" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-4 w-4">
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-bg px-6 md:px-8 lg:px-11 py-6">
      <div className="mx-auto w-full max-w-7xl 2xl:max-w-8xl 3xl:max-w-9xl">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
            <a href="#" aria-label="LinkedIn" className="flex h-8 w-8 items-center justify-center rounded text-muted outline-none transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <LinkedInIcon />
            </a>
            <a href="#" aria-label="X" className="flex h-8 w-8 items-center justify-center rounded text-muted outline-none transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <XIcon />
            </a>
            <a href="#" aria-label="GitHub" className="flex h-8 w-8 items-center justify-center rounded text-muted outline-none transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <GitHubIcon />
            </a>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <p className="text-micro text-muted">© {year} Client Tracker. All rights reserved.</p>
          <div className="flex items-center gap-4 text-micro">
            <Link to="/privacy" className="text-muted transition-colors hover:text-fg">
              Privacy
            </Link>
            <Link to="/terms" className="text-muted transition-colors hover:text-fg">
              Terms
            </Link>
            <Link to="/security" className="text-muted transition-colors hover:text-fg">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
