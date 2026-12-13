'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function sendMagicLink() {
    const address = email.trim()
    if (!address) {
      setError('Enter your email first.')
      return
    }

    setLoading(true)
    setError('')
    setMessage('')
    try {
      const { error: magicLinkError } = await supabase.auth.signInWithOtp({
        email: address,
        options: {
          emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`,
          shouldCreateUser: false,
        },
      })
      if (magicLinkError) {
        setError(/rate limit|too many/i.test(magicLinkError.message) ? 'Email delivery is temporarily rate limited. Please use Sign In with your password or try again later.' : 'We could not send a sign-in link. Please use your password or try again later.')
        return
      }
      setMessage('If an account exists for this email, a secure sign-in link is on its way.')
    } catch {
      setError('We could not send a sign-in link. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback` },
      })
      if (signUpError) {
        if (/rate limit|too many/i.test(signUpError.message) || signUpError.status === 429) {
          const { error: fallbackError } = await supabase.auth.signInWithOtp({
            email: email.trim(),
            options: {
              emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${window.location.origin}/auth/callback`,
              shouldCreateUser: false,
            },
          })
          if (!fallbackError) {
            setMessage('Supabase is temporarily limiting signup emails. If your account was already created, click Sign In or use the secure magic link sent to your email.')
          } else {
            setMessage('Supabase is temporarily limiting signup emails. If your account was already created, click Sign In directly or try again later.')
          }
        } else if (/password/i.test(signUpError.message)) {
          setError('Choose a stronger password.')
        } else {
          setError('Unable to create access with those details.')
        }
        return
      }
      if (data.session) {
        router.replace('/onboarding')
        return
      }
      setMessage('Account created. Confirm your email, then return to sign in.')
    } catch {
      setError('We could not complete signup. Please try Sign In if your account may already exist, or try again later.')
    } finally {
      setLoading(false)
    }
  }

  return <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-foreground"><form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-white/[0.08] bg-card p-8 shadow-2xl"><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">HENVALT // CREATE ACCESS</p><h1 className="mt-4 text-3xl font-semibold tracking-tight">Start your recovery engine.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Your account begins with 50 recovery credits and a secure merchant workspace.</p><div className="mt-8 space-y-4"><label className="block text-sm">Email<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-lg border border-white/[0.1] bg-background px-3 py-3 outline-none focus:border-foreground" /></label><label className="block text-sm">Password<input required minLength={8} type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-white/[0.1] bg-background px-3 py-3 outline-none focus:border-foreground" /></label></div>{error && <p role="alert" className="mt-4 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{error}</p>}{message && <p className="mt-4 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-200">{message}</p>}<button disabled={loading} className="mt-7 w-full rounded-lg bg-foreground px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-background disabled:opacity-50">{loading ? 'Creating access…' : 'Create account'}</button><button type="button" disabled={loading} onClick={sendMagicLink} className="mt-3 w-full rounded-lg border border-white/[0.1] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-white/25 disabled:opacity-50">Send magic link instead</button><p className="mt-5 text-center text-sm text-muted-foreground">Already have access? <Link href="/login" className="text-foreground underline">Sign in</Link></p></form></main>
}
