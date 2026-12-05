import { LEVELS } from '../data/medicinales';
import type { Level } from '../data/medicinales';
import { MUTED, LINE } from './kit';

/* Badge « niveau de preuve » : rend visible la nature de chaque affirmation. */
export function EvidenceBadge({ level, compact = false }: { level: Level; compact?: boolean }) {
  const l = LEVELS[level];
  return (
    <span
      title={l.desc}
      className={`inline-flex items-center gap-2 ${compact ? 'text-[10px] px-2 py-0.5' : 'text-[11px] px-2.5 py-1'} uppercase tracking-[0.14em] border border-[color-mix(in_srgb,var(--ink)_30%,transparent)] bg-[color-mix(in_srgb,var(--paper)_70%,transparent)]`}
    >
      <span aria-hidden className={`w-2 h-2 rounded-full shrink-0 ${l.dot}`} />
      {l.label}
    </span>
  );
}

export function EvidenceLegend({ levels }: { levels?: Level[] }) {
  const list = (levels ?? (Object.keys(LEVELS) as Level[]));
  return (
    <dl className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t ${LINE}`}>
      {list.map((k) => (
        <div key={k} className={`py-5 border-b ${LINE}`}>
          <dt className="flex items-center gap-3 text-[15px] font-medium">
            <span aria-hidden className={`w-2.5 h-2.5 rounded-full ${LEVELS[k].dot}`} />
            {LEVELS[k].label}
          </dt>
          <dd className={`mt-2 text-sm leading-relaxed ${MUTED}`}>{LEVELS[k].desc}</dd>
        </div>
      ))}
    </dl>
  );
}
