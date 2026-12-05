// Liaison déterministe RDV ↔ salle de téléconsultation.
// Le patient et le praticien doivent atterrir dans la MÊME salle Jitsi. On la
// dérive de l'identifiant du rendez-vous : côté patient c'est `rdv.id`, côté pro
// c'est `slot.rdvId` — ce sont le même id, donc la salle est partagée sans
// aucun échange de lien.

export type CallMode = 'audio' | 'video';

/** Salle partagée pour un rendez-vous donné. */
export function roomForRdv(rdvId: string | number): string {
  const safe = String(rdvId).replace(/[^a-zA-Z0-9_-]/g, '');
  return `healthypage-rdv-${safe || 'sans-id'}`;
}

/** Construit un chemin vers l'écran de téléconsultation avec ses paramètres. */
export function teleconsultPath(
  base: string,
  opts: { room: string; mode?: CallMode; withName?: string; asName?: string },
): string {
  const p = new URLSearchParams();
  p.set('room', opts.room);
  if (opts.mode) p.set('mode', opts.mode);
  if (opts.withName) p.set('with', opts.withName);
  if (opts.asName) p.set('as', opts.asName);
  return `${base}?${p.toString()}`;
}
