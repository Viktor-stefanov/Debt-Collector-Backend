import { Link } from 'react-router-dom'

export function ComingSoonPage({ title }: { title: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <div className="rounded-lg border border-line bg-surface p-8 text-center">
        <h1 className="font-display text-2xl font-bold text-fg">{title}</h1>
        <p className="mt-2 text-muted">This page is coming soon.</p>
        <Link to="/login" className="mt-4 inline-block text-sm text-accent">
          Back to sign in
        </Link>
      </div>
    </div>
  )
}
