import crypto from 'node:crypto'
import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

function adminClient() {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_SECRET_KEY
  return url && key ? createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } }) : null
}

function validShopifySignature(rawBody: string, request: NextRequest) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET
  if (!secret) return process.env.NODE_ENV !== 'production'
  const received = request.headers.get('x-shopify-hmac-sha256')
  if (!received) return false
  const expected = crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('base64')
  return received.length === expected.length && crypto.timingSafeEqual(Buffer.from(received), Buffer.from(expected))
}

export async function POST(request: NextRequest) {
  const supabase = adminClient()
  if (!supabase) return NextResponse.json({ error: 'Webhook integration is not configured.' }, { status: 503 })
  const tenantId = request.nextUrl.searchParams.get('tenant_id')
  if (!tenantId || !/^[0-9a-f-]{36}$/i.test(tenantId)) return NextResponse.json({ error: 'Valid tenant_id is required.' }, { status: 400 })
  const rawBody = await request.text()
  if (!validShopifySignature(rawBody, request)) return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 })
  let payload: Record<string, unknown>
  try { payload = JSON.parse(rawBody) as Record<string, unknown> } catch { return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 }) }
  const orderId = String(payload.order_id ?? payload.id ?? `shopify_${Date.now()}`).slice(0, 120)
  const customer = payload.customer as Record<string, unknown> | undefined
  const customerPhone = String(payload.phone ?? customer?.phone ?? '').slice(0, 40)
  const cartValue = Number(payload.total_price ?? payload.cart_value ?? 0)
  if (!customerPhone || !Number.isFinite(cartValue) || cartValue < 0) return NextResponse.json({ error: 'Customer phone and valid cart value are required.' }, { status: 400 })

  const { data: log, error } = await supabase.rpc('consume_recovery_credit', { p_user_id: tenantId, p_order_id: orderId, p_customer_phone: customerPhone, p_cart_value: cartValue })
  if (error) return NextResponse.json({ error: 'Webhook processing failed.' }, { status: 500 })
  const status = log?.status ?? 'ENGAGING'
  if (status === 'OUT_OF_CREDITS') return NextResponse.json({ accepted: false, status, recovery_log_id: log.id }, { status: 402 })

  const n8nUrl = process.env.N8N_RECOVERY_WEBHOOK_URL
  if (n8nUrl) {
    await fetch(n8nUrl, { method: 'POST', headers: { 'content-type': 'application/json', ...(process.env.N8N_WEBHOOK_SECRET ? { authorization: `Bearer ${process.env.N8N_WEBHOOK_SECRET}` } : {}) }, body: JSON.stringify({ event: 'recovery.engaging', tenant_id: tenantId, recovery_log_id: log.id, order_id: orderId, customer_phone: customerPhone, cart_value: cartValue, shopify: payload }) }).catch(() => undefined)
  }
  return NextResponse.json({ accepted: true, status, recovery_log_id: log.id }, { status: 202 })
}
