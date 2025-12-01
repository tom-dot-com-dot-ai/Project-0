import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { EventCard } from '@/components/EventCard'
import Link from 'next/link'

export default async function EventsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch events
  const { data: events, error } = await supabase
    .from('events')
    .select(`
      *,
      commitments (
        *,
        user:users (*)
      ),
      event_clusters (
        *,
        friend_cluster:friend_clusters (*)
      ),
      created_by_user:users!events_created_by_fkey (*)
    `)
    .order('date', { ascending: true })

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-charcoal/10 bg-cream-light/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold tracking-wider uppercase">
              Cluster
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/events" className="text-sm font-medium tracking-wide uppercase text-orange">
                Events
              </Link>
              <Link href="/clusters" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                Clusters
              </Link>
              <Link href="/profile" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                Profile
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">Events</h1>
            <p className="text-charcoal/70">All your upcoming events</p>
          </div>
          <Link href="/events/new" className="btn-primary">
            + New Event
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-card mb-6">
            Error loading events: {error.message}
          </div>
        )}

        {events && events.length > 0 ? (
          <div className="space-y-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} showRSVP={true} />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-charcoal/60 mb-4">No events yet</p>
            <Link href="/events/new" className="btn-primary inline-block">
              Create Your First Event
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}

