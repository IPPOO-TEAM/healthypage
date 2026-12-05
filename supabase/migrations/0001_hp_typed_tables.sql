-- ===========================================================================
-- HEALTHY PAGE — Vraies tables SQL TYPÉES, remplies depuis le KV store.
--
-- À EXÉCUTER UNE FOIS dans Supabase → SQL Editor.
-- Ensuite : chaque écriture KV alimente ces tables automatiquement
-- (Edge Function), et POST /admin/mirror/backfill recopie l'existant.
--
-- Colonnes RÉELLES et typées pour tous les champs scalaires. Les sous-objets
-- réellement imbriqués/variables restent en jsonb (items d'ordonnance,
-- disponibilités pro, valeurs de ressenti…) — c'est du bon modèle relationnel.
-- `kv_key` (PK) = clé KV d'origine ; `updated_at` = dernière écriture.
--
-- Sécurité : RLS activé. service_role (Edge Function) = accès complet.
-- Lecture anon (Realtime navigateur) activée seulement sur les tables
-- publiques non sensibles (pros, centres, avis, podcasts) en bas du fichier.
-- ===========================================================================

-- ---------- Patients & sous-objets ----------
create table if not exists public.hp_patients (
  kv_key text primary key,
  patient_id text unique not null,
  first_name text, last_name text, email text, phone text,
  dob text, sex text, gender text, address text, city text, country text,
  blood_type text, allergies text, chronic_diseases text,
  insurer text, policy_number text,
  em_name text, em_relation text, em_phone text,
  height numeric, weight numeric, blood_pressure text, profession text, photo text,
  nutrition jsonb, carnets jsonb,
  created_at timestamptz, updated_at timestamptz not null default now()
);

