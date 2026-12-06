-- PlayChat: gift score + profile. Run AFTER ledger.sql and steps.sql. Safe to run again.
-- A "health gift" is a note whose body is  '🎁 <emoji> <name> · <Tier> health gift'  that cost 120+ coins and was sent to one friend.
-- Gift score per gift received: 120-399 coins = 1 pt, 400-1199 = 3 pts, 1200-2999 = 10 pts, 3000+ = 25 pts.

create or replace function public.pn_gift_score(p_coins int)
returns int language sql immutable as $$
  select case when p_coins >= 3000 then 25 when p_coins >= 1200 then 10 when p_coins >= 400 then 3 else 1 end
$$;

-- my numbers
create or replace function public.pn_gift_profile(p_dev text)
returns table(r_balance int, r_spent_total int, r_spent_gifts int, r_spent_notes int,
              r_earned_play int, r_earned_steps int, r_gifts_sent int, r_gifts_recv int,
              r_score int, r_rank int)
language plpgsql security definer set search_path = public as $$
declare v_owner text; v_name text; v_my int;
begin
  select u.name into v_name from pn_users u where u.dev = p_dev;
  if v_name is null then raise exception 'no such person'; end if;
  v_owner := pn_owner(p_dev);

  select coalesce(w.balance, 0)::int into r_balance from pn_wallet w where w.owner = v_owner;
  r_balance := coalesce(r_balance, 0);

  select coalesce(-sum(l.delta) filter (where l.delta < 0), 0)::int,
         coalesce(sum(l.delta) filter (where l.reason = 'play'), 0)::int,
         coalesce(sum(l.delta) filter (where l.reason = 'steps'), 0)::int
    into r_spent_total, r_earned_play, r_earned_steps
    from pn_ledger l where l.owner = v_owner;

  select count(*)::int, coalesce(sum(m.coins), 0)::int into r_gifts_sent, r_spent_gifts
    from pn_msgs m
   where lower(m.from_name) = lower(v_name) and m.coins >= 120 and m.to_name <> 'Everyone'
     and m.body like '🎁 % health gift';
  r_spent_notes := greatest(0, r_spent_total - r_spent_gifts);

  select count(*)::int, coalesce(sum(pn_gift_score(m.coins)), 0)::int into r_gifts_recv, v_my
    from pn_msgs m
   where lower(m.to_name) = lower(v_name) and m.coins >= 120
     and m.body like '🎁 % health gift';
  r_score := v_my;

  select (1 + count(*))::int into r_rank from (
    select lower(m.to_name) n, sum(pn_gift_score(m.coins)) s
      from pn_msgs m where m.coins >= 120 and m.body like '🎁 % health gift' and m.to_name <> 'Everyone'
     group by 1) g
   where g.s > v_my;
  return next;
end $$;

-- who received the most gifts
create or replace function public.pn_gift_board()
returns table(r_name text, r_gifts int, r_score int)
language sql security definer set search_path = public stable as $$
  select (max(m.to_name))::text, count(*)::int, (sum(pn_gift_score(m.coins)))::int
    from pn_msgs m
   where m.coins >= 120 and m.to_name <> 'Everyone' and m.body like '🎁 % health gift'
   group by lower(m.to_name)
   order by 3 desc, 2 desc
   limit 10
$$;

-- my recent gifts, sent and received
create or replace function public.pn_gift_log(p_dev text)
returns table(r_dir text, r_other text, r_body text, r_coins int, r_at timestamptz)
language plpgsql security definer set search_path = public as $$
declare v_name text;
begin
  select u.name into v_name from pn_users u where u.dev = p_dev;
  if v_name is null then raise exception 'no such person'; end if;
  return query
    select (case when lower(m.from_name) = lower(v_name) then 'sent' else 'got' end)::text,
           (case when lower(m.from_name) = lower(v_name) then m.to_name else m.from_name end)::text,
           m.body::text, m.coins::int, m.created_at::timestamptz
      from pn_msgs m
     where m.coins >= 120 and m.to_name <> 'Everyone' and m.body like '🎁 % health gift'
       and (lower(m.from_name) = lower(v_name) or lower(m.to_name) = lower(v_name))
     order by m.created_at desc limit 30;
end $$;

revoke all on function public.pn_gift_profile(text) from public;
revoke all on function public.pn_gift_board() from public;
revoke all on function public.pn_gift_log(text) from public;
grant execute on function public.pn_gift_profile(text) to anon, authenticated;
grant execute on function public.pn_gift_board() to anon, authenticated;
grant execute on function public.pn_gift_log(text) to anon, authenticated;
