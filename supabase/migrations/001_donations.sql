-- Donations ledger. Written only by Edge Functions (service role); no public access.
create table if not exists public.donations (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  order_id text unique not null,
  payment_id text,
  amount_paise integer not null check (amount_paise >= 100),
  purpose text,
  status text not null default 'created' check (status in ('created','paid','failed')),
  email text,
  contact text,
  method text
);
alter table public.donations enable row level security;  -- no policies = anon/authenticated cannot read or write

-- Contact form messages: anyone may insert, nobody can read via the public key.
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  contact text not null check (char_length(contact) between 1 and 200),
  message text not null check (char_length(message) between 1 and 5000)
);
alter table public.contact_messages enable row level security;
create policy "anyone can send a message" on public.contact_messages for insert to anon with check (true);

-- Table privileges (new Supabase projects do not auto-grant these)
grant usage on schema public to service_role, anon;
grant all on public.donations to service_role;
grant all on public.contact_messages to service_role;
grant insert on public.contact_messages to anon;
grant usage, select on all sequences in schema public to service_role, anon;
