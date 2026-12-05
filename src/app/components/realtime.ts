// ---------------------------------------------------------------------------
// Lecture temps réel (Supabase Realtime) des tables miroir hp_*.
//
// À n'utiliser QUE sur les tables où une policy de lecture anon a été activée
// (voir supabase/migrations/0001_hp_typed_tables.sql — bloc "LECTURE ANON").
// Tables publiques : hp_pros, hp_centers, hp_center_reviews, hp_pro_reviews,
// hp_podcast_feed (données non sensibles). N'abonnez PAS de tables PII avec la
// clé anon publique.
// ---------------------------------------------------------------------------
import { createClient, type RealtimeChannel } from "@supabase/supabase-js";
import { projectId as _projectId, publicAnonKey as _publicAnonKey } from "../../../utils/supabase/info";

const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID || _projectId;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || _publicAnonKey;

// Un seul client partagé (les abonnements multiplexent sur une WS).
let _client: ReturnType<typeof createClient> | null = null;
function client() {
  if (!_client) {
    _client = createClient(`https://${projectId}.supabase.co`, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      realtime: { params: { eventsPerSecond: 5 } },
    });
  }
  return _client;
}

/** Tables miroir publiques (lecture anon activée dans le SQL). */
export type PublicMirrorTable =
  | "hp_pros"
  | "hp_centers"
  | "hp_center_reviews"
  | "hp_pro_reviews"
  | "hp_podcast_feed";

/** Toutes les tables typées ont une PK `kv_key`. Le reste des colonnes dépend
 *  de la table (typées). On expose une base commune + index générique. */
export type MirrorRow<T = Record<string, any>> = {
  kv_key: string;
  updated_at?: string;
} & T;

type ChangeType = "INSERT" | "UPDATE" | "DELETE";

export interface MirrorChange<T = any> {
  type: ChangeType;
  key: string;
  row: MirrorRow<T> | null; // null pour DELETE
}

/**
 * Charge l'état initial puis pousse chaque changement en temps réel.
 * Retourne une fonction de désabonnement.
 *
 * @param filter optionnel : { column: "pro_id", value: "..." }
 */
export function subscribeMirror<T = Record<string, any>>(
  table: PublicMirrorTable,
  onChange: (change: MirrorChange<T>) => void,
  opts?: { filter?: { column: string; value: string } },
): () => void {
  const sb = client();
  const pgFilter = opts?.filter ? `${opts.filter.column}=eq.${opts.filter.value}` : undefined;

  const channel: RealtimeChannel = sb
    .channel(`mirror:${table}:${pgFilter ?? "all"}:${Math.random().toString(36).slice(2, 7)}`)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table, ...(pgFilter ? { filter: pgFilter } : {}) },
      (payload: any) => {
        const type = payload.eventType as ChangeType;
        const rec = (type === "DELETE" ? payload.old : payload.new) as MirrorRow<T> | undefined;
        onChange({ type, key: rec?.kv_key ?? payload.old?.kv_key ?? "", row: type === "DELETE" ? null : (rec ?? null) });
      },
    )
    .subscribe();

  return () => {
    sb.removeChannel(channel);
  };
}

/** Lecture ponctuelle (snapshot) d'une table miroir via l'API REST anon. */
export async function fetchMirror<T = Record<string, any>>(
  table: PublicMirrorTable,
  opts?: { filter?: { column: string; value: string }; limit?: number },
): Promise<MirrorRow<T>[]> {
  const sb = client();
  let q = sb.from(table).select("*").order("updated_at", { ascending: false });
  if (opts?.filter) q = q.eq(opts.filter.column, opts.filter.value);
  if (opts?.limit) q = q.limit(opts.limit);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as MirrorRow<T>[];
}
