-- Migration à exécuter après le SQL V4, une seule fois.
alter table public.suggestions add column if not exists status text not null default 'En attente' check (status in ('En attente','En cours','Terminé','Archivé'));
create policy "admin update suggestions" on public.suggestions for update to authenticated using (auth.uid() = '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid) with check (auth.uid() = '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid);
grant update(status) on public.suggestions to authenticated;
create table if not exists public.games (id bigint generated always as identity primary key, name text not null, url text unique not null check (url like 'https://%'), cat text not null, device text not null default 'unknown' check (device in ('unknown','desktop','mobile','both')), controls text not null default '', hidden boolean not null default false, fresh boolean not null default false, created_at timestamptz not null default now());
alter table public.games enable row level security;
create policy "public games read" on public.games for select to anon, authenticated using (true);
create policy "admin games insert" on public.games for insert to authenticated with check (auth.uid() = '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid);
create policy "admin games update" on public.games for update to authenticated using (auth.uid() = '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid) with check (auth.uid() = '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid);
grant select on public.games to anon, authenticated;
grant insert, update on public.games to authenticated;
