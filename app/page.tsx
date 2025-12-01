import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { EventCard } from '@/components/EventCard'
import { ClusterMap } from '@/components/ClusterMap'
import { TimelineView } from '@/components/TimelineView'

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // For MVP, show homepage regardless of auth status
  // In production, you might want to redirect unauthenticated users

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="border-b border-charcoal/10 bg-cream-light/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold tracking-wider uppercase">
              Cluster
            </Link>
            <nav className="flex items-center gap-6">
              {user ? (
                <>
                  <Link href="/events" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                    Events
                  </Link>
                  <Link href="/clusters" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                    Clusters
                  </Link>
                  <Link href="/profile" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                    Profile
                  </Link>
                  <form action="/auth/signout" method="post">
                    <button type="submit" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                      Sign Out
                    </button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/auth/login" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                    Login
                  </Link>
                  <Link href="/auth/signup" className="btn-primary text-sm">
                    Sign Up
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold tracking-wider uppercase mb-6">
            The marketplace for
            <br />
            <span className="text-gradient">going out</span>
            <br />
            with your friends
          </h1>
          <p className="text-xl text-charcoal/70 mb-10 max-w-2xl mx-auto">
            Organise events, track RSVPs, and never miss a night out with your crew.
            One link. One click. One commitment.
          </p>
          {!user && (
            <div className="flex gap-4 justify-center">
              <Link href="/auth/signup" className="btn-primary">
                Get Started
              </Link>
              <Link href="/auth/login" className="btn-secondary">
                Sign In
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card">
            <h3 className="text-xl font-bold uppercase mb-4 tracking-wider">One-Click Sharing</h3>
            <p className="text-charcoal/70">
              Paste a link, AI parses the details, share with your clusters. Done.
            </p>
          </div>
          <div className="card">
            <h3 className="text-xl font-bold uppercase mb-4 tracking-wider">Accountability</h3>
            <p className="text-charcoal/70">
              RSVP tracking with auto-commit logic. Your crew knows who&apos;s in.
            </p>
          </div>
          <div className="card">
            <h3 className="text-xl font-bold uppercase mb-4 tracking-wider">Visual Discovery</h3>
            <p className="text-charcoal/70">
              See all your friends&apos; events in one place. No more FOMO.
            </p>
          </div>
        </div>
      </section>

      {/* Example Views (for authenticated users) */}
      {user && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <h2 className="text-3xl font-bold uppercase tracking-wider mb-4">Your Events</h2>
            <p className="text-charcoal/70">See what&apos;s coming up with your crew</p>
          </div>
          
          {/* Timeline View */}
          <div className="mb-20">
            <TimelineView />
          </div>

          {/* Cluster Map */}
          <div className="mb-20">
            <h2 className="text-3xl font-bold uppercase tracking-wider mb-4">Your Clusters</h2>
            <ClusterMap />
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-charcoal/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-sm text-charcoal/60">
            <p className="uppercase tracking-wider font-semibold mb-2">Cluster</p>
            <p>The marketplace for going out with your friends.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

