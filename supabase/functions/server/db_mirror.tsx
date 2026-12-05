// ---------------------------------------------------------------------------
// Miroir KV -> vraies tables SQL TYPÉES (colonnes réelles, pas un blob JSON).
//
// Le KV store reste la source d'écriture (l'app ne change pas). À chaque
// écriture, on réplique la valeur vers une vraie table relationnelle dont les
// champs scalaires sont de VRAIES COLONNES typées (text/int/numeric/bool/
// timestamptz). Seuls les sous-objets réellement imbriqués/variables
// (items d'ordonnance, disponibilités d'un pro, valeurs de ressenti…) restent
// en `jsonb` — c'est du bon modèle relationnel, pas un dump.
//
// Chaque table porte une colonne `kv_key` (PK) = la clé KV d'origine, ce qui
// rend l'upsert et le delete triviaux et fidèles au KV.
//
// Le schéma SQL correspondant est dans
// supabase/migrations/0001_hp_typed_tables.sql (à exécuter une fois).
// Tant qu'une table n'existe pas, le miroir ignore l'erreur silencieusement.
// ---------------------------------------------------------------------------
import { createClient } from "jsr:@supabase/supabase-js@2";

const admin = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
);

// ---- Coercitions sûres ----------------------------------------------------
const s = (v: any): string | null => (v == null ? null : String(v));
const num = (v: any): number | null => {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
const int = (v: any): number | null => {
  const n = num(v);
  return n == null ? null : Math.trunc(n);
};
const bool = (v: any): boolean | null => (v == null ? null : Boolean(v));
const arr = (v: any): string[] | null => (Array.isArray(v) ? v.map((x) => String(x)) : null);
const j = (v: any): any => (v == null ? null : v);
// ISO string / epoch-ms -> ISO timestamptz string
const ts = (v: any): string | null => {
  if (v == null) return null;
  if (typeof v === "number") return new Date(v).toISOString();
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d.toISOString();
};
const now = () => new Date().toISOString();

interface Mapped {
  table: string;
  row: Record<string, any>;
}

// ---- Routage clé -> table + ligne typée -----------------------------------
function mapRow(key: string, value: any): Mapped | null {
  const parts = key.split(":");
  const domain = parts[0];
  const v = value && typeof value === "object" ? (value as Record<string, any>) : {};

  switch (domain) {
    // ---------------- patient + sous-clés ----------------
    case "patient": {
      const pid = parts[1];
      if (parts.length === 2) {
        return {
          table: "hp_patients",
          row: {
            kv_key: key,
            patient_id: pid,
            first_name: s(v.firstName),
            last_name: s(v.lastName),
            email: s(v.email),
            phone: s(v.phone),
            dob: s(v.dob),
            sex: s(v.sex ?? v.gender),
            gender: s(v.gender ?? v.sex),
            address: s(v.address),
            city: s(v.city),
            country: s(v.country),
            blood_type: s(v.bloodType ?? v.blood),
            allergies: s(v.allergies),
            chronic_diseases: s(v.chronicDiseases),
            insurer: s(v.insurer),
            policy_number: s(v.policyNumber),
            em_name: s(v.emName ?? v.emergency?.name),
            em_relation: s(v.emRelation ?? v.emergency?.relation),
            em_phone: s(v.emPhone ?? v.emergency?.phone),
            height: num(v.height),
            weight: num(v.weight),
            blood_pressure: s(v.bloodPressure),
            profession: s(v.profession),
            photo: s(v.photo),
            nutrition: j(v.nutrition),
            carnets: j(v.carnets),
            created_at: ts(v.createdAt),
            updated_at: ts(v.updatedAt) ?? now(),
          },
        };
      }
      const suffix = parts.slice(2).join(":");
      if (suffix === "emergency")
        return { table: "hp_patient_emergency", row: { kv_key: key, patient_id: pid, name: s(v.name), relation: s(v.relation), phone: s(v.phone), extra: null, updated_at: now() } };
      if (suffix === "consents")
        return { table: "hp_patient_consents", row: { kv_key: key, patient_id: pid, signed_at: ts(v.signedAt), extra: v, updated_at: now() } };
      if (suffix === "carnet")
        return { table: "hp_patient_carnet", row: { kv_key: key, patient_id: pid, extra: v, updated_at: now() } };
      if (suffix === "podcast-state")
        return { table: "hp_podcast_state", row: { kv_key: key, patient_id: pid, favs: arr(v.favs), downloads: arr(v.downloads), history: j(v.history), updated_at: now() } };
      if (suffix === "podcast-notif")
        return { table: "hp_podcast_notif", row: { kv_key: key, patient_id: pid, enabled: bool(v.enabled), lang: s(v.lang), last_seen_at: int(v.lastSeenAt), endpoint: s(v.endpoint), keys: j(v.keys), updated_at: int(v.updatedAt) } };
      return null;
    }

    // ---------------- rdv ----------------
    case "rdv":
      return {
        table: "hp_appointments",
        row: {
          kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]),
          doctor: s(v.doctor), specialty: s(v.specialty), date_label: s(v.date), time_label: s(v.time),
          location: s(v.location), type: s(v.type), status: s(v.status), phone: s(v.phone), pro_id: s(v.proId),
          proposed_by_pro: bool(v.proposedByPro), for_famille_id: s(v.forFamilleId), for_name: s(v.forName), for_relation: s(v.forRelation),
          token: s(v.token), confirmed_at: ts(v.confirmedAt), cancelled_at: ts(v.cancelledAt),
          confirmed_source: s(v.confirmedSource), cancelled_source: s(v.cancelledSource),
          created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now(),
        },
      };

    // ---------------- ordonnance ----------------
    case "ordonnance":
      return {
        table: "hp_prescriptions",
        row: {
          kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]),
          title: s(v.title), items: j(v.items), signature: j(v.signature),
          type: s(v.type), ordonnance_id: s(v.ordonnanceId), requested_at: ts(v.requestedAt),
          medecin: s(v.medecin), original_date: s(v.originalDate),
          created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now(),
        },
      };

    // ---------------- traitement (fusion des 2 schémas) ----------------
    case "traitement":
      return {
        table: "hp_treatments",
        row: {
          kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]),
          name: s(v.name ?? v.nom), dosage: s(v.dosage ?? v.posologie),
          schedule: arr(v.schedule ?? v.horaires), duration: s(v.duration ?? v.duree),
          debut: s(v.debutTraitement), fin: s(v.finTraitement), color: s(v.color),
          taken_log: j(v.takenLog), taken: j(v.taken), en_cours: bool(v.enCours),
          stock: int(v.stock), stock_initial: int(v.stockInitial), source: s(v.source),
          deleted: bool(v._deleted),
          created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now(),
        },
      };

    // ---------------- notification (fusion body/message + icon) ----------------
    case "notification":
      return {
        table: "hp_notifications",
        row: {
          kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]),
          title: s(v.title), body: s(v.body ?? v.message), icon: s(v.icon), type: s(v.type),
          read: bool(v.read), rdv_id: s(v.rdvId), pro_id: s(v.proId), vaccin_id: s(v.vaccinId),
          due_at: ts(v.dueAt), created_at: ts(v.createdAt) ?? now(),
        },
      };

    // ---------------- note ----------------
    case "note":
      return { table: "hp_notes", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), text: s(v.text), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- assistance ----------------
    case "assistance":
      return { table: "hp_assistance", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), service: s(v.service), title: s(v.title), fields: j(v.fields), comment: s(v.comment), status: s(v.status), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- filleul ----------------
    case "filleul":
      return { table: "hp_referrals", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), first_name: s(v.firstName), last_name: s(v.lastName), phone: s(v.phone), relation: s(v.relation), vulnerability: s(v.vulnerability), status: s(v.status), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- contribution ----------------
    case "contribution":
      return { table: "hp_contributions", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), amount: num(v.amount), type: s(v.type), note: s(v.note), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- meal ----------------
    case "meal":
      return { table: "hp_meals", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), label: s(v.label), kcal: num(v.kcal), proteins: num(v.proteins), carbs: num(v.carbs), fats: num(v.fats), fiber: num(v.fiber), kind: s(v.kind), glasses: int(v.glasses), recommendation: s(v.recommendation), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- famille ----------------
    case "famille":
      return { table: "hp_family_members", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), first_name: s(v.firstName), last_name: s(v.lastName), relation: s(v.relation), dob: s(v.dob), blood_type: s(v.bloodType), phone: s(v.phone), city: s(v.city), country: s(v.country), diaspora: bool(v.diaspora), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- growth ----------------
    case "growth":
      return { table: "hp_growth", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), date: s(v.date), age_months: int(v.ageMonths), weight: num(v.weight), height: num(v.height), head_circ: num(v.headCirc), notes: s(v.notes), child_id: s(v.childId), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- vaccin ----------------
    case "vaccin":
      return { table: "hp_vaccines", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), name: s(v.name), dose_label: s(v.doseLabel), dose_date: s(v.doseDate), next_due_date: s(v.nextDueDate), lot: s(v.lot), site: s(v.site), notes: s(v.notes), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- profilsante ----------------
    case "profilsante":
      return { table: "hp_health_profile", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), section: s(v.section), label: s(v.label), detail: s(v.detail), date: s(v.date), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- ressenti (clé = date, pas d'id) ----------------
    case "ressenti":
      return { table: "hp_wellbeing", row: { kv_key: key, patient_id: s(v.patientId ?? parts[1]), date: s(v.date ?? parts[2]), metrics: j(v.values), score: int(v.score), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- pro ----------------
    case "pro":
      return {
        table: "hp_pros",
        row: {
          kv_key: key, pro_id: s(v.id ?? parts[1]), name: s(v.name), first_name: s(v.firstName), last_name: s(v.lastName),
          photo: s(v.photo), specialty: s(v.specialty), licence: s(v.licence), country: s(v.country), city: s(v.city), address: s(v.address),
          activity: s(v.activity), phone: s(v.phone), documents: j(v.documents), availability: j(v.availability), structure: j(v.structure),
          contact: j(v.contact), tarification: j(v.tarification), security: j(v.security), engagement: j(v.engagement),
          verification_status: s(v.verificationStatus), role: s(v.role), delegates: j(v.delegates), feed_token: s(v.feedToken), feed_token_at: ts(v.feedTokenAt),
          created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now(),
        },
      };

    // ---------------- centre ----------------
    case "centre":
      return { table: "hp_centers", row: { kv_key: key, centre_id: s(v.id ?? parts[1]), name: s(v.name), city: s(v.city), type: s(v.type), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now(), extra: v } };

    // ---------------- centerReview ----------------
    case "centerReview":
      return { table: "hp_center_reviews", row: { kv_key: key, id: s(v.id ?? parts[2]), center_id: s(v.centerId ?? parts[1]), rating: int(v.rating), comment: s(v.comment), patient_id: s(v.patientId), patient_name: s(v.patientName), created_at: ts(v.createdAt) ?? now() } };

    // ---------------- proReview ----------------
    case "proReview":
      return { table: "hp_pro_reviews", row: { kv_key: key, id: s(v.id ?? parts[2]), pro_id: s(v.proId ?? parts[1]), rating: int(v.rating), comment: s(v.comment), patient_id: s(v.patientId), patient_name: s(v.patientName), created_at: ts(v.createdAt) ?? now() } };

    // ---------------- agendapro ----------------
    case "agendapro":
      return { table: "hp_agenda_slots", row: { kv_key: key, id: s(v.id ?? parts[2]), pro_id: s(v.proId ?? parts[1]), day: int(v.day), hour: int(v.hour), patient: s(v.patient), motif: s(v.motif), type: s(v.type), patient_id: s(v.patientId), rdv_id: s(v.rdvId), status: s(v.status), date_label: s(v.date), for_famille_id: s(v.forFamilleId), for_name: s(v.forName), for_relation: s(v.forRelation), created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now() } };

    // ---------------- message ----------------
    case "message":
      return { table: "hp_messages", row: { kv_key: key, id: s(v.id ?? parts[2]), conversation_id: s(v.conversationId ?? parts[1]), from_role: s(v.from), author_id: s(v.authorId), text: s(v.text), created_at: ts(v.createdAt) ?? now() } };

    // ---------------- payment ----------------
    case "payment":
      return {
        table: "hp_payments",
        row: {
          kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), amount: num(v.amount), currency: s(v.currency),
          method: s(v.method), status: s(v.status), purpose: s(v.purpose), ref: s(v.ref), rdv_id: s(v.rdvId), ordonnance_id: s(v.ordonnanceId),
          pro_id: s(v.proId), phone: s(v.phone), bank_iban: s(v.bankIban), card_last4: s(v.cardLast4), provider_ref: s(v.providerRef),
          provider_url: s(v.providerUrl), provider: s(v.provider), mocked: bool(v.mocked), failure_reason: s(v.failureReason),
          created_at: ts(v.createdAt), updated_at: ts(v.updatedAt) ?? now(),
        },
      };

    // ---------------- vault ----------------
    case "vault":
      return { table: "hp_vault", row: { kv_key: key, id: s(v.id ?? parts[2]), patient_id: s(v.patientId ?? parts[1]), name: s(v.name), category: s(v.category), notes: s(v.notes), mime: s(v.mime), size: int(v.size), iv: s(v.iv), path: s(v.path), created_at: ts(v.createdAt) ?? now() } };

    // ---------------- waitlist ----------------
    case "waitlist":
      return { table: "hp_waitlist", row: { kv_key: key, id: s(v.id ?? parts[2]), pro_id: s(v.proId ?? parts[1]), patient_id: s(v.patientId), patient_name: s(v.patientName), patient_phone: s(v.patientPhone), specialty: s(v.specialty), desired_from: ts(v.desiredFrom), desired_to: ts(v.desiredTo), created_at: ts(v.createdAt) ?? now(), notified_at: ts(v.notifiedAt) } };

    // ---------------- rdvtoken ----------------
    case "rdvtoken":
      return { table: "hp_rdv_tokens", row: { kv_key: key, token: s(parts[1]), patient_id: s(v.patientId), rdv_id: s(v.rdvId), created_at: ts(v.createdAt) ?? now() } };

    // ---------------- reminder ----------------
    case "reminder":
      return { table: "hp_reminders", row: { kv_key: key, patient_id: s(parts[1]), rdv_id: s(v.rdvId ?? parts[2]), kind: s(v.kind ?? parts[3]), sent_at: ts(v.sentAt), sms_ok: bool(v.smsOk), mocked: bool(v.mocked) } };

    // ---------------- vaccin-reminder ----------------
    case "vaccin-reminder":
      return { table: "hp_vaccine_reminders", row: { kv_key: key, patient_id: s(v.patientId ?? parts[1]), vaccin_id: s(v.vaccinId ?? parts[2]), next_due_date: s(v.nextDueDate ?? parts[3]), sent_at: ts(v.sentAt), sms_ok: bool(v.smsOk), mocked: bool(v.mocked) } };

    // ---------------- podcast (feed / transcript) ----------------
    case "podcast": {
      if (key === "podcast:feed")
        return { table: "hp_podcast_feed", row: { kv_key: key, items: Array.isArray(value) ? value : j(v.items ?? value), updated_at: now() } };
      if (parts[2] === "transcript")
        return { table: "hp_podcast_transcripts", row: { kv_key: key, episode_id: s(parts[1]), words: j(v.words), lang: s(v.lang), cached_at: int(v.cachedAt) } };
      return null;
    }

    // ---------------- otp ----------------
    case "otp":
      return { table: "hp_otp", row: { kv_key: key, phone: s(parts[1]), code_hash: s(v.codeHash), expires_at: int(v.expiresAt), attempts: int(v.attempts), scope: s(v.scope), last_sent_at: int(v.lastSentAt) } };

    default:
      return null;
  }
}

