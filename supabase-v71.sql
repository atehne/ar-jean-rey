-- math. V7.1 : à exécuter dans SQL Editor après les migrations du catalogue existant.
-- Ne remplace pas les tables games/suggestions ni leurs politiques existantes.
begin;
create table if not exists public.math_v71_grants (
 id uuid primary key default gen_random_uuid(),
 game text not null, nonce text not null, action text not null, value integer,
 expires_at timestamptz not null default now() + interval '45 seconds'
);
alter table public.math_v71_grants enable row level security;
revoke all on public.math_v71_grants from public, anon, authenticated;
create or replace function public.math_v71_issue(p_game text,p_nonce text,p_action text,p_value integer)
returns uuid language plpgsql security definer set search_path = '' as $$
declare g uuid;
begin
 if auth.uid() is distinct from '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid then raise exception 'Accès administrateur requis' using errcode='42501'; end if;
 if p_game is null or p_game !~ '^[a-z0-9-]{1,60}$' or p_nonce is null or p_nonce !~ '^[a-zA-Z0-9-]{20,100}$' or p_action is null or p_action !~ '^[a-z0-9-]{1,40}$' or (p_value is not null and (p_value<0 or p_value>100000000)) then raise exception 'Commande invalide'; end if;
 delete from public.math_v71_grants where expires_at < now();
 insert into public.math_v71_grants(game,nonce,action,value) values(p_game,p_nonce,p_action,p_value) returning id into g;
 return g;
end $$;
revoke all on function public.math_v71_issue(text,text,text,integer) from public, anon, authenticated;
grant execute on function public.math_v71_issue(text,text,text,integer) to authenticated;
create or replace function public.math_v71_consume(p_grant uuid,p_game text,p_nonce text,p_action text,p_value integer)
returns boolean language plpgsql security definer set search_path = '' as $$
declare g uuid;
begin
 delete from public.math_v71_grants where id=p_grant and game=p_game and nonce=p_nonce and action=p_action and value is not distinct from p_value and expires_at>now() returning id into g;
 return g is not null;
end $$;
revoke all on function public.math_v71_consume(uuid,text,text,text,integer) from public, anon, authenticated;
grant execute on function public.math_v71_consume(uuid,text,text,text,integer) to anon, authenticated;
-- Progression commune, privée par compte. Aucun jeton ni mot de passe n'est stocké.
create table if not exists public.math_v71_progress (
 user_id uuid not null references auth.users(id) on delete cascade,
 game text not null check (game ~ '^[a-z0-9-]{1,60}$'),
 progress jsonb not null check (jsonb_typeof(progress)='object' and octet_length(progress::text)<4000),
 updated_at timestamptz not null default now(), primary key(user_id,game)
);
alter table public.math_v71_progress enable row level security;
revoke all on public.math_v71_progress from public, anon, authenticated;
grant select,insert,update,delete on public.math_v71_progress to authenticated;
drop policy if exists math_v71_private on public.math_v71_progress;
create policy math_v71_private on public.math_v71_progress for all to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
commit;

