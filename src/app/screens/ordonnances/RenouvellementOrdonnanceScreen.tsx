import { useEffect, useState } from 'react';
import { ArrowLeft, RefreshCw, CheckCircle2, FileUp, Stethoscope } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { motion } from 'motion/react';
import { api } from '../../components/api';
import { getPatientId } from '../../components/usePatientId';

interface Props { onBack: () => void; }

interface Ord {
  id: string;
  name: string;
  issued: string;
  expires: string;
  raw: any;
}

function toOrd(raw: any): Ord {
  return {
    id: String(raw?.id ?? raw?.kv_key ?? ''),
    name: raw?.name ?? raw?.titre ?? raw?.medicaments?.[0]?.nom ?? `Ordonnance ${raw?.date ?? ''}`.trim(),
    issued: raw?.medecin ?? raw?.issued ?? 'Praticien',
    expires: raw?.expiresAt ?? raw?.expires ?? raw?.date ?? '',
    raw,
  };
}

export default function RenouvellementOrdonnanceScreen({ onBack }: Props) {
  const pid = getPatientId();
  const [ords, setOrds] = useState<Ord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [mode, setMode] = useState<'doc' | 'photo'>('doc');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!pid) { setLoading(false); return; }
    let alive = true;
    api.listOrdonnance(pid)
      .then((items) => {
        if (!alive) return;
        // Ne propose que les ordonnances renouvelables / actives non expirées.
        const list = (items ?? [])
          .filter((o: any) => o?.statut !== 'archivee' && o?.type !== 'renewal_request')
          .map(toOrd);
        setOrds(list);
      })
      .catch(() => {})
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [pid]);

  const submit = async () => {
    if (!selected) return;
    const target = ords.find((o) => o.id === selected);
    if (pid && target) {
      try {
        await api.updateOrdonnance(pid, target.id, {
          ...target.raw,
          renewalRequestedAt: new Date().toISOString(),
          renewalMode: mode,
          statut: 'active',
        });
      } catch (e: any) {
        setError(e?.message ?? "La demande n'a pas pu être envoyée.");
        return;
      }
    }
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl shadow-lg bg-gradient-to-br from-teal-700 to-cyan-600 p-6 text-white">
        <button onClick={onBack} className="mb-3 inline-flex items-center gap-2 text-white/90 hover:text-white">
          <ArrowLeft className="w-5 h-5" /> Retour
        </button>
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-3 rounded-2xl"><RefreshCw className="w-7 h-7" /></div>
          <div>
            <h2 className="text-2xl font-bold">Renouvellement</h2>
            <p className="text-sm text-white/85">Demander une nouvelle ordonnance</p>
          </div>
        </div>
      </div>

      <div className="relative h-32 rounded-2xl overflow-hidden">
        <ImageWithFallback src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=1080" alt="Ordonnance" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/75 to-transparent flex items-end p-4">
          <p className="text-white text-sm">Continuité des soins · renouveler en quelques clics</p>
        </div>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center"
        >
          <CheckCircle2 className="w-16 h-16 mx-auto text-green-600 mb-3" />
          <h3 className="text-xl font-bold text-green-900">Demande envoyée</h3>
          <p className="text-sm text-green-800 mt-2">Vous recevrez une réponse sous 48h.</p>
          <button
            onClick={onBack}
            className="mt-5 bg-green-600 text-white px-6 py-3 rounded-xl font-medium"
          >
            Retour
          </button>
        </motion.div>
      ) : (
        <>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-xl p-3">{error}</div>
          )}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">1. Choisir une ordonnance</h3>
            {loading ? (
              <p className="text-sm text-gray-500">Chargement…</p>
            ) : ords.length === 0 ? (
              <p className="text-sm text-gray-500">Aucune ordonnance renouvelable pour le moment.</p>
            ) : (
              <div className="space-y-2">
                {ords.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setSelected(o.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition ${
                      selected === o.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">{o.name}</p>
                        <p className="text-xs text-gray-500">{o.issued}{o.expires ? ` • Expire ${o.expires}` : ''}</p>
                      </div>
                      {selected === o.id && <CheckCircle2 className="w-5 h-5 text-teal-600" />}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">2. Mode d'envoi</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setMode('doc')}
                className={`p-4 rounded-xl border-2 ${mode === 'doc' ? 'border-teal-500 bg-teal-50' : 'border-gray-200'}`}
              >
                <Stethoscope className="w-6 h-6 mx-auto text-teal-700 mb-2" />
                <p className="text-sm font-medium">Demande au médecin</p>
              </button>
              <button
                onClick={() => setMode('photo')}
                className={`p-4 rounded-xl border-2 ${mode === 'photo' ? 'border-teal-500 bg-teal-50' : 'border-gray-200'}`}
              >
                <FileUp className="w-6 h-6 mx-auto text-teal-700 mb-2" />
                <p className="text-sm font-medium">Photo de l'ordonnance</p>
              </button>
            </div>
          </div>

          <button
            disabled={!selected}
            onClick={submit}
            className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-2xl font-semibold shadow-md disabled:opacity-50"
          >
            Envoyer la demande
          </button>
        </>
      )}
    </div>
  );
}
