import { useEffect } from 'react'
import { Footer } from '../shared/components/layout/Footer'
import { LandingNav } from './LandingNav'
import { Hero } from './Hero'
import { AppPreview } from './AppPreview'
import { HowItWorks } from './HowItWorks'
import { CtaBand } from './CtaBand'

export function LandingPage() {
  // the browser's native hash jump fires before these sections mount, so redo it once they exist.
  // instant, not smooth: html has scroll-smooth for in-page clicks, but animating on arrival is wrong
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <LandingNav />
      <main className="flex-1">
        <Hero />
        <AppPreview />
        <HowItWorks />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
