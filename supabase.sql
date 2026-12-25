-- À exécuter dans Supabase > SQL Editor.
create table if not exists public.suggestions (
  id bigint generated always as identity primary key,
  pseudo text not null check (char_length(pseudo) between 1 and 30),
  type text not null check (type in ('Bug', 'Jeu à ajouter', 'Amélioration')),
  message text not null check (char_length(message) between 1 and 1000),
  created_at timestamptz not null default now()
);

alter table public.suggestions enable row level security;

-- Les visiteurs peuvent seulement envoyer une suggestion.
create policy "visitors can submit suggestions"
on public.suggestions for insert
to anon, authenticated
with check (
  char_length(trim(pseudo)) between 1 and 30
  and char_length(trim(message)) between 1 and 1000
  and type in ('Bug', 'Jeu à ajouter', 'Amélioration')
);

-- IMPORTANT : remplace UUID_ADMIN par l'UID de TON compte Supabase Auth.
-- Seul ce compte peut lire et supprimer les suggestions.
create policy "only admin can read suggestions"
on public.suggestions for select
to authenticated
using (auth.uid() = '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid);

create policy "only admin can delete suggestions"
on public.suggestions for delete
to authenticated
using (auth.uid() = '2a5cdc8d-8e86-4b50-9dfc-f3666cb3a95f'::uuid);

grant insert on public.suggestions to anon, authenticated;
grant select, delete on public.suggestions to authenticated;
