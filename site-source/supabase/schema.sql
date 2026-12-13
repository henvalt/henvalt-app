-- HENVALT multi-tenant Supabase schema
-- Apply through the Supabase MCP in this project.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  business_name text,
  shopify_domain text,
  twilio_sid text,
  twilio_token text,
  whatsapp_number text,
  groq_api_key text,
  credits_remaining integer not null default 50 check (credits_remaining >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.recovery_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  order_id text not null,
  customer_phone text not null,
  cart_value numeric(10, 2) not null check (cart_value >= 0),
  status text not null default 'ENGAGING'
    check (status in ('RECOVERED', 'ENGAGING', 'OUT_OF_CREDITS')),
  created_at timestamptz not null default now()
);

create index if not exists recovery_logs_user_created_idx
  on public.recovery_logs (user_id, created_at desc);
create index if not exists recovery_logs_user_order_idx
  on public.recovery_logs (user_id, order_id);

alter table public.profiles enable row level security;
alter table public.recovery_logs enable row level security;

drop policy if exists profiles_select_own on public.profiles;
drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_update_own on public.profiles;
drop policy if exists recovery_logs_select_own on public.recovery_logs;

create policy profiles_select_own on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy profiles_insert_own on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy profiles_update_own on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);
create policy recovery_logs_select_own on public.recovery_logs
  for select to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update on public.profiles to authenticated;
grant select on public.recovery_logs to authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, credits_remaining)
  values (new.id, coalesce(new.email, ''), 50)
  on conflict (id) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

drop function if exists public.deduct_credit(uuid);
create function public.deduct_credit(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles
  set credits_remaining = greatest(credits_remaining - 1, 0), updated_at = now()
  where id = p_user_id and credits_remaining > 0;
end;
$$;
revoke all on function public.deduct_credit(uuid) from public;
grant execute on function public.deduct_credit(uuid) to service_role;

drop function if exists public.consume_recovery_credit(uuid, text, text, numeric);
create function public.consume_recovery_credit(
  p_user_id uuid,
  p_order_id text,
  p_customer_phone text,
  p_cart_value numeric
)
returns public.recovery_logs
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_log public.recovery_logs;
begin
  update public.profiles
  set credits_remaining = credits_remaining - 1, updated_at = now()
  where id = p_user_id and credits_remaining > 0;

  if not found then
    insert into public.recovery_logs (user_id, order_id, customer_phone, cart_value, status)
    values (p_user_id, p_order_id, p_customer_phone, p_cart_value, 'OUT_OF_CREDITS')
    returning * into v_log;
    return v_log;
  end if;

  insert into public.recovery_logs (user_id, order_id, customer_phone, cart_value, status)
  values (p_user_id, p_order_id, p_customer_phone, p_cart_value, 'ENGAGING')
  returning * into v_log;
  return v_log;
end;
$$;
revoke all on function public.consume_recovery_credit(uuid, text, text, numeric) from public;
grant execute on function public.consume_recovery_credit(uuid, text, text, numeric) to service_role;
