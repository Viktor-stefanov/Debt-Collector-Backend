import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <div className="rounded-card border border-line bg-surface p-8 text-center shadow-lacquer">
        <p className="text-eyebrow uppercase text-accent">404</p>
        <h1 className="mt-1 font-display text-display-sm text-fg">Page not found</h1>
        <p className="mt-2 text-body-sm text-muted">That address does not match anything here.</p>
        <Link to="/" className="mt-4 inline-block text-body-sm text-accent">
          Back to home
        </Link>
      </div>
    </div>
  )
}
