// ---------------------------------------------------------------------------
// Miroir KV -> vraies tables SQL (hp_<domaine>)
//
// Le projet stocke toutes ses données dans une seule table clé/valeur
// (kv_store_7cbeffac). Ce module réplique CHAQUE écriture vers une vraie
// table SQL par domaine (hp_patient, hp_rdv, ...), afin que les données
// soient lisibles/écrites en temps réel (Supabase Realtime) et exploitables
// comme de vraies tables relationnelles.
//
// Le nom de la table est dérivé du 1er segment de la clé KV :
//   "patient:123"          -> hp_patient
//   "rdv:123:456"          -> hp_rdv
//   "vaccin-reminder:..."  -> hp_vaccin_reminder
//
// IMPORTANT : les tables doivent d'abord être créées côté base
// (voir supabase/migrations/0001_hp_mirror_tables.sql — à exécuter une fois
// dans le SQL editor Supabase). Tant qu'une table n'existe pas, le miroir
// ignore silencieusement l'erreur pour ne jamais bloquer une écriture KV.
// ---------------------------------------------------------------------------
import { createClient } from "jsr:@supabase/supabase-js@2";

const admin = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
);

// Tous les domaines KV présents dans le projet (1er segment de clé).
// "n'oublie aucune table" -> liste exhaustive.
export const MIRROR_DOMAINS = [
  "patient", "rdv", "ordonnance", "traitement", "notification", "note",
  "assistance", "filleul", "contribution", "meal", "famille", "growth",
  "vaccin", "profilsante", "ressenti", "pro", "centre", "centerReview",
  "proReview", "agendapro", "message", "payment", "vault", "waitlist",
  "rdvtoken", "reminder", "vaccin-reminder", "podcast", "otp",
] as const;

const KNOWN = new Set<string>(MIRROR_DOMAINS as readonly string[]);

export const tableFor = (domain: string) =>
  "hp_" + domain.toLowerCase().replace(/[^a-z0-9]+/g, "_");

const domainOf = (key: string) => key.split(":")[0];

// Erreurs à ignorer (table pas encore créée / cache PostgREST).
const isMissingTable = (msg: string) =>
  /does not exist|schema cache|could not find the table|relation .* does not exist/i.test(msg);

function rowFor(key: string, value: any) {
  const parts = key.split(":");
  const obj = value && typeof value === "object" ? (value as Record<string, any>) : null;
  const id =
    (obj && (obj.id ?? obj.uid)) != null
      ? String(obj.id ?? obj.uid)
      : parts[parts.length - 1] ?? null;
  const patientId =
    obj && (obj.patientId ?? obj.patient_id) != null
      ? String(obj.patientId ?? obj.patient_id)
      : parts.length > 1
        ? parts[1]
        : null;
  return {
    key,
    id,
    patient_id: patientId,
    data: value ?? {},
    updated_at: new Date().toISOString(),
  };
}

export async function mirrorSet(key: string, value: any): Promise<void> {
  const domain = domainOf(key);
  if (!KNOWN.has(domain)) return;
  const table = tableFor(domain);
  const { error } = await admin.from(table).upsert(rowFor(key, value), { onConflict: "key" });
  if (error && !isMissingTable(error.message)) {
    console.log(`[mirror] upsert ${table} failed: ${error.message}`);
  }
}

export async function mirrorDel(key: string): Promise<void> {
  const domain = domainOf(key);
  if (!KNOWN.has(domain)) return;
  const table = tableFor(domain);
  const { error } = await admin.from(table).delete().eq("key", key);
  if (error && !isMissingTable(error.message)) {
    console.log(`[mirror] delete ${table} failed: ${error.message}`);
  }
}

export async function mirrorMset(keys: string[], values: any[]): Promise<void> {
  await Promise.all(keys.map((k, i) => mirrorSet(k, values[i])));
}

export async function mirrorMdel(keys: string[]): Promise<void> {
  await Promise.all(keys.map((k) => mirrorDel(k)));
}

// Backfill : recopie tout le KV existant vers les tables hp_*.
// On lit directement kv_store_7cbeffac (key + value) car getByPrefix() perd
// les clés. Pagination pour supporter de gros volumes.
export async function backfillAll(): Promise<{
  scanned: number;
  mirrored: number;
  skipped: number;
  byDomain: Record<string, number>;
}> {
  const byDomain: Record<string, number> = {};
  let scanned = 0;
  let mirrored = 0;
  let skipped = 0;
  const pageSize = 1000;
  let from = 0;

  for (;;) {
    const { data, error } = await admin
      .from("kv_store_7cbeffac")
      .select("key, value")
      .range(from, from + pageSize - 1);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) break;

    // Regroupe par table pour des upserts en lot.
    const batches = new Map<string, any[]>();
    for (const row of data) {
      scanned++;
      const domain = domainOf(row.key);
      if (!KNOWN.has(domain)) {
        skipped++;
        continue;
      }
      const table = tableFor(domain);
      if (!batches.has(table)) batches.set(table, []);
      batches.get(table)!.push(rowFor(row.key, row.value));
      byDomain[domain] = (byDomain[domain] ?? 0) + 1;
    }

    for (const [table, rows] of batches) {
      const { error: upErr } = await admin.from(table).upsert(rows, { onConflict: "key" });
      if (upErr && !isMissingTable(upErr.message)) {
        console.log(`[backfill] upsert ${table} failed: ${upErr.message}`);
      } else if (!upErr) {
        mirrored += rows.length;
      }
    }

    if (data.length < pageSize) break;
    from += pageSize;
  }

  return { scanned, mirrored, skipped, byDomain };
}
