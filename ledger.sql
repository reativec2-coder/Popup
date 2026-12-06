-- PlayChat server-side coin wallet. Run this FIRST, then steps.sql.
-- After it runs, pn_send CHARGES coins on the server. Deploy the new app files right after,
-- because old app versions have no wallet yet and their sends will say "not enough coins".
--
-- Tunables (edit the numbers below if you want, then re-run):
--   c_init     500   max starting balance when a wallet is first created from a phone's local coins
--   c_day_cap  1500  max coins one person can ADD per day from games/challenges/badges ("play")
--   c_max_call 1000  max coins accepted in one earn request
-- Step coins are separate and capped in steps.sql (50 per day).

create table if not exists public.pn_wallet (
  owner      text primary key,                       -- uid if signed in, else device id
  balance    int  not null default 0 check (balance >= 0),
  updated_at timestamptz not null default now()
);
create table if not exists public.pn_ledger (
  id         bigserial primary key,
  owner      text not null,
  delta      int  not null,
  reason     text not null,                          -- init | play | spend | send | steps
  created_at timestamptz not null default now()
);
create index if not exists pn_ledger_owner_reason_time on public.pn_ledger(owner, reason, created_at);
alter table public.pn_wallet enable row level security;
alter table public.pn_ledger enable row level security;
-- no policies on purpose: only the functions below can touch these tables.

-- who owns the coins for this device
create or replace function public.pn_owner(p_dev text)
returns text language sql stable security definer set search_path to 'public' as $$
  select coalesce(uid::text, dev) from pn_users where dev = p_dev
$$;
revoke all on function public.pn_owner(text) from public, anon, authenticated;

-- create the wallet on first use, return the balance. -1 = this device has no name yet.
create or replace function public.pn_wallet_sync(p_dev text, p_local int)
returns int language plpgsql security definer set search_path to 'public' as $$
declare
  c_init constant int := 500;
  u pn_users%rowtype; v_owner text; v_bal int;
begin
  select * into u from pn_users where dev = p_dev;
  if not found then return -1; end if;
  v_owner := coalesce(u.uid::text, u.dev);

  -- a guest who signed in keeps the coins they had as a guest
  if u.uid is not null
     and not exists (select 1 from pn_wallet where owner = v_owner)
     and exists (select 1 from pn_wallet where owner = u.dev) then
    update pn_wallet set owner = v_owner where owner = u.dev;
    update pn_ledger set owner = v_owner where owner = u.dev;
  end if;

  select balance into v_bal from pn_wallet where owner = v_owner;
  if not found then
    v_bal := least(greatest(coalesce(p_local, 0), 0), c_init);
    insert into pn_wallet(owner, balance) values (v_owner, v_bal) on conflict (owner) do nothing;
    insert into pn_ledger(owner, delta, reason) values (v_owner, v_bal, 'init');
    select balance into v_bal from pn_wallet where owner = v_owner;
  end if;
  return v_bal;
end $$;

-- the app reports a coin change it made locally; the server applies what it allows
create or replace function public.pn_wallet_apply(p_dev text, p_delta int)
returns table(bal int, applied int) language plpgsql security definer set search_path to 'public' as $$
declare
  c_day_cap  constant int := 1500;
  c_max_call constant int := 1000;
  v_owner text; v_cur int; v_amt int; v_used int; v_start timestamptz;
begin
  v_owner := pn_owner(p_dev);
  if v_owner is null then raise exception 'no such person'; end if;
  select balance into v_cur from pn_wallet where owner = v_owner for update;
  if not found then raise exception 'no wallet'; end if;

  v_amt := 0;
  if coalesce(p_delta, 0) > 0 then
    v_start := date_trunc('day', now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata';
    select coalesce(sum(delta), 0) into v_used from pn_ledger
      where owner = v_owner and reason = 'play' and created_at >= v_start;
    v_amt := greatest(0, least(least(p_delta, c_max_call), c_day_cap - v_used));
    if v_amt > 0 then
      update pn_wallet set balance = balance + v_amt, updated_at = now() where owner = v_owner;
      insert into pn_ledger(owner, delta, reason) values (v_owner, v_amt, 'play');
    end if;
  elsif coalesce(p_delta, 0) < 0 then
    v_amt := -least(-p_delta, v_cur);                    -- can never go below zero
    if v_amt < 0 then
      update pn_wallet set balance = balance + v_amt, updated_at = now() where owner = v_owner;
      insert into pn_ledger(owner, delta, reason) values (v_owner, v_amt, 'spend');
    end if;
  end if;

  select balance into v_cur from pn_wallet where owner = v_owner;
  bal := v_cur; applied := v_amt;
  return next;
end $$;

revoke all on function public.pn_wallet_sync(text, int) from public;
revoke all on function public.pn_wallet_apply(text, int) from public;
grant execute on function public.pn_wallet_sync(text, int) to anon, authenticated;
grant execute on function public.pn_wallet_apply(text, int) to anon, authenticated;

-- pn_send: same checks as before, plus it now charges the wallet.
create or replace function public.pn_send(p_from text, p_dev text, p_to text, p_body text, p_style text, p_coins integer, p_col text)
 returns bigint language plpgsql security definer set search_path to 'public' as $$
declare
  me text; t text := coalesce(nullif(btrim(p_to),''),'Everyone'); nid bigint;
  v_c int := coalesce(p_coins, 0); v_owner text;
begin
  select name into me from pn_users where dev = p_dev;
  if me is null or lower(me) <> lower(coalesce(p_from,'')) then raise exception 'no such person'; end if;
  if t <> 'Everyone' and not exists (select 1 from pn_users where name_lc = lower(t)) then raise exception 'no such person'; end if;
  if p_body is null or length(btrim(p_body)) < 1 or length(p_body) > 40000 then raise exception 'bad note'; end if;
  if p_style !~ '^[a-z]{2,12}$' then raise exception 'bad style'; end if;
  if (select count(*) from pn_msgs where lower(from_name) = lower(me) and created_at > now() - interval '4 seconds') >= 3 then raise exception 'slow down'; end if;
  if v_c < 1 or v_c > 5000 then raise exception 'bad cost'; end if;

  v_owner := pn_owner(p_dev);
  update pn_wallet set balance = balance - v_c, updated_at = now() where owner = v_owner and balance >= v_c;
  if not found then raise exception 'not enough coins'; end if;
  insert into pn_ledger(owner, delta, reason) values (v_owner, -v_c, 'send');

  insert into pn_msgs(from_name, to_name, body, style, coins, col)
    values (me,
            (select name from pn_users where name_lc = lower(t) union all select 'Everyone' where t = 'Everyone' limit 1),
            p_body, p_style, v_c, left(coalesce(p_col,''), 20))
    returning id into nid;
  return nid;
end $$;
