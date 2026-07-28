-- ============================================================
-- Ikirundi — schéma Supabase
-- À coller dans le SQL Editor du projet Supabase, puis exécuter.
-- ============================================================

create table if not exists public.progress (
  user_id     uuid not null references auth.users (id) on delete cascade,
  lesson_slug text not null,
  score       integer not null default 0 check (score >= 0),
  total       integer not null default 0 check (total >= 0),
  updated_at  timestamptz not null default now(),
  primary key (user_id, lesson_slug)
);

comment on table public.progress is
  'Meilleur résultat de quiz par utilisateur et par leçon.';

alter table public.progress enable row level security;

-- Chaque utilisateur ne voit et ne modifie que ses propres lignes.
drop policy if exists "lecture de sa progression" on public.progress;
create policy "lecture de sa progression"
  on public.progress for select
  using (auth.uid() = user_id);

drop policy if exists "ecriture de sa progression" on public.progress;
create policy "ecriture de sa progression"
  on public.progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "mise a jour de sa progression" on public.progress;
create policy "mise a jour de sa progression"
  on public.progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "suppression de sa progression" on public.progress;
create policy "suppression de sa progression"
  on public.progress for delete
  using (auth.uid() = user_id);

create index if not exists progress_user_idx
  on public.progress (user_id);
