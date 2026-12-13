'use client'

import { FormEvent, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

type FormState = { business_name: string; shopify_domain: string; twilio_sid: string; twilio_token: string; whatsapp_number: string; groq_api_key: string }
const emptyForm: FormState = { business_name: '', shopify_domain: '', twilio_sid: '', twilio_token: '', whatsapp_number: '', groq_api_key: '' }

export default function OnboardingPage() {
  const router = useRouter()
  const supabase = createClient()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [userId, setUserId] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.replace('/login'); return }
      setUserId(data.user.id)
      const { data: profile } = await supabase.from('profiles').select('business_name,shopify_domain,twilio_sid,twilio_token,whatsapp_number,groq_api_key').eq('id', data.user.id).maybeSingle()
      if (profile) setForm({ ...emptyForm, ...profile })
      setLoading(false)
    })
  }, [router, supabase])

  function change(key: keyof FormState, value: string) { setForm((current) => ({ ...current, [key]: value })); setError('') }

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!userId || !form.business_name.trim() || !form.shopify_domain.trim()) { setError('Business name and Shopify domain are required.'); return }
    setSaving(true)
    const { error: saveError } = await supabase.from('profiles').update({ ...form, business_name: form.business_name.trim(), shopify_domain: form.shopify_domain.trim(), updated_at: new Date().toISOString() }).eq('id', userId)
    if (saveError) { setError('Unable to save your engine configuration.'); setSaving(false); return }
    router.replace('/console')
  }

  if (loading) return <main className="flex min-h-screen items-center justify-center bg-background text-muted-foreground"><p className="font-mono text-xs uppercase tracking-[0.2em]">Authenticating node…</p></main>
  const fields: Array<[keyof FormState, string, string, string]> = [['business_name', 'Store / Business Name', 'text', 'Acme Commerce'], ['shopify_domain', 'Shopify Store Domain', 'text', 'acme.myshopify.com'], ['twilio_sid', 'Twilio Account SID', 'text', 'AC...'], ['twilio_token', 'Twilio Auth Token', 'password', 'Auth token'], ['whatsapp_number', 'WhatsApp Sender Phone Number', 'text', 'whatsapp:+14155550123'], ['groq_api_key', 'Groq API Key', 'password', 'gsk_...']]
  return <main className="min-h-screen bg-background px-6 py-16 text-foreground"><section className="mx-auto max-w-2xl"><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">HENVALT // ENGINE CONFIGURATION</p><h1 className="mt-4 text-4xl font-semibold tracking-tight">Connect your recovery infrastructure.</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">Credentials are stored in your tenant profile and used only by your recovery workflow.</p><form onSubmit={submit} className="mt-10 grid gap-5 rounded-2xl border border-white/[0.08] bg-card p-6 sm:grid-cols-2 sm:p-8">{fields.map(([key, label, type, placeholder]) => <label key={key} className="block text-sm">{label}<input required={key === 'business_name' || key === 'shopify_domain'} type={type} value={form[key]} onChange={(event) => change(key, event.target.value)} placeholder={placeholder} autoComplete="off" className="mt-2 w-full rounded-lg border border-white/[0.1] bg-background px-3 py-3 font-mono text-sm outline-none focus:border-foreground" /></label>)}{error && <p role="alert" className="sm:col-span-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">{error}</p>}<button disabled={saving} className="sm:col-span-2 rounded-lg bg-foreground px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-background disabled:opacity-50">{saving ? 'Saving configuration…' : 'Activate engine'}</button></form></section></main>
}