const isMissingTable = (msg: string) =>
  /does not exist|schema cache|could not find the table|relation .* does not exist|column .* does not exist/i.test(msg);

// ---- API du miroir --------------------------------------------------------
export async function mirrorSet(key: string, value: any): Promise<void> {
  const m = mapRow(key, value);
  if (!m) return;
  const { error } = await admin.from(m.table).upsert(m.row, { onConflict: "kv_key" });
  if (error && !isMissingTable(error.message)) console.log(`[mirror] upsert ${m.table} (${key}): ${error.message}`);
}

export async function mirrorDel(key: string): Promise<void> {
  const m = mapRow(key, {});
  if (!m) return;
  const { error } = await admin.from(m.table).delete().eq("kv_key", key);
  if (error && !isMissingTable(error.message)) console.log(`[mirror] delete ${m.table} (${key}): ${error.message}`);
}

export async function mirrorMset(keys: string[], values: any[]): Promise<void> {
  await Promise.all(keys.map((k, i) => mirrorSet(k, values[i])));
}
export async function mirrorMdel(keys: string[]): Promise<void> {
  await Promise.all(keys.map((k) => mirrorDel(k)));
}

// Toutes les tables typées (pour l'endpoint domains + doc).
export const MIRROR_TABLES = [
  "hp_patients", "hp_patient_emergency", "hp_patient_consents", "hp_patient_carnet",
  "hp_appointments", "hp_prescriptions", "hp_treatments", "hp_notifications", "hp_notes",
  "hp_assistance", "hp_referrals", "hp_contributions", "hp_meals", "hp_family_members",
  "hp_growth", "hp_vaccines", "hp_health_profile", "hp_wellbeing", "hp_pros", "hp_centers",
  "hp_center_reviews", "hp_pro_reviews", "hp_agenda_slots", "hp_messages", "hp_payments",
  "hp_vault", "hp_waitlist", "hp_rdv_tokens", "hp_reminders", "hp_vaccine_reminders",
  "hp_podcast_feed", "hp_podcast_transcripts", "hp_podcast_state", "hp_podcast_notif", "hp_otp",
] as const;

