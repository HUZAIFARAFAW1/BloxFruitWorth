-- BloxFruitsWorth: Trade Ads table
-- Run this in the Supabase SQL Editor (https://supabase.com/dashboard > your project > SQL Editor)

create table if not exists public.trade_ads (
  id uuid primary key default gen_random_uuid(),
  poster text not null,
  offering text not null,
  requesting text not null,
  server_link text,
  status text not null default 'active' check (status in ('active', 'completed')),
  offers_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists trade_ads_created_at_idx on public.trade_ads (created_at desc);
create index if not exists trade_ads_status_idx on public.trade_ads (status);

alter table public.trade_ads enable row level security;

-- Only the server (service role key) touches the table; no policies are needed.
-- If you later want direct client access, add policies here.
