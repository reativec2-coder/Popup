-- PlayChat extras: everything added on the server for gifts, friends, combos, style shop, wishlist and duels.
-- ALREADY APPLIED to the popup-chat project. Safe to re-run (tables/indexes use IF NOT EXISTS, functions use CREATE OR REPLACE).

------------------------------------------------------------ 1. Gift profile, board, log
create or replace function pn_gift_pts(c int) returns int language sql immutable as $$
  select case when c >= 3000 then 25 when c >= 1200 then 10 when c >= 400 then 3 else 1 end $$;

create or replace function pn_gift_board()
returns table(r_name text, r_score bigint, r_gifts bigint)
language sql stable security definer set search_path = public as $$
  select to_name, sum(pn_gift_pts(coins)), count(*) from pn_msgs
  where body like '🎁 %' group by to_name order by 2 desc, 3 desc limit 20 $$;

create or replace function pn_gift_profile(p_dev text)
returns table(r_score bigint, r_rank bigint, r_gifts_recv bigint, r_gifts_sent bigint, r_balance int,
              r_spent_total bigint, r_spent_gifts bigint, r_spent_notes bigint, r_earned_play bigint)
language sql stable security definer set search_path = public as $$
  with u as (select name, pn_owner(p_dev) o from pn_users where dev = p_dev),
  sc as (select lower(to_name) n, sum(pn_gift_pts(coins)) s from pn_msgs where body like '🎁 %' group by 1),
  mine as (select coalesce((select s from sc, u where sc.n = lower(u.name)), 0) s)
  select (select s from mine),
         case when (select s from mine) > 0 then (select count(*) + 1 from sc where s > (select s from mine)) else 0 end,
         (select count(*) from pn_msgs m, u where lower(m.to_name) = lower(u.name) and m.body like '🎁 %'),
         (select count(*) from pn_msgs m, u where lower(m.from_name) = lower(u.name) and m.body like '🎁 %'),
         coalesce((select balance from pn_wallet w, u where w.owner = u.o), 0),
         coalesce((select sum(coins) from pn_msgs m, u where lower(m.from_name) = lower(u.name)), 0),
         coalesce((select sum(coins) from pn_msgs m, u where lower(m.from_name) = lower(u.name) and m.body like '🎁 %'), 0),
         coalesce((select sum(coins) from pn_msgs m, u where lower(m.from_name) = lower(u.name) and m.body not like '🎁 %'), 0),
         coalesce((select sum(delta) from pn_ledger l, u where l.owner = u.o and l.reason = 'play'), 0)
  from u $$;

create or replace function pn_gift_log(p_dev text)
returns table(r_dir text, r_other text, r_body text, r_coins int, r_at timestamptz)
language sql stable security definer set search_path = public as $$
  select case when lower(m.from_name) = lower(u.name) then 'sent' else 'recv' end,
         case when lower(m.from_name) = lower(u.name) then m.to_name else m.from_name end,
         m.body, m.coins, m.created_at
  from pn_msgs m, (select name from pn_users where dev = p_dev) u
  where m.body like '🎁 %' and (lower(m.from_name) = lower(u.name) or lower(m.to_name) = lower(u.name))
  order by m.created_at desc limit 30 $$;

------------------------------------------------------------ 2. Weekly gift board + champion bonus
create unique index if not exists pn_ledger_giftweek on pn_ledger(owner, reason) where reason like 'giftweek:%';

create or replace function pn_gift_week(p_dev text) returns jsonb
language sql security definer set search_path = public as $$
  with w as (select date_trunc('week', now()) s),
  cur as (select to_name n, count(*) g, sum(coins) c from pn_msgs, w
          where body like '🎁 %' and created_at >= w.s group by 1 order by 3 desc, 2 desc limit 10),
  prev as (select to_name n from pn_msgs, w
          where body like '🎁 %' and created_at >= w.s - interval '7 days' and created_at < w.s
          group by 1 order by sum(coins) desc, count(*) desc limit 1)
  select jsonb_build_object(
    'board', coalesce((select jsonb_agg(to_jsonb(cur) order by c desc, g desc) from cur), '[]'::jsonb),
    'champ', (select n from prev),
    'claimed', exists(select 1 from pn_ledger l, w where l.owner = pn_owner(p_dev)
                      and l.reason = 'giftweek:' || (w.s - interval '7 days')::date));
