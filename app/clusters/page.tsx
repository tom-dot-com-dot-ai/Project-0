import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function ClustersPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch clusters where user is a member
  const { data: clusters, error } = await supabase
    .from('friend_clusters')
    .select(`
      *,
      cluster_members (
        *,
        user:users (*)
      )
    `)
    .eq('cluster_members.user_id', user.id)

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-charcoal/10 bg-cream-light/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-2xl font-bold tracking-wider uppercase">
              Cluster
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/events" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                Events
              </Link>
              <Link href="/clusters" className="text-sm font-medium tracking-wide uppercase text-orange">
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
            <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">Friend Clusters</h1>
            <p className="text-charcoal/70">Groups of friends you share events with</p>
          </div>
          <Link href="/clusters/new" className="btn-primary">
            + New Cluster
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-card mb-6">
            Error loading clusters: {error.message}
          </div>
        )}

        {clusters && clusters.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clusters.map((cluster: any) => (
              <div key={cluster.id} className="card hover:shadow-md transition-all duration-200">
                <h3 className="text-xl font-bold uppercase tracking-wider mb-4">{cluster.name}</h3>
                <div className="space-y-2">
                  <p className="text-sm text-charcoal/60 mb-3">
                    {cluster.cluster_members?.length || 0} members
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cluster.cluster_members?.slice(0, 5).map((member: any) => (
                      <div
                        key={member.user.id}
                        className="bg-charcoal/5 px-3 py-1 rounded text-sm font-medium"
                      >
                        {member.user.name || member.user.email.split('@')[0]}
                      </div>
                    ))}
                    {cluster.cluster_members && cluster.cluster_members.length > 5 && (
                      <div className="bg-charcoal/5 px-3 py-1 rounded text-sm font-medium">
                        +{cluster.cluster_members.length - 5}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-charcoal/60 mb-4">No clusters yet</p>
            <Link href="/clusters/new" className="btn-primary inline-block">
              Create Your First Cluster
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}

