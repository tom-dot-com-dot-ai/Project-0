import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { SignupForm } from '@/components/SignupForm'
import Link from 'next/link'

export default async function SignupPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    redirect('/')
  }

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold tracking-wider uppercase inline-block mb-4">
            Cluster
          </Link>
          <h1 className="text-2xl font-bold uppercase tracking-wider mb-2">Create Account</h1>
          <p className="text-charcoal/70">Join Cluster and start organizing</p>
        </div>
        <SignupForm />
        <p className="text-center mt-6 text-sm text-charcoal/60">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-orange font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

