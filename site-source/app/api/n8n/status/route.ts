import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const secret = process.env.N8N_WEBHOOK_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY
  if (!url || !key) return NextResponse.json({ error: 'Backend is not configured.' }, { status: 503 })
  let body: { recovery_log_id?: string; tenant_id?: string; order_id?: string; status?: string }
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 }) }
  const tenantId = body.tenant_id ?? ''
  const orderId = body.order_id ?? ''
  const status = body.status ?? ''
  if (!body.recovery_log_id || !/^[0-9a-f-]{36}$/i.test(tenantId) || !orderId || !['RECOVERED', 'ENGAGING', 'OUT_OF_CREDITS'].includes(status)) {
    return NextResponse.json({ error: 'A valid recovery_log_id, tenant_id, order_id, and status are required.' }, { status: 400 })
  }
  const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } })
  const { data, error } = await supabase
    .from('recovery_logs')
    .update({ status })
    .eq('id', body.recovery_log_id)
    .eq('user_id', tenantId)
    .eq('order_id', orderId)
    .select('id,status')
    .maybeSingle()
  if (error) return NextResponse.json({ error: 'Unable to update recovery status.' }, { status: 500 })
  if (!data) return NextResponse.json({ error: 'Recovery event not found.' }, { status: 404 })
  return NextResponse.json({ updated: true, recovery_log_id: data.id, status: data.status })
}
