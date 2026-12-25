-- Public totals for the campaign progress bars: only purpose + sum, never donor details.
-- Counts online donations paid since the start time below. Earlier money is already in
-- the `raised` figures in src/campaigns.mjs, and the website adds the two together.
create or replace function public.campaign_totals()
returns table (purpose text, total numeric)
language sql stable security definer set search_path = ''
as $$
  select d.purpose, sum(d.amount_inr)
  from public.donations d
  where d.status = 'paid'
    and d.created_at >= timestamptz '2026-12-25 13:46:00+00'
    and d.purpose in ('fodder', 'medical', 'meal', 'celebrate', 'token')
  group by d.purpose
$$;
revoke all on function public.campaign_totals() from public;
grant execute on function public.campaign_totals() to anon, authenticated;
