import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, ScreenShare, X, Send, FileText, Pill, Calendar, Download, Wifi, Copy, Check, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import JitsiVideoCall from '../components/JitsiVideoCall';
import { getPatientId } from '../components/usePatientId';
import { getCurrentAccount, isDemoAccount } from '../components/accounts';

interface Props {
  onBack: () => void;
  onNavigate?: (screen: string) => void;
}

interface Msg { id: string; from: 'me' | 'doc'; text: string; time: string }
type CallMode = 'audio' | 'video';

// Données médicales de démonstration : n'apparaissent QUE pour le compte démo.
const DEMO_DOC_NOTES = [
  'Auscultation : ras',
  'Tension : 125/80, normale',
  'Symptômes compatibles avec rhinopharyngite virale',
];

const DEMO_PRESCRIPTION = [
  { name: 'Paracétamol 1g', dose: '1 cp x 3/jour si fièvre', duration: '5 jours' },
  { name: 'Sérum physiologique', dose: 'Lavage nasal matin/soir', duration: '7 jours' },
];

const readParams = () => {
  try {
    const sp = new URLSearchParams(window.location.search);
    return {
      room: (sp.get('room') || '').trim() || null,
      mode: (sp.get('mode') as CallMode) || 'video',
      withName: (sp.get('with') || '').trim() || null,
      asName: (sp.get('as') || '').trim() || null,
    };
  } catch {
    return { room: null, mode: 'video' as CallMode, withName: null, asName: null };
  }
};

const computeRoomName = (fromUrl: string | null): string => {
  if (fromUrl) return fromUrl;
  const pid = getPatientId() ?? 'guest';
  const day = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `healthypage-${pid}-${day}`;
};

const localDisplayName = (asName: string | null): string => {
  if (asName) return asName;
  const acc = getCurrentAccount();
  if (acc?.firstName) return `${acc.firstName}${acc.lastName ? ' ' + acc.lastName : ''}`.trim();
  try {
    const raw = window.localStorage.getItem('healthy-page:patient-name');
    if (raw) return raw;
  } catch {}
  return 'Patient';
};