$$;

create or replace function pn_gift_week_claim(p_dev text) returns int
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); me text; champ text; bonus constant int := 500;
  s date := (date_trunc('week', now()) - interval '7 days')::date;
begin
  select name into me from pn_users where dev = p_dev;
  if o is null or me is null then raise exception 'no user'; end if;
  select to_name into champ from pn_msgs where body like '🎁 %' and created_at >= s and created_at < s + 7
    group by 1 order by sum(coins) desc, count(*) desc limit 1;
  if champ is null or lower(champ) <> lower(me) then raise exception 'not champion'; end if;
  insert into pn_ledger(owner, delta, reason) values (o, bonus, 'giftweek:' || s);
  insert into pn_wallet(owner, balance, updated_at) values (o, bonus, now())
    on conflict (owner) do update set balance = pn_wallet.balance + bonus, updated_at = now();
  return bonus;
end $$;

------------------------------------------------------------ 3. Friends, moods, cloud backup
create table if not exists pn_moods(owner text primary key, name_lc text not null, mood text not null, updated_at timestamptz default now());
create table if not exists pn_kv(owner text, k text, v jsonb, updated_at timestamptz default now(), primary key(owner, k));
alter table pn_moods enable row level security;
alter table pn_kv enable row level security;

create or replace function pn_mood_set(p_dev text, p_mood text) returns void
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); n text;
begin
  select name_lc into n from pn_users where dev = p_dev;
  if o is null then raise exception 'no user'; end if;
  if p_mood is null or p_mood = '' then delete from pn_moods where owner = o; return; end if;
  insert into pn_moods values (o, n, left(p_mood, 8), now())
    on conflict (owner) do update set mood = excluded.mood, name_lc = excluded.name_lc, updated_at = now();
end $$;

create or replace function pn_friends(p_dev text)
returns table(r_name text, r_notes bigint, r_gifts bigint, r_coins bigint, r_first timestamptz, r_last timestamptz, r_top text, r_mood text, r_my_mood text)
language sql stable security definer set search_path = public as $$
  with u as (select name_lc me, pn_owner(p_dev) o from pn_users where dev = p_dev),
  m as (select case when lower(from_name) = u.me then to_name else from_name end f, body, coins, created_at
        from pn_msgs, u where (lower(from_name) = u.me or lower(to_name) = u.me)
        and lower(to_name) <> 'everyone' and lower(from_name) <> lower(to_name))
  select f, count(*), count(*) filter (where body like '🎁 %'), sum(coins), min(created_at), max(created_at),
    (array_agg(body order by coins desc) filter (where body like '🎁 %'))[1],
    (select mood from pn_moods where name_lc = lower(f) and updated_at > now() - interval '2 days'),
    (select mood from pn_moods, u where owner = u.o)
  from m group by f order by count(*) desc limit 50 $$;

create or replace function pn_kv_get(p_dev text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb) from pn_kv where owner = pn_owner(p_dev) $$;

create or replace function pn_kv_set(p_dev text, p_k text, p_v jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev);
begin
  if o is null or p_k !~ '^pc_[a-z]{2,10}$' or length(p_v::text) > 30000 then raise exception 'bad kv'; end if;
  insert into pn_kv values (o, p_k, p_v, now()) on conflict (owner, k) do update set v = excluded.v, updated_at = now();
end $$;

------------------------------------------------------------ 4. Gift combos (25% refund for a matching gift back within 1 hour)
create unique index if not exists pn_ledger_combo on pn_ledger(owner, reason) where reason like 'combo:%';

