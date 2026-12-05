-- ===========================================================================
-- HEALTHY PAGE — Tables miroir du KV store (hp_<domaine>)
--
-- À EXÉCUTER UNE FOIS dans Supabase → SQL Editor.
-- (Le DDL ne peut pas être exécuté depuis l'Edge Function ; il faut le lancer
--  ici manuellement. Après ça, chaque écriture KV remplit ces tables
--  automatiquement, et l'endpoint /admin/mirror/backfill recopie l'existant.)
--
-- Chaque table a le même schéma générique :
--   key         text  (PK)      -> clé KV d'origine  ("rdv:patient:123")
--   id          text            -> identifiant de l'entité
--   patient_id  text            -> patient rattaché (si applicable)
--   data        jsonb           -> la valeur KV complète
--   updated_at  timestamptz     -> date de dernière écriture
--
-- Sécurité : RLS activé, AUCUN accès anon/authenticated par défaut.
--   -> Seul le service_role (Edge Function) lit/écrit. C'est volontaire :
--      ces tables contiennent des données de santé (PII). Le Realtime interne
--      + les intégrations serveur fonctionnent via service_role.
--   -> Pour brancher le Realtime directement dans le navigateur (clé anon),
--      décommentez le bloc "LECTURE ANON" en bas — en connaissance de cause.
-- ===========================================================================

do $$
declare
  t text;
  tables text[] := array[
    'patient','rdv','ordonnance','traitement','notification','note',
    'assistance','filleul','contribution','meal','famille','growth',
    'vaccin','profilsante','ressenti','pro','centre','centerreview',
    'proreview','agendapro','message','payment','vault','waitlist',
    'rdvtoken','reminder','vaccin_reminder','podcast','otp'
  ];
begin
  foreach t in array tables loop
    -- Table
    execute format($f$
      create table if not exists public.hp_%s (
        key        text primary key,
        id         text,
        patient_id text,
        data       jsonb not null default '{}'::jsonb,
        updated_at timestamptz not null default now()
      )$f$, t);

    -- Index utiles
    execute format('create index if not exists hp_%1$s_patient_id_idx on public.hp_%1$s (patient_id)', t);
    execute format('create index if not exists hp_%1$s_updated_at_idx on public.hp_%1$s (updated_at desc)', t);

    -- RLS : activé, service_role uniquement
    execute format('alter table public.hp_%s enable row level security', t);
    execute format('drop policy if exists "service_role full access" on public.hp_%s', t);
    execute format($f$
      create policy "service_role full access" on public.hp_%s
        for all to service_role using (true) with check (true)$f$, t);

    -- Realtime : ajoute la table à la publication (idempotent)
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime'
        and schemaname = 'public'
        and tablename = 'hp_' || t
    ) then
      execute format('alter publication supabase_realtime add table public.hp_%s', t);
    end if;

    -- Realtime complet (UPDATE/DELETE renvoient l'ancienne ligne)
    execute format('alter table public.hp_%s replica identity full', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- OPTIONNEL — LECTURE ANON (Realtime navigateur avec la clé publique anon)
-- ⚠️ Ces tables contiennent des données de santé. N'activez ceci que si vous
--    acceptez que n'importe qui disposant de la clé anon publique puisse LIRE
--    ces tables. Recommandé uniquement pour des tables non sensibles.
-- ---------------------------------------------------------------------------
-- ACTIVÉ pour les tables publiques non sensibles (annuaire pros/centres,
-- avis, podcasts) afin de permettre le Realtime navigateur via realtime.ts.
do $$
declare t text; tables text[] := array['pro','centre','centerreview','proreview','podcast'];
begin
  foreach t in array tables loop
    execute format('drop policy if exists "anon read" on public.hp_%s', t);
    execute format($f$create policy "anon read" on public.hp_%s
      for select to anon, authenticated using (true)$f$, t);
  end loop;
end $$;