export default function TeleconsultationScreen({ onBack, onNavigate }: Props) {
  const params = useMemo(readParams, []);
  const room = useMemo(() => computeRoomName(params.room), [params.room]);
  const displayName = useMemo(() => localDisplayName(params.asName), [params.asName]);
  const isVideoCall = params.mode !== 'audio';
  const peerName = params.withName || 'Praticien';
  const demo = useMemo(isDemoAccount, []);

  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(isVideoCall);
  const [duration, setDuration] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(
    demo ? [{ id: 'm1', from: 'doc', text: 'Bonjour, je vous écoute. Pouvez-vous décrire vos symptômes ?', time: '10:31' }] : [],
  );
  const [input, setInput] = useState('');
  const [quality, setQuality] = useState<'good' | 'ok' | 'poor'>('good');
  const [participants, setParticipants] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  const apiRef = useRef<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const docNotes = demo ? DEMO_DOC_NOTES : [];
  const prescription = demo ? DEMO_PRESCRIPTION : [];

  useEffect(() => { const t = setInterval(() => setDuration((d) => d + 1), 1000); return () => clearInterval(t); }, []);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, showChat]);

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const send = () => {
    const v = input.trim(); if (!v) return;
    const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    setMessages((m) => [...m, { id: Date.now().toString(), from: 'me', text: v, time: now }]);
    setInput('');
    try { apiRef.current?.executeCommand('sendChatMessage', v); } catch {}
  };

  // Branche les événements Jitsi : chat entrant + qualité réseau réelle.
  const wireApi = (api: any) => {
    apiRef.current = api;
    try {
      api.addListener('incomingMessage', (e: any) => {
        const text = e?.message; if (!text) return;
        const now = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        setMessages((m) => [...m, { id: `in-${Date.now()}`, from: 'doc', text, time: now }]);
        setShowChat((s) => s);
      });
      api.addListener('audioMuteStatusChanged', (e: any) => setMic(!e?.muted));
      api.addListener('videoMuteStatusChanged', (e: any) => setCam(!e?.muted));
      api.addListener('connectionQualityChanged', (e: any) => {
        const pct = typeof e?.quality === 'number' ? e.quality : 100;
        setQuality(pct >= 70 ? 'good' : pct >= 35 ? 'ok' : 'poor');
      });
    } catch {}
  };

  const downloadOrdonnance = () => {
    const txt = `ORDONNANCE - Healthy Page\n${peerName} · ${new Date().toLocaleDateString('fr-FR')}\n\n` +
      prescription.map((p) => `- ${p.name} : ${p.dose} (${p.duration})`).join('\n') +
      `\n\nNotes :\n${docNotes.map((n) => `• ${n}`).join('\n')}`;
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `ordonnance-${Date.now()}.txt`;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  const toggleMic = () => {
    try { apiRef.current?.executeCommand('toggleAudio'); } catch {}
    setMic((v) => !v);
  };
  const toggleCam = () => {
    try { apiRef.current?.executeCommand('toggleVideo'); } catch {}
    setCam((v) => !v);
  };
  const shareScreen = () => {
    try { apiRef.current?.executeCommand('toggleShareScreen'); } catch {}
  };
  const hangUp = () => {
    try { apiRef.current?.executeCommand('hangup'); } catch {}
    setShowSummary(true);
  };

  const copyInviteLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(room)}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {}
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="inline-flex items-center gap-2 text-gray-700 hover:text-teal-700">
          <ArrowLeft className="w-5 h-5" /> Retour
        </button>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${quality === 'good' ? 'bg-green-100 text-green-700' : quality === 'ok' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-700'}`}>
            <Wifi className="w-3 h-3" /> {quality === 'good' ? 'HD' : quality === 'ok' ? 'Stable' : 'Faible'}
          </span>
          <span className="text-sm text-gray-500 inline-flex items-center gap-1">
            {isVideoCall ? <Video className="w-3.5 h-3.5" /> : <Phone className="w-3.5 h-3.5" />}
            {isVideoCall ? 'Téléconsult' : 'Appel audio'} • {fmt(duration)}
          </span>
          {participants > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{participants + 1} en ligne</span>
          )}
        </div>
      </div>

      <div className="text-sm text-slate-600">Avec <span className="font-semibold text-slate-900">{peerName}</span></div>

      <div className={`relative rounded-3xl overflow-hidden bg-slate-900 shadow-2xl ${isVideoCall ? 'aspect-[9/14] sm:aspect-video' : 'aspect-[16/7]'}`}>
        <JitsiVideoCall
          room={room}
          displayName={displayName}
          startWithAudioMuted={!mic}
          startWithVideoMuted={!isVideoCall || !cam}
          onApiReady={wireApi}
          onParticipantJoined={() => setParticipants((n) => n + 1)}
          onParticipantLeft={() => setParticipants((n) => Math.max(0, n - 1))}
          onHangup={() => setShowSummary(true)}
        />

        {!isVideoCall && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-white/90 gap-3">
            <div className="w-20 h-20 rounded-full bg-teal-600/30 flex items-center justify-center">
              <Phone className="w-9 h-9" />
            </div>
            <p className="text-sm">Appel audio en cours · {fmt(duration)}</p>
          </div>
        )}

        <AnimatePresence>
          {showChat && (
            <motion.div
              initial={{ x: 320, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 320, opacity: 0 }}
              className="absolute right-0 top-0 bottom-0 w-full sm:w-80 bg-white/95 backdrop-blur shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-3 border-b">
                <h3 className="font-semibold text-gray-900">Chat de séance</h3>
                <button onClick={() => setShowChat(false)} className="text-gray-500"><X className="w-4 h-4" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {messages.length === 0 && (
                  <p className="text-xs text-gray-400 text-center mt-4">Aucun message. Écrivez pour démarrer la conversation.</p>
                )}
                {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${m.from === 'me' ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                      <p>{m.text}</p>
                      <p className={`text-[10px] mt-0.5 ${m.from === 'me' ? 'text-teal-100' : 'text-gray-500'}`}>{m.time}</p>
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
              <div className="p-2 border-t flex gap-1.5">
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Écrire…" className="flex-1 px-3 py-2 rounded-xl bg-gray-100 text-sm" />
                <button onClick={send} className="px-3 py-2 bg-teal-600 text-white rounded-xl"><Send className="w-4 h-4" /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Salle de consultation</p>
          <p className="font-mono text-sm text-slate-800 truncate">{room}</p>
          <p className="text-xs text-slate-500">Partagez le lien pour inviter votre praticien.</p>
        </div>
        <button onClick={copyInviteLink} className="px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold inline-flex items-center gap-1.5 flex-shrink-0">
          {linkCopied ? <><Check className="w-4 h-4" /> Copié</> : <><Copy className="w-4 h-4" /> Lien</>}
        </button>
      </div>

      {docNotes.length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"><FileText className="w-4 h-4 text-teal-600" /> Notes en temps réel</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            {docNotes.map((n, i) => <li key={i} className="flex gap-2"><span className="text-teal-600">•</span>{n}</li>)}
          </ul>
        </div>
      )}

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-around">
          <button onClick={toggleMic} className={`p-4 rounded-2xl transition ${mic ? 'bg-gray-100 text-gray-700' : 'bg-red-100 text-red-700'}`}>
            {mic ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </button>
          {isVideoCall && (
            <button onClick={toggleCam} className={`p-4 rounded-2xl transition ${cam ? 'bg-gray-100 text-gray-700' : 'bg-red-100 text-red-700'}`}>
              {cam ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
            </button>
          )}
          {isVideoCall && (
            <button onClick={shareScreen} className="p-4 rounded-2xl bg-gray-100 text-gray-700 hover:bg-gray-200">
              <ScreenShare className="w-6 h-6" />
            </button>
          )}
          <button onClick={() => setShowChat((s) => !s)} className={`p-4 rounded-2xl ${showChat ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-700'} relative`}>
            <MessageSquare className="w-6 h-6" />
          </button>
          <button onClick={hangUp} className="p-4 rounded-2xl bg-red-600 text-white shadow-lg hover:bg-red-700">
            <PhoneOff className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showSummary && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4" onClick={onBack}>
            <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-md max-h-[85vh] overflow-y-auto shadow-2xl">
              <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-4 flex items-center justify-between">
                <div><h3 className="font-bold">Consultation terminée</h3><p className="text-xs opacity-90">Durée : {fmt(duration)}</p></div>
                <button onClick={onBack} className="p-1.5 hover:bg-white/20 rounded-full"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-5 space-y-4">
                {prescription.length > 0 && (
                  <section>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2"><Pill className="w-4 h-4 text-teal-600" /> Ordonnance</h4>
                    <ul className="space-y-1.5">
                      {prescription.map((p, i) => (
                        <li key={i} className="p-2 bg-teal-50 rounded-lg text-sm">
                          <div className="font-medium text-teal-900">{p.name}</div>
                          <div className="text-xs text-teal-800">{p.dose} · {p.duration}</div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {docNotes.length > 0 && (
                  <section>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2"><FileText className="w-4 h-4 text-teal-600" /> Notes</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {docNotes.map((n, i) => <li key={i} className="flex gap-2"><span className="text-teal-600">•</span>{n}</li>)}
                    </ul>
                  </section>
                )}
                {prescription.length === 0 && docNotes.length === 0 && (
                  <p className="text-sm text-gray-500">Le compte rendu et l'ordonnance seront transmis par votre praticien après la séance.</p>
                )}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {prescription.length > 0 && (
                    <button onClick={downloadOrdonnance} className="py-2.5 bg-teal-600 text-white rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" /> Ordonnance
                    </button>
                  )}
                  <button onClick={() => onNavigate?.('rdv')} className={`py-2.5 bg-white border-2 border-teal-600 text-teal-700 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 ${prescription.length === 0 ? 'col-span-2' : ''}`}>
                    <Calendar className="w-4 h-4" /> RDV de suivi
                  </button>
                </div>
                <button onClick={onBack} className="w-full py-2 bg-gray-100 text-gray-700 rounded-xl text-sm">Fermer</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
