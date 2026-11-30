-- Store donation amounts in rupees instead of paise
alter table public.donations drop constraint if exists donations_amount_paise_check;
alter table public.donations alter column amount_paise type numeric(12,2) using amount_paise / 100.0;
alter table public.donations rename column amount_paise to amount_inr;
alter table public.donations add constraint donations_amount_inr_check check (amount_inr >= 1);
