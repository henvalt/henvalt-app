'use client'

import Link from 'next/link'
import { FormEvent, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

function authMessage(message: string) {
  if (/invalid login credentials|user not found|email not found|password/i.test(message)) return 'Invalid email or password.'
  if (/email not confirmed/i.test(message)) return 'Confirm your email before signing in.'
  if (/rate limit|too many/i.test(message)) return 'Too many attempts. Please try again shortly.'
  return 'Authentication failed. Please try again.'
}

export default function LoginPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.replace('/console')
    })
  }, [router, supabase])

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (signInError || !data.user) {
      setError(authMessage(signInError?.message ?? 'Unknown authentication error'))
      setLoading(false)
      return
    }

    const { data: profile } = await supabase.from('profiles').select('business_name').eq('id', data.user.id).maybeSingle()
    router.replace(profile?.business_name ? '/console' : '/onboarding')
  }

  return <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground"><form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-card p-8 shadow-2xl"><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">HENVALT // ACCESS</p><h1 className="mt-4 text-3xl font-semibold tracking-tight">Enter the recovery console.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Sign in to manage your autonomous revenue recovery pipeline.</p><div className="mt-8 space-y-4"><label className="block text-sm">Email<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-lg border border-white/[0.1] bg-background px-3 py-3 outline-none focus:border-foreground" /></label><label className="block text-sm">Password<input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-white/[0.1] bg-background px-3 py-3 outline-none focus:border-foreground" /></label></div>{error && <p role="alert" className="mt-4 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{error}</p>}<button disabled={loading} className="mt-7 w-full rounded-lg bg-foreground px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-background disabled:opacity-50">{loading ? 'Authenticating…' : 'Sign in'}</button><p className="mt-5 text-center text-sm text-muted-foreground">New merchant? <Link href="/signup" className="text-foreground underline">Create access</Link></p></form></main>
}
