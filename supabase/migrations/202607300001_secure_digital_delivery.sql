create extension if not exists pgcrypto;

insert into storage.buckets (
  id,
  name,
  public,
  allowed_mime_types
)
values (
  'digital-products',
  'digital-products',
  false,
  array['application/zip', 'application/x-zip-compressed', 'application/pdf']
)
on conflict (id) do update
set public = false,
    allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  payment_id text unique not null,
  external_reference text,
  payer_email text not null,
  product_ids jsonb not null check (jsonb_typeof(product_ids) = 'array'),
  amount integer not null check (amount >= 0),
  currency text not null,
  payment_status text not null,
  email_status text,
  email_sent_at timestamptz,
  email_claimed_at timestamptz,
  email_error text,
  resend_email_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_deliveries (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  expires_at timestamptz not null,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  unique (order_id, product_id)
);

alter table public.orders enable row level security;
alter table public.order_deliveries enable row level security;
revoke all on public.orders from anon, authenticated;
revoke all on public.order_deliveries from anon, authenticated;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

create or replace function public.claim_order_email(p_payment_id text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  claimed_id uuid;
begin
  update public.orders
  set email_status = 'sending',
      email_claimed_at = now(),
      email_error = null
  where payment_id = p_payment_id
    and payment_status = 'approved'
    and email_sent_at is null
    and (
      email_status is null
      or email_status in ('pending', 'failed')
      or (email_status = 'sending' and email_claimed_at < now() - interval '10 minutes')
    )
  returning id into claimed_id;
  return claimed_id is not null;
end;
$$;

revoke all on function public.claim_order_email(text) from public, anon, authenticated;
grant execute on function public.claim_order_email(text) to service_role;

create or replace function public.renew_order_deliveries(
  p_payment_id text,
  p_ttl_hours integer default 72
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  target_order_id uuid;
begin
  select id into target_order_id
  from public.orders
  where payment_id = p_payment_id and payment_status = 'approved';

  if target_order_id is null then
    raise exception 'approved order not found';
  end if;

  update public.order_deliveries
  set id = gen_random_uuid(),
      expires_at = now() + make_interval(hours => greatest(p_ttl_hours, 1)),
      revoked_at = null
  where order_id = target_order_id;

  update public.orders
  set email_status = 'pending',
      email_sent_at = null,
      email_claimed_at = null,
      email_error = null,
      resend_email_id = null
  where id = target_order_id;
end;
$$;

revoke all on function public.renew_order_deliveries(text, integer) from public, anon, authenticated;
grant execute on function public.renew_order_deliveries(text, integer) to service_role;
