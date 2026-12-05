// ---------------------------------------------------------------------------
// Hook React : liste temps réel d'une table miroir publique hp_*.
// Charge le snapshot initial (REST) puis applique les changements Realtime.
// ---------------------------------------------------------------------------
import { useEffect, useState } from "react";
import {
  subscribeMirror,
  fetchMirror,
  type PublicMirrorTable,
  type MirrorRow,
} from "./realtime";

interface State<T> {
  rows: MirrorRow<T>[];
  loading: boolean;
  error: string | null;
}

export function useRealtimeMirror<T = Record<string, any>>(
  table: PublicMirrorTable,
  opts?: { filter?: { column: string; value: string }; limit?: number },
): State<T> {
  const [state, setState] = useState<State<T>>({ rows: [], loading: true, error: null });
  const filterKey = opts?.filter ? `${opts.filter.column}:${opts.filter.value}` : "";

  useEffect(() => {
    let alive = true;

    fetchMirror<T>(table, opts)
      .then((rows) => alive && setState({ rows, loading: false, error: null }))
      .catch((e) => alive && setState({ rows: [], loading: false, error: String(e) }));

    const unsub = subscribeMirror<T>(
      table,
      (change) => {
        if (!alive) return;
        setState((prev) => {
          const rows = prev.rows.slice();
          const idx = rows.findIndex((r) => r.kv_key === change.key);
          if (change.type === "DELETE") {
            if (idx >= 0) rows.splice(idx, 1);
          } else if (change.row) {
            if (idx >= 0) rows[idx] = change.row;
            else rows.unshift(change.row);
          }
          return { ...prev, rows };
        });
      },
      opts?.filter ? { filter: opts.filter } : undefined,
    );

    return () => {
      alive = false;
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table, filterKey, opts?.limit]);

  return state;
}
