import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

function authorized(request: NextRequest) {
  const secret = process.env.N8N_WEBHOOK_SECRET
  return Boolean(secret && request.headers.get('authorization') === `Bearer ${secret}`)
}
function client() {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY
  return url && key ? createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } }) : null
}

export async function POST(request: NextRequest) {
  if (!authorized(request)) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  const supabase = client()
  if (!supabase) return NextResponse.json({ error: 'Backend is not configured.' }, { status: 503 })
  let body: Record<string, unknown>
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 }) }
  const tenantId = String(body.tenant_id ?? '')
  const orderId = String(body.order_id ?? '')
  const status = String(body.status ?? 'ENGAGING')
  if (!/^[0-9a-f-]{36}$/i.test(tenantId) || !orderId || !['RECOVERED', 'ENGAGING', 'OUT_OF_CREDITS'].includes(status)) return NextResponse.json({ error: 'Invalid event payload.' }, { status: 400 })
  const updates: Record<string, unknown> = { status }
  if (body.customer_phone !== undefined) updates.customer_phone = String(body.customer_phone).slice(0, 40)
  if (body.cart_value !== undefined && Number.isFinite(Number(body.cart_value))) updates.cart_value = Number(body.cart_value)
  const { data, error } = await supabase.from('recovery_logs').update(updates).eq('user_id', tenantId).eq('order_id', orderId).select('id,status').maybeSingle()
  if (error) return NextResponse.json({ error: 'Unable to update recovery event.' }, { status: 500 })
  if (!data) return NextResponse.json({ error: 'Recovery event not found.' }, { status: 404 })
  return NextResponse.json({ updated: true, recovery_log_id: data.id, status: data.status })
}
