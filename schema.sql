create table public.inscriptions(
 id bigint generated always as identity primary key,
 created_at timestamptz not null default now(),
 dossier text not null unique,
 statut text not null default 'nouvelle' check (statut in ('nouvelle','en attente','acceptée','refusée','inscrite')),
 reponses jsonb not null check (pg_column_size(reponses)<8000),
 consent_reglement boolean not null,
 consent_donnees boolean not null);
create table public.admins(user_id uuid primary key references auth.users on delete cascade);
alter table public.inscriptions enable row level security;
alter table public.admins enable row level security;
revoke all on public.inscriptions, public.admins from anon, authenticated;
grant insert on public.inscriptions to anon, authenticated;
grant select, update(statut) on public.inscriptions to authenticated;
grant select on public.admins to authenticated;
create policy moi on public.admins for select to authenticated using (user_id=auth.uid());
create policy depot on public.inscriptions for insert to anon, authenticated with check (statut='nouvelle' and consent_reglement and consent_donnees);
create policy lecture on public.inscriptions for select to authenticated using (exists(select 1 from public.admins where user_id=auth.uid()));
create policy suivi on public.inscriptions for update to authenticated using (exists(select 1 from public.admins where user_id=auth.uid()));
-- Après avoir créé votre compte dans Authentication > Users :
-- insert into public.admins select id from auth.users where email='VOTRE_EMAIL';
