import { Link } from 'react-router-dom'

export function ComingSoonPage({ title }: { title: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <div className="rounded-card border border-line bg-surface p-8 text-center shadow-lacquer">
        <h1 className="font-display text-display-sm text-fg">{title}</h1>
        <p className="mt-2 text-body-sm text-muted">This page is coming soon.</p>
        <Link to="/sign-in" className="mt-4 inline-block text-body-sm text-accent">
          Back to sign in
        </Link>
      </div>
    </div>
  )
}