-- Salons privés : pas de chat, pas de recherche publique, expiration 2h.
begin;
create table if not exists public.math_v71_rooms (
 code text primary key, game text not null check(game in ('morpion','puissance-4')),
 seat1 uuid not null default gen_random_uuid(), seat2 uuid,
 board integer[] not null, turn integer not null default 1, winner integer not null default 0,
 expires_at timestamptz not null default now()+interval '2 hours'
);
alter table public.math_v71_rooms enable row level security;
revoke all on public.math_v71_rooms from public, anon, authenticated;
create or replace function public.math_v71_room_create(p_game text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare r public.math_v71_rooms%rowtype;
begin
 if p_game is null or p_game not in ('morpion','puissance-4') then raise exception 'Jeu incompatible'; end if;
 perform pg_advisory_xact_lock(7104);
 delete from public.math_v71_rooms where expires_at<now();
 if (select count(*) from public.math_v71_rooms)>=500 then raise exception 'Trop de salons actifs'; end if;
 insert into public.math_v71_rooms(code,game,board) values(replace(gen_random_uuid()::text,'-',''),p_game,array_fill(0,array[case when p_game='morpion' then 9 else 42 end])) returning * into r;
 return jsonb_build_object('code',r.code,'token',r.seat1,'seat',1);
end $$;
create or replace function public.math_v71_room_join(p_game text,p_code text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare r public.math_v71_rooms%rowtype;
begin
 update public.math_v71_rooms set seat2=gen_random_uuid() where code=lower(p_code) and game=p_game and seat2 is null and expires_at>now() returning * into r;
 if not found then raise exception 'Salon introuvable, complet ou expiré'; end if;
 return jsonb_build_object('code',r.code,'token',r.seat2,'seat',2);
end $$;
create or replace function public.math_v71_room_state(p_code text,p_token uuid,p_move integer default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare r public.math_v71_rooms%rowtype; seat integer; w integer; h integer; need integer; idx integer; rowi integer; coli integer; dr integer; dc integer; dx integer; dy integer; n integer; i integer; s integer;
begin
 select * into r from public.math_v71_rooms where code=lower(p_code) and expires_at>now() for update;
 if not found or p_token is null or (p_token is distinct from r.seat1 and p_token is distinct from r.seat2) then raise exception 'Accès au salon refusé'; end if;
 seat=case when p_token=r.seat1 then 1 else 2 end;
 if p_move is not null then
  if r.seat2 is null or r.turn<>seat or r.winner<>0 then raise exception 'Coup indisponible'; end if;
  w=case when r.game='morpion' then 3 else 7 end; h=case when r.game='morpion' then 3 else 6 end; need=case when r.game='morpion' then 3 else 4 end;
  if r.game='morpion' then
   if p_move<0 or p_move>=9 then raise exception 'Case invalide'; end if;
   idx=p_move+1;
  else
   if p_move<0 or p_move>=7 then raise exception 'Colonne invalide'; end if;
   idx=0;
   for rowi in reverse 5..0 loop
    if r.board[rowi*w+p_move+1]=0 then idx=rowi*w+p_move+1; exit; end if;
   end loop;
   if idx=0 then raise exception 'Colonne pleine'; end if;
  end if;
  if r.board[idx]<>0 then raise exception 'Case occupée'; end if;
  r.board[idx]=seat; rowi=(idx-1)/w; coli=(idx-1)%w;
  -- Quatre axes; compte les pièces alignées dans les deux sens.
  for i in 1..4 loop
   dr=case i when 1 then 0 when 2 then 1 when 3 then 1 else 1 end;
   dc=case i when 1 then 1 when 2 then 0 when 3 then 1 else -1 end;
   n=1;
   foreach s in array array[-1,1] loop
    for dx in 1..need-1 loop
     dy=rowi+dr*dx*s;
     if dy<0 or dy>=h or coli+dc*dx*s<0 or coli+dc*dx*s>=w then exit; end if;
     if r.board[dy*w+coli+dc*dx*s+1]<>seat then exit; end if;
     n=n+1;
    end loop;
   end loop;
   if n>=need then r.winner=seat; exit; end if;
  end loop;
  if r.winner=0 and not (0=any(r.board)) then r.winner=3; end if;
  r.turn=3-seat;
  update public.math_v71_rooms set board=r.board,turn=r.turn,winner=r.winner where code=r.code;
 end if;
 return jsonb_build_object('board',r.board,'turn',r.turn,'winner',r.winner,'ready',r.seat2 is not null,'seat',seat);
end $$;
revoke all on function public.math_v71_room_create(text),public.math_v71_room_join(text,text),public.math_v71_room_state(text,uuid,integer) from public, anon, authenticated;
grant execute on function public.math_v71_room_create(text),public.math_v71_room_join(text,text),public.math_v71_room_state(text,uuid,integer) to anon, authenticated;
commit;

begin;
-- Sauvegardes natives privées : données de jeu uniquement, pas de jeton d'authentification.
create table if not exists public.math_v71_saves (
 user_id uuid not null references auth.users(id) on delete cascade,
 game text not null check(game ~ '^[a-z0-9-]{1,60}$'),
 snapshot jsonb not null check(jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<400000),
 updated_at timestamptz not null default now(), primary key(user_id,game)
);
alter table public.math_v71_saves enable row level security;
revoke all on public.math_v71_saves from public, anon, authenticated;
grant select,insert,update,delete on public.math_v71_saves to authenticated;
drop policy if exists math_v71_saves_private on public.math_v71_saves;
create policy math_v71_saves_private on public.math_v71_saves for all to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
commit;
