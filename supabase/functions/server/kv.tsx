// ---------------------------------------------------------------------------
// Wrapper KV — remplace l'import direct de kv_store.tsx dans index.tsx.
//
// Les lectures (get/mget/getByPrefix) passent inchangées vers le KV store
// autogénéré. Les écritures (set/del/mset/mdel) écrivent d'abord dans le KV
// (source de vérité, comportement identique) PUIS répliquent en tâche de
// fond vers les vraies tables SQL hp_* (voir db_mirror.tsx) pour la lecture
// temps réel. Le miroir ne bloque jamais ni ne fait échouer l'écriture KV.
// ---------------------------------------------------------------------------
import * as base from "./kv_store.tsx";
import { mirrorSet, mirrorDel, mirrorMset, mirrorMdel } from "./db_mirror.tsx";

export const get = base.get;
export const mget = base.mget;
export const getByPrefix = base.getByPrefix;

export const set = async (key: string, value: any): Promise<void> => {
  await base.set(key, value);
  mirrorSet(key, value).catch((e) => console.log(`[kv] mirrorSet: ${e}`));
};

export const del = async (key: string): Promise<void> => {
  await base.del(key);
  mirrorDel(key).catch((e) => console.log(`[kv] mirrorDel: ${e}`));
};

export const mset = async (keys: string[], values: any[]): Promise<void> => {
  await base.mset(keys, values);
  mirrorMset(keys, values).catch((e) => console.log(`[kv] mirrorMset: ${e}`));
};

export const mdel = async (keys: string[]): Promise<void> => {
  await base.mdel(keys);
  mirrorMdel(keys).catch((e) => console.log(`[kv] mirrorMdel: ${e}`));
};
