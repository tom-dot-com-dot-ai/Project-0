import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function ProfilePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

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
              <Link href="/clusters" className="text-sm font-medium tracking-wide uppercase hover:text-orange transition-colors">
                Clusters
              </Link>
              <Link href="/profile" className="text-sm font-medium tracking-wide uppercase text-orange">
                Profile
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold uppercase tracking-wider mb-8">Profile</h1>

        <div className="card space-y-6">
          <div>
            <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
              Name
            </label>
            <p className="text-lg">{profile?.name || 'Not set'}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
              Email
            </label>
            <p className="text-lg">{user.email}</p>
          </div>

          <div>
            <label className="block text-sm font-semibold uppercase tracking-wide mb-2">
              Member Since
            </label>
            <p className="text-lg">
              {profile?.created_at
                ? new Date(profile.created_at).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })
                : 'N/A'}
            </p>
          </div>

          <div className="pt-6 border-t border-charcoal/10">
            <form action="/auth/signout" method="post">
              <button type="submit" className="btn-secondary">
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}

