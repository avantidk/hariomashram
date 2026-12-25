// Contact form: saves the message, then emails it to the ashram through Resend.
// Deploy with --no-verify-jwt. Secret: RESEND_API_KEY
// The sender address below works without a domain only if the Resend account itself was opened with MAIL_TO.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const MAIL_TO = 'hoaddun@gmail.com';
const MAIL_FROM = 'Hariom Ashram Website <onboarding@resend.dev>';
const MAX_EMAILS_PER_HOUR = 30; // above this, messages are still saved but not emailed (spam protection)

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
};
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const b = await req.json();
    const name = String(b.name || '').trim(), contact = String(b.contact || '').trim(), message = String(b.message || '').trim();
    if (!name || !contact || !message || name.length > 200 || contact.length > 200 || message.length > 5000) return json({ error: 'Invalid message' }, 400);

    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { error } = await db.from('contact_messages').insert({ name, contact, message });
    if (error) { console.error('contact insert failed', JSON.stringify(error)); return json({ error: 'Could not save' }, 500); }

    // From here on the message is safe, so an email problem is only logged and never shown to the visitor
    try {
      const { count } = await db.from('contact_messages').select('id', { count: 'exact', head: true })
        .gte('created_at', new Date(Date.now() - 3600 * 1000).toISOString());
      if ((count ?? 0) > MAX_EMAILS_PER_HOUR) console.error('hourly email limit reached; message saved only');
      else {
        const isEmail = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(contact);
        const r = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}` },
          body: JSON.stringify({
            from: MAIL_FROM, to: [MAIL_TO], ...(isEmail ? { reply_to: contact } : {}),
            subject: `Website message from ${name.replace(/\s+/g, ' ')}`,
            text: `Name: ${name}\nEmail or phone: ${contact}\n\n${message}\n\n(Sent from the contact form on hariomashram.org)`,
          }),
        });
        if (!r.ok) console.error('Resend failed', r.status, await r.text());
      }
    } catch (e) { console.error('email failed', String(e)); }
    return json({ ok: true });
  } catch (_) {
    return json({ error: 'Bad request' }, 400);
  }
});