create or replace function pn_gift_combo(p_dev text, p_id bigint) returns int
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); me text; m pn_msgs; prior bigint; refund int;
begin
  select name_lc into me from pn_users where dev = p_dev;
  select * into m from pn_msgs where id = p_id;
  if o is null or m.id is null or lower(m.from_name) <> me or m.body not like '🎁 %'
     or m.created_at < now() - interval '5 minutes' then return 0; end if;
  select id into prior from pn_msgs
   where lower(from_name) = lower(m.to_name) and lower(to_name) = me and body like '🎁 %'
     and split_part(body, ' · ', 1) = split_part(m.body, ' · ', 1)
     and created_at between m.created_at - interval '1 hour' and m.created_at
     and not exists (select 1 from pn_ledger where reason = 'combo:' || pn_msgs.id)
   order by created_at desc limit 1;
  if prior is null then return 0; end if;
  refund := greatest(1, m.coins / 4);
  insert into pn_ledger(owner, delta, reason) values (o, refund, 'combo:' || prior);
  insert into pn_wallet(owner, balance, updated_at) values (o, refund, now())
    on conflict (owner) do update set balance = pn_wallet.balance + refund, updated_at = now();
  return refund;
exception when unique_violation then return 0;
end $$;

------------------------------------------------------------ 5. Shared coin helpers (server-only)
create or replace function pn_spend(o text, amt int, why text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if amt <= 0 then raise exception 'bad amount'; end if;
  update pn_wallet set balance = balance - amt, updated_at = now() where owner = o and balance >= amt;
  if not found then raise exception 'not enough coins'; end if;
  insert into pn_ledger(owner, delta, reason) values (o, -amt, why);
end $$;

create or replace function pn_credit(o text, amt int, why text) returns void language sql security definer set search_path = public as $$
  insert into pn_ledger(owner, delta, reason) values (o, amt, why);
  insert into pn_wallet(owner, balance, updated_at) values (o, amt, now())
    on conflict (owner) do update set balance = pn_wallet.balance + amt, updated_at = now(); $$;

revoke execute on function pn_spend(text,int,text), pn_credit(text,int,text) from public, anon, authenticated;

------------------------------------------------------------ 6. Style shop + wishlist
create table if not exists pn_cos(owner text primary key, name_lc text not null, own text[] default '{}', color text, frame text);
create table if not exists pn_wish(owner text primary key, name_lc text not null, gift text not null, raised int default 0, backers jsonb default '{}'::jsonb, updated_at timestamptz default now());
alter table pn_cos enable row level security; alter table pn_wish enable row level security;

-- gift id -> price / note body (keep in sync with gifts.js)
create or replace function pn_gift_def(g text) returns table(p int, body text) language sql immutable as $$
  select v.p, v.body from (values
   ('apple',120,'🎁 🍎 Golden Apple · Rare health gift'),('water',150,'🎁 💧 Magic Droplet · Rare health gift'),
   ('shoes',400,'🎁 👟 Lightning Shoes · Epic health gift'),('zen',500,'🎁 🌙 Dream Moon · Epic health gift'),
   ('heart',1200,'🎁 💖 Heart of Gold · Legendary health gift'),('medal',1500,'🎁 🏆 Champion Trophy · Legendary health gift'),
   ('muscle',3000,'🎁 👑 Royal Crown · Mythic health gift'),('youth',4000,'🎁 🌟 Nova Star · Mythic health gift')) v(id,p,body)
  where v.id = g $$;

-- cosmetic id -> kind / price (keep in sync with cosmetics.js)
create or replace function pn_cos_def(i text) returns table(k text, p int) language sql immutable as $$
  select v.k, v.p from (values ('c_rose','color',200),('c_sky','color',200),('c_lime','color',200),('c_gold','color',600),('c_rb','color',1200),
   ('f_leaf','frame',300),('f_star','frame',500),('f_fire','frame',800),('f_crown','frame',1500)) v(id,k,p) where v.id = i $$;

create or replace function pn_cos_buy(p_dev text, p_item text) returns void
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); n text; d record;
begin
  select name_lc into n from pn_users where dev = p_dev; select * into d from pn_cos_def(p_item);
  if o is null or d.p is null then raise exception 'bad item'; end if;
  if exists(select 1 from pn_cos where owner = o and p_item = any(own)) then raise exception 'owned'; end if;
  perform pn_spend(o, d.p, 'cos:' || p_item);
  insert into pn_cos(owner, name_lc, own) values (o, n, array[p_item])
    on conflict (owner) do update set own = pn_cos.own || p_item, name_lc = n;
