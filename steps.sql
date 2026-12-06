-- PlayChat: steps -> coins. Run AFTER ledger.sql (it pays into the wallet that file creates).
-- Rules live on the SERVER: 1 coin per 200 steps, max 10,000 steps (50 coins) per day,
-- steps can only go up, impossible jumps are clamped, repeat syncs pay nothing extra.
-- Identity: uses your pn_users table (dev -> name/uid), the same model pn_claim uses.

create table if not exists public.step_days (
  owner       text        not null,             -- uid if signed in, else the device id
  day         date        not null,
  raw_steps   int         not null default 0,   -- last accepted step total for the day
  counted     int         not null default 0,   -- raw_steps capped at 10000
  coins_paid  int         not null default 0,
  updated_at  timestamptz not null default now(),
  primary key (owner, day)
);
alter table public.step_days enable row level security;
-- no policies on purpose: nobody touches this table directly, only the function below.

create or replace function public.pn_steps_sync(p_name text, p_dev text, p_steps int)
returns table(coins_added int, coins_today int, counted int, cap int)
language plpgsql security definer set search_path = public as $$
declare
  c_cap   constant int := 10000;
  c_per   constant int := 200;
  v_day   date := (now() at time zone 'Asia/Kolkata')::date;
  v_user  pn_users%rowtype;
  v_owner text;
  v_row   step_days%rowtype;
  v_raw   int;
  v_cnt   int;
  v_coins int;
  v_mins  int;
begin
  if p_dev is null or length(p_dev) < 4 then raise exception 'no such person'; end if;
  if p_steps is null or p_steps < 0 or p_steps > 100000 then raise exception 'bad steps'; end if;

  -- identity comes from the device row, never from the name the client sends
  select * into v_user from pn_users where dev = p_dev;
  if not found then raise exception 'no such person'; end if;
  v_owner := coalesce(v_user.uid::text, v_user.dev);

  select * into v_row from step_days where owner = v_owner and day = v_day for update;

  if not found then
    v_raw := least(p_steps, c_cap + 1000);
    insert into step_days(owner, day, raw_steps, counted, coins_paid)
    values (v_owner, v_day, v_raw, 0, 0) returning * into v_row;
  else
    -- steps never go down; growth limited to ~250 steps/min + 300 slack since last sync
    v_mins := greatest(1, ceil(extract(epoch from (now() - v_row.updated_at)) / 60.0)::int);
    v_raw  := greatest(v_row.raw_steps, least(p_steps, v_row.raw_steps + 250 * v_mins + 300));
  end if;

  v_cnt   := least(v_raw, c_cap);
  v_coins := v_cnt / c_per;

  coins_added := greatest(0, v_coins - v_row.coins_paid);
  update step_days
     set raw_steps = v_raw, counted = v_cnt,
         coins_paid = greatest(coins_paid, v_coins), updated_at = now()
   where owner = v_owner and day = v_day;

  if coins_added > 0 then                         -- pay into the server wallet
    insert into pn_wallet(owner, balance) values (v_owner, 0) on conflict (owner) do nothing;
    update pn_wallet set balance = balance + coins_added, updated_at = now() where owner = v_owner;
    insert into pn_ledger(owner, delta, reason) values (v_owner, coins_added, 'steps');
  end if;

  coins_today := greatest(v_row.coins_paid, v_coins);
  counted := v_cnt;
  cap := c_cap;
  return next;
end $$;

revoke all on function public.pn_steps_sync(text, text, int) from public;
grant execute on function public.pn_steps_sync(text, text, int) to anon, authenticated;
