import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/LoginForm'
import Link from 'next/link'

export default async function LoginPage() {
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
          <h1 className="text-2xl font-bold uppercase tracking-wider mb-2">Welcome Back</h1>
          <p className="text-charcoal/70">Sign in to your account</p>
        </div>
        <LoginForm />
        <p className="text-center mt-6 text-sm text-charcoal/60">
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" className="text-orange font-semibold hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}