end $$;

create or replace function pn_cos_equip(p_dev text, p_item text, p_kind text) returns void
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev);
begin
  if p_item is not null and not exists(select 1 from pn_cos where owner = o and p_item = any(own)) then raise exception 'not owned'; end if;
  if p_kind = 'color' then update pn_cos set color = p_item where owner = o;
  elsif p_kind = 'frame' then update pn_cos set frame = p_item where owner = o; end if;
end $$;

create or replace function pn_cos_all(p_dev text) returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'mine', (select to_jsonb(c) - 'owner' from pn_cos c where owner = pn_owner(p_dev)),
    'all', coalesce((select jsonb_object_agg(name_lc, jsonb_build_object('c', color, 'f', frame)) from pn_cos where color is not null or frame is not null), '{}'::jsonb)) $$;

create or replace function pn_wish_set(p_dev text, p_gift text) returns void
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); n text; w pn_wish;
begin
  select name_lc into n from pn_users where dev = p_dev; select * into w from pn_wish where owner = o;
  if o is null then raise exception 'no user'; end if;
  if w.raised > 0 then raise exception 'wish has coins'; end if;
  if p_gift is null then delete from pn_wish where owner = o; return; end if;
  if not exists(select 1 from pn_gift_def(p_gift)) then raise exception 'bad gift'; end if;
  insert into pn_wish(owner, name_lc, gift) values (o, n, p_gift)
    on conflict (owner) do update set gift = excluded.gift, name_lc = n, updated_at = now();
end $$;

create or replace function pn_wish_get(p_dev text, p_name text) returns jsonb language sql stable security definer set search_path = public as $$
  select to_jsonb(w) - 'owner' || jsonb_build_object('price', (select p from pn_gift_def(w.gift)))
  from pn_wish w where name_lc = lower(coalesce(p_name, (select name_lc from pn_users where dev = p_dev))) $$;

create or replace function pn_wish_chip(p_dev text, p_name text, p_amt int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); me text; w pn_wish; d record; a int;
begin
  select name into me from pn_users where dev = p_dev;
  select * into w from pn_wish where name_lc = lower(p_name) for update;
  if o is null or w.owner is null then raise exception 'no wish'; end if;
  if lower(me) = w.name_lc then raise exception 'own wish'; end if;
  select * into d from pn_gift_def(w.gift);
  a := least(p_amt, d.p - w.raised);
  perform pn_spend(o, a, 'wish:' || w.name_lc);
  w.backers := jsonb_set(w.backers, array[me], to_jsonb(coalesce((w.backers->>me)::int, 0) + a));
  if w.raised + a >= d.p then
    insert into pn_msgs(from_name, to_name, body, style, coins, col)
      values (me, p_name, d.body || ' · from ' || (select string_agg(k, ', ') from jsonb_object_keys(w.backers) k), 'gift', d.p, '');
    delete from pn_wish where owner = w.owner;
    return jsonb_build_object('done', true, 'paid', a);
  end if;
  update pn_wish set raised = raised + a, backers = w.backers, updated_at = now() where owner = w.owner;
  return jsonb_build_object('done', false, 'paid', a, 'raised', w.raised + a, 'price', d.p);
end $$;

------------------------------------------------------------ 7. Coin duels
create table if not exists pn_duels(id bigserial primary key, a text not null, a_name text not null, b text not null, b_name text not null,
  stake int not null, mins int not null, status text not null default 'open', starts timestamptz, ends timestamptz, winner text, created_at timestamptz default now());
alter table pn_duels enable row level security;

create or replace function pn_duel_earned(o text, s timestamptz, e timestamptz) returns int language sql stable security definer set search_path = public as $$
  select coalesce(sum(delta), 0)::int from pn_ledger where owner = o and reason = 'play' and delta > 0 and created_at >= s and created_at < least(e, now()) $$;