// Backfill : recopie tout le KV existant vers les tables typées.
export async function backfillAll(): Promise<{ scanned: number; mirrored: number; skipped: number; byTable: Record<string, number> }> {
  const byTable: Record<string, number> = {};
  let scanned = 0, mirrored = 0, skipped = 0;
  const pageSize = 1000;
  let from = 0;

  for (;;) {
    const { data, error } = await admin.from("kv_store_7cbeffac").select("key, value").range(from, from + pageSize - 1);
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) break;

    const batches = new Map<string, any[]>();
    for (const rec of data) {
      scanned++;
      const m = mapRow(rec.key, rec.value);
      if (!m) { skipped++; continue; }
      if (!batches.has(m.table)) batches.set(m.table, []);
      batches.get(m.table)!.push(m.row);
    }

    for (const [table, rows] of batches) {
      // upsert par lots de 500 pour rester sous les limites
      for (let i = 0; i < rows.length; i += 500) {
        const chunk = rows.slice(i, i + 500);
        const { error: upErr } = await admin.from(table).upsert(chunk, { onConflict: "kv_key" });
        if (upErr && !isMissingTable(upErr.message)) {
          console.log(`[backfill] ${table}: ${upErr.message}`);
        } else if (!upErr) {
          mirrored += chunk.length;
          byTable[table] = (byTable[table] ?? 0) + chunk.length;
        }
      }
    }

    if (data.length < pageSize) break;
    from += pageSize;
  }
  return { scanned, mirrored, skipped, byTable };
}
