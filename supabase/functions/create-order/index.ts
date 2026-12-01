// Creates a Razorpay order and records it. Secrets: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const { amount, purpose, name, ping } = await req.json();
    if (ping) return json({ ok: true }); // warm-up call from the website
    const donor = name ? String(name).slice(0, 80) : null;
    const rupees = Math.floor(Number(amount));
    if (!rupees || rupees < 1 || rupees > 500000) return json({ error: 'Invalid amount' }, 400);

    const keyId = Deno.env.get('RAZORPAY_KEY_ID')!, secret = Deno.env.get('RAZORPAY_KEY_SECRET')!;
    const r = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Basic ' + btoa(`${keyId}:${secret}`) },
      body: JSON.stringify({ amount: rupees * 100, currency: 'INR', notes: { purpose: String(purpose || 'general').slice(0, 40), name: donor || '' } }),
    });
    const order = await r.json();
    if (!r.ok) { console.error('Razorpay order failed', r.status, JSON.stringify(order)); return json({ error: 'Could not create order' }, 502); }

    // Save the row (and tidy unpaid attempts older than a day) in the background, so the donor is not kept waiting
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const save = (async () => {
      const { error: dbErr } = await db.from('donations').insert({ order_id: order.id, amount_inr: order.amount / 100, donor_name: donor, purpose: String(purpose || 'general').slice(0, 40) });
      if (dbErr) console.error('donations insert failed', JSON.stringify(dbErr));
      await db.from('donations').delete().eq('status', 'created').lt('created_at', new Date(Date.now() - 24 * 3600 * 1000).toISOString());
    })();
    // deno-lint-ignore no-explicit-any
    const er = (globalThis as any).EdgeRuntime;
    if (er?.waitUntil) er.waitUntil(save); else await save;
    return json({ order_id: order.id, amount: order.amount, key_id: keyId });
  } catch (_) {
    return json({ error: 'Bad request' }, 400);
  }
});