create table if not exists public.hp_patient_emergency (
  kv_key text primary key, patient_id text not null,
  name text, relation text, phone text, extra jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.hp_patient_consents (
  kv_key text primary key, patient_id text not null,
  signed_at timestamptz, extra jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.hp_patient_carnet (
  kv_key text primary key, patient_id text not null,
  extra jsonb, updated_at timestamptz not null default now()
);

-- ---------- Rendez-vous ----------
create table if not exists public.hp_appointments (
  kv_key text primary key, id text, patient_id text,
  doctor text, specialty text, date_label text, time_label text,
  location text, type text, status text, phone text, pro_id text,
  proposed_by_pro boolean, for_famille_id text, for_name text, for_relation text,
  token text, confirmed_at timestamptz, cancelled_at timestamptz,
  confirmed_source text, cancelled_source text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Ordonnances ----------
create table if not exists public.hp_prescriptions (
  kv_key text primary key, id text, patient_id text,
  title text, items jsonb, signature jsonb,
  type text, ordonnance_id text, requested_at timestamptz,
  medecin text, original_date text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Traitements (fusion des deux schémas historiques) ----------
create table if not exists public.hp_treatments (
  kv_key text primary key, id text, patient_id text,
  name text, dosage text, schedule text[], duration text,
  debut text, fin text, color text,
  taken_log jsonb, taken jsonb, en_cours boolean,
  stock int, stock_initial int, source text, deleted boolean,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Notifications ----------
create table if not exists public.hp_notifications (
  kv_key text primary key, id text, patient_id text,
  title text, body text, icon text, type text, read boolean,
  rdv_id text, pro_id text, vaccin_id text, due_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------- Notes ----------
create table if not exists public.hp_notes (
  kv_key text primary key, id text, patient_id text, text text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Assistance ----------
create table if not exists public.hp_assistance (
  kv_key text primary key, id text, patient_id text,
  service text, title text, fields jsonb, comment text, status text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Filleuls ----------
create table if not exists public.hp_referrals (
  kv_key text primary key, id text, patient_id text,
  first_name text, last_name text, phone text, relation text,
  vulnerability text, status text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Contributions ----------
create table if not exists public.hp_contributions (
  kv_key text primary key, id text, patient_id text,
  amount numeric, type text, note text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Repas / nutrition ----------
create table if not exists public.hp_meals (
  kv_key text primary key, id text, patient_id text,
  label text, kcal numeric, proteins numeric, carbs numeric, fats numeric, fiber numeric,
  kind text, glasses int, recommendation text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Membres de la famille ----------
create table if not exists public.hp_family_members (
  kv_key text primary key, id text, patient_id text,
  first_name text, last_name text, relation text, dob text,
  blood_type text, phone text, city text, country text, diaspora boolean,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Croissance ----------
create table if not exists public.hp_growth (
  kv_key text primary key, id text, patient_id text,
  date text, age_months int, weight numeric, height numeric, head_circ numeric,
  notes text, child_id text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Vaccins ----------
create table if not exists public.hp_vaccines (
  kv_key text primary key, id text, patient_id text,
  name text, dose_label text, dose_date text, next_due_date text,
  lot text, site text, notes text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Profil santé ----------
create table if not exists public.hp_health_profile (
  kv_key text primary key, id text, patient_id text,
  section text, label text, detail text, date text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Ressentis (clé = date) ----------
create table if not exists public.hp_wellbeing (
  kv_key text primary key, patient_id text, date text,
  metrics jsonb, score int,
  updated_at timestamptz not null default now()
);

-- ---------- Professionnels ----------
create table if not exists public.hp_pros (
  kv_key text primary key, pro_id text unique not null,
  name text, first_name text, last_name text, photo text,
  specialty text, licence text, country text, city text, address text,
  activity text, phone text,
  documents jsonb, availability jsonb, structure jsonb, contact jsonb,
  tarification jsonb, security jsonb, engagement jsonb, delegates jsonb,
  verification_status text, role text, feed_token text, feed_token_at timestamptz,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Centres ----------
create table if not exists public.hp_centers (
  kv_key text primary key, centre_id text unique not null,
  name text, city text, type text, extra jsonb,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Avis centres / pros ----------
create table if not exists public.hp_center_reviews (
  kv_key text primary key, id text, center_id text,
  rating int, comment text, patient_id text, patient_name text,
  created_at timestamptz not null default now()
);
create table if not exists public.hp_pro_reviews (
  kv_key text primary key, id text, pro_id text,
  rating int, comment text, patient_id text, patient_name text,
  created_at timestamptz not null default now()
);

-- ---------- Créneaux d'agenda pro ----------
create table if not exists public.hp_agenda_slots (
  kv_key text primary key, id text, pro_id text,
  day int, hour int, patient text, motif text, type text,
  patient_id text, rdv_id text, status text, date_label text,
  for_famille_id text, for_name text, for_relation text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Messages ----------
create table if not exists public.hp_messages (
  kv_key text primary key, id text, conversation_id text,
  from_role text, author_id text, text text,
  created_at timestamptz not null default now()
);

-- ---------- Paiements ----------
create table if not exists public.hp_payments (
  kv_key text primary key, id text, patient_id text,
  amount numeric, currency text, method text, status text, purpose text, ref text,
  rdv_id text, ordonnance_id text, pro_id text, phone text,
  bank_iban text, card_last4 text, provider_ref text, provider_url text, provider text,
  mocked boolean, failure_reason text,
  created_at timestamptz, updated_at timestamptz not null default now()
);

-- ---------- Coffre-fort (métadonnées ; blob chiffré dans le storage) ----------
create table if not exists public.hp_vault (
  kv_key text primary key, id text, patient_id text,
  name text, category text, notes text, mime text, size int, iv text, path text,
  created_at timestamptz not null default now()
);

-- ---------- Liste d'attente ----------
create table if not exists public.hp_waitlist (
  kv_key text primary key, id text, pro_id text,
  patient_id text, patient_name text, patient_phone text, specialty text,
  desired_from timestamptz, desired_to timestamptz,
  created_at timestamptz not null default now(), notified_at timestamptz
);

-- ---------- Jetons RDV (lien SMS one-click) ----------
create table if not exists public.hp_rdv_tokens (
  kv_key text primary key, token text, patient_id text, rdv_id text,
  created_at timestamptz not null default now()
);

-- ---------- Marqueurs de rappels (dédup) ----------
create table if not exists public.hp_reminders (
  kv_key text primary key, patient_id text, rdv_id text, kind text,
  sent_at timestamptz, sms_ok boolean, mocked boolean
);
create table if not exists public.hp_vaccine_reminders (
  kv_key text primary key, patient_id text, vaccin_id text, next_due_date text,
  sent_at timestamptz, sms_ok boolean, mocked boolean
);

-- ---------- Podcast ----------
create table if not exists public.hp_podcast_feed (
  kv_key text primary key, items jsonb, updated_at timestamptz not null default now()
);
create table if not exists public.hp_podcast_transcripts (
  kv_key text primary key, episode_id text, words jsonb, lang text, cached_at bigint
);
create table if not exists public.hp_podcast_state (
  kv_key text primary key, patient_id text, favs text[], downloads text[], history jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.hp_podcast_notif (
  kv_key text primary key, patient_id text, enabled boolean, lang text,
  last_seen_at bigint, endpoint text, keys jsonb, updated_at bigint
);

-- ---------- OTP ----------
create table if not exists public.hp_otp (
  kv_key text primary key, phone text, code_hash text,
  expires_at bigint, attempts int, scope text, last_sent_at bigint
);

-- ===========================================================================
-- Index, RLS, Realtime (boucle sur toutes les tables hp_*)
-- ===========================================================================
do $$
declare
  t text;
  tables text[] := array[
    'hp_patients','hp_patient_emergency','hp_patient_consents','hp_patient_carnet',
    'hp_appointments','hp_prescriptions','hp_treatments','hp_notifications','hp_notes',
    'hp_assistance','hp_referrals','hp_contributions','hp_meals','hp_family_members',
    'hp_growth','hp_vaccines','hp_health_profile','hp_wellbeing','hp_pros','hp_centers',
    'hp_center_reviews','hp_pro_reviews','hp_agenda_slots','hp_messages','hp_payments',
    'hp_vault','hp_waitlist','hp_rdv_tokens','hp_reminders','hp_vaccine_reminders',
    'hp_podcast_feed','hp_podcast_transcripts','hp_podcast_state','hp_podcast_notif','hp_otp'
  ];
begin
  foreach t in array tables loop
    -- Index patient_id / pro_id quand la colonne existe
    if exists (select 1 from information_schema.columns where table_schema='public' and table_name=t and column_name='patient_id') then
      execute format('create index if not exists %1$s_patient_id_idx on public.%1$s (patient_id)', t);
    end if;
    if exists (select 1 from information_schema.columns where table_schema='public' and table_name=t and column_name='pro_id') then
      execute format('create index if not exists %1$s_pro_id_idx on public.%1$s (pro_id)', t);
    end if;

    -- RLS : service_role uniquement (bypass automatique + policy explicite)
    execute format('alter table public.%s enable row level security', t);
    execute format('drop policy if exists "service_role full access" on public.%s', t);
    execute format('create policy "service_role full access" on public.%s for all to service_role using (true) with check (true)', t);

    -- Realtime
    if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename=t) then
      execute format('alter publication supabase_realtime add table public.%s', t);
    end if;
    execute format('alter table public.%s replica identity full', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------------
-- LECTURE ANON (Realtime navigateur) — tables publiques non sensibles UNIQUEMENT.
-- Nécessaire pour src/app/components/realtime.ts côté navigateur.
-- ⚠️ N'ajoutez JAMAIS ici une table contenant des données de santé (PII).
-- ---------------------------------------------------------------------------
do $$
declare t text; tables text[] := array['hp_pros','hp_centers','hp_center_reviews','hp_pro_reviews','hp_podcast_feed'];
begin
  foreach t in array tables loop
    execute format('drop policy if exists "anon read" on public.%s', t);
    execute format('create policy "anon read" on public.%s for select to anon, authenticated using (true)', t);
  end loop;
end $$;
