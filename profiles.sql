-- PlayChat: profile of a friend. Safe to run again.
-- Only people who have exchanged at least one note can see each other's numbers (or you looking at yourself).
-- It is checked on the server with your device id, so nobody else can look you up.

drop function if exists public.pn_public_profile(text, text);

create function public.pn_public_profile(p_name text, p_dev text)
returns table(r_name text, r_spent int, r_received int, r_notes_sent int, r_notes_recv int,
              r_viewer_to int, r_to_viewer int, r_gifts_recv int, r_gift_score int)
language plpgsql security definer set search_path = public stable as $$
declare v_name text; v_me text;
begin
  select u.name into v_me from pn_users u where u.dev = p_dev;
  if v_me is null then raise exception 'no such person'; end if;

  select u.name into v_name from pn_users u where lower(u.name) = lower(p_name) limit 1;
  if v_name is null then raise exception 'no such person'; end if;

  if lower(v_name) <> lower(v_me) and not exists (
       select 1 from pn_msgs m
        where (lower(m.from_name) = lower(v_me) and lower(m.to_name) = lower(v_name))
           or (lower(m.from_name) = lower(v_name) and lower(m.to_name) = lower(v_me))) then
    raise exception 'not friends';
  end if;

  r_name := v_name;

  select coalesce(sum(m.coins), 0)::int, count(*)::int into r_spent, r_notes_sent
    from pn_msgs m where lower(m.from_name) = lower(v_name);

  select coalesce(sum(m.coins), 0)::int, count(*)::int into r_received, r_notes_recv
    from pn_msgs m where lower(m.to_name) = lower(v_name);

  -- every gift adds score to the person who receives it: Rare +1, Epic +3, Legendary +10, Mythic +25
  select count(*)::int,
         coalesce(sum(case when m.coins >= 3000 then 25 when m.coins >= 1200 then 10 when m.coins >= 400 then 3 else 1 end), 0)::int
    into r_gifts_recv, r_gift_score
    from pn_msgs m
   where lower(m.to_name) = lower(v_name) and m.coins >= 120 and m.body like '🎁 % health gift';

  select coalesce(sum(m.coins) filter (where lower(m.from_name) = lower(v_me) and lower(m.to_name) = lower(v_name)), 0)::int,
         coalesce(sum(m.coins) filter (where lower(m.from_name) = lower(v_name) and lower(m.to_name) = lower(v_me)), 0)::int
    into r_viewer_to, r_to_viewer
    from pn_msgs m
   where (lower(m.from_name) = lower(v_name) and lower(m.to_name) = lower(v_me))
      or (lower(m.from_name) = lower(v_me) and lower(m.to_name) = lower(v_name));

  return next;
end $$;

revoke all on function public.pn_public_profile(text, text) from public;
grant execute on function public.pn_public_profile(text, text) to anon, authenticated;
