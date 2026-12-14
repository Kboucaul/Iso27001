-- Cahier de l'apprentissage · ISO 27001 Lead Implementer : comptes en ligne
-- Même projet Supabase que le Cahier Électricien : les comptes (e-mail + mot de passe) sont communs,
-- mais la progression ISO va dans sa propre table « profils_iso », pour ne jamais se mélanger.
-- À coller une seule fois dans Supabase : SQL Editor > New query > Run. Ce fichier ne contient aucun secret.
-- Prérequis : le script de l'app Électricien (table profils, fonctions profils_maj et supprimer_mon_compte) a déjà été lancé.

create table if not exists public.profils_iso (
  id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  maj timestamptz not null default now(),
  premium boolean not null default false
);

-- Chacun ne voit et ne modifie que sa propre ligne
alter table public.profils_iso enable row level security;
drop policy if exists "lire son profil iso" on public.profils_iso;
drop policy if exists "creer son profil iso" on public.profils_iso;
drop policy if exists "modifier son profil iso" on public.profils_iso;
create policy "lire son profil iso" on public.profils_iso for select to authenticated using ((select auth.uid()) = id);
create policy "creer son profil iso" on public.profils_iso for insert to authenticated with check ((select auth.uid()) = id);
create policy "modifier son profil iso" on public.profils_iso for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- L'appli écrit la progression, jamais la colonne premium
revoke all on public.profils_iso from anon, authenticated;
grant select on public.profils_iso to authenticated;
grant insert (id, data) on public.profils_iso to authenticated;
grant update (id, data) on public.profils_iso to authenticated;

-- Date de mise à jour posée par le serveur (réutilise la fonction créée pour l'app Électricien)
drop trigger if exists profils_iso_maj on public.profils_iso;
create trigger profils_iso_maj before insert or update on public.profils_iso
  for each row execute function public.profils_maj();
