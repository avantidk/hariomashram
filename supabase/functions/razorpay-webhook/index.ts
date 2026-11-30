// Razorpay webhook: verifies signature, updates the donation. Deploy with --no-verify-jwt.
// Secret: RAZORPAY_WEBHOOK_SECRET
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');

Deno.serve(async (req) => {
  const body = await req.text();
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(Deno.env.get('RAZORPAY_WEBHOOK_SECRET')!),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const expected = hex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body)));
  if (expected !== req.headers.get('x-razorpay-signature')) return new Response('bad signature', { status: 401 });

  const evt = JSON.parse(body);
  const p = evt?.payload?.payment?.entity;
  if (!p?.order_id) return new Response('ignored');
  const status = evt.event === 'payment.captured' ? 'paid' : evt.event === 'payment.failed' ? 'failed' : null;
  if (!status) return new Response('ignored');

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  // never downgrade a paid donation
  await db.from('donations').update({ status, payment_id: p.id, email: p.email, contact: p.contact, method: p.method })
    .eq('order_id', p.order_id).neq('status', 'paid');
  return new Response('ok');
});