create or replace function pn_duel_new(p_dev text, p_to text, p_stake int, p_mins int) returns bigint
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); me text; b text; bn text; i bigint;
begin
  select name into me from pn_users where dev = p_dev;
  select coalesce(uid::text, dev), name into b, bn from pn_users where name_lc = lower(p_to) order by created_at desc limit 1;
  if o is null or b is null then raise exception 'no such person'; end if;
  if b = o then raise exception 'not yourself'; end if;
  if p_stake < 10 or p_stake > 2000 or p_mins not in (60, 1440) then raise exception 'bad duel'; end if;
  if (select count(*) from pn_duels where a = o and status in ('open','live')) >= 3 then raise exception 'too many duels'; end if;
  perform pn_spend(o, p_stake, 'duel');
  insert into pn_duels(a, a_name, b, b_name, stake, mins) values (o, me, b, bn, p_stake, p_mins) returning id into i;
  insert into pn_msgs(from_name, to_name, body, style, coins, col)
    values (me, bn, '⚔️ I challenge you to a coin duel! ' || p_stake || ' 🪙 each, ' || case when p_mins = 60 then '1 hour' else '24 hours' end || '. Open ⚔️ Coin duels to answer.', 'pop', 0, '');
  return i;
end $$;

create or replace function pn_duel_answer(p_dev text, p_id bigint, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); d pn_duels;
begin
  select * into d from pn_duels where id = p_id for update;
  if d.id is null or d.b <> o or d.status <> 'open' then raise exception 'not your duel'; end if;
  if p_accept then
    perform pn_spend(o, d.stake, 'duel');
    update pn_duels set status = 'live', starts = now(), ends = now() + make_interval(mins => d.mins) where id = p_id;
  else
    perform pn_credit(d.a, d.stake, 'duel:' || d.id);
    update pn_duels set status = 'declined' where id = p_id;
  end if;
end $$;

create or replace function pn_duel_settle(p_dev text) returns void
language plpgsql security definer set search_path = public as $$
declare o text := pn_owner(p_dev); d pn_duels; ea int; eb int;
begin
  for d in select * from pn_duels where (a = o or b = o) and
      ((status = 'live' and ends <= now()) or (status = 'open' and created_at < now() - interval '24 hours')) for update loop
    if d.status = 'open' then
      perform pn_credit(d.a, d.stake, 'duel:' || d.id); update pn_duels set status = 'expired' where id = d.id;
    else
      ea := pn_duel_earned(d.a, d.starts, d.ends); eb := pn_duel_earned(d.b, d.starts, d.ends);
      if ea = eb then perform pn_credit(d.a, d.stake, 'duel:' || d.id); perform pn_credit(d.b, d.stake, 'duel:' || d.id);
      else perform pn_credit(case when ea > eb then d.a else d.b end, d.stake * 2, 'duel:' || d.id); end if;
      update pn_duels set status = 'done', winner = case when ea > eb then d.a_name when eb > ea then d.b_name else 'tie' end where id = d.id;
    end if;
  end loop;
end $$;

create or replace function pn_duel_list(p_dev text) returns table(r_id bigint, r_me_a boolean, r_other text, r_stake int, r_mins int, r_status text,
  r_ends timestamptz, r_mine int, r_theirs int, r_winner text)
language sql stable security definer set search_path = public as $$
  select id, a = o, case when a = o then b_name else a_name end, stake, mins, status, ends,
    case when starts is null then 0 else pn_duel_earned(o, starts, ends) end,
    case when starts is null then 0 else pn_duel_earned(case when a = o then b else a end, starts, ends) end, winner
  from pn_duels, (select pn_owner(p_dev) o) u where a = o or b = o order by created_at desc limit 20 $$;

------------------------------------------------------------ Permissions for the app
grant execute on function
  pn_gift_board(), pn_gift_profile(text), pn_gift_log(text), pn_gift_week(text), pn_gift_week_claim(text),
  pn_mood_set(text,text), pn_friends(text), pn_kv_get(text), pn_kv_set(text,text,jsonb), pn_gift_combo(text,bigint),
  pn_cos_buy(text,text), pn_cos_equip(text,text,text), pn_cos_all(text),
  pn_wish_set(text,text), pn_wish_get(text,text), pn_wish_chip(text,text,int),
  pn_duel_new(text,text,int,int), pn_duel_answer(text,bigint,boolean), pn_duel_settle(text), pn_duel_list(text)
to anon, authenticated;
