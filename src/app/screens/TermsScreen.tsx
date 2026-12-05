import { ArrowRight, FileText, ScrollText, UserCheck, AlertTriangle, Stethoscope, CreditCard, Ban, Scale, RefreshCw, Mail, Phone, MapPin } from 'lucide-react';
import { HealthyPage } from '../components/Brand';
import { LandingNav } from '../components/LandingNav';
import { LandingFooter } from '../components/LandingFooter';
import { CONTACTS } from '../components/contacts';

interface Props { onBack?: () => void }

const SECTIONS = [
  {
    Icon: ScrollText,
    title: '1. Objet',
    body: [
      "Les présentes conditions régissent l'accès et l'utilisation de la plateforme <HealthyPage />, éditée par IPPOO (APTDC · Z-UP.2 — Tchaou Design Office). En créant un compte, vous acceptez ces conditions.",
    ],
  },
  {
    Icon: UserCheck,
    title: '2. Compte & éligibilité',
    body: [
      "Vous vous engagez à fournir des informations exactes et à protéger vos identifiants. Vous êtes responsable de l'activité réalisée depuis votre compte.",
      "Les mineurs accèdent aux services dédiés avec le consentement d'un parent ou tuteur.",
    ],
  },
  {
    Icon: Stethoscope,
    title: '3. Nature du service',
    body: [
      "<HealthyPage /> facilite l'accès aux soins (téléconsultation, ordonnances, suivi, mise en relation). La plateforme ne se substitue pas à un diagnostic médical en présentiel lorsqu'il est nécessaire.",
      "En cas d'urgence vitale, composez immédiatement les numéros d'urgence locaux ou utilisez le bouton SOS.",
    ],
  },
  {
    Icon: CreditCard,
    title: '4. Abonnements & paiements',
    body: [
      "Certains services sont payants (Mobile Money, carte bancaire, virement diaspora). Les prix et modalités sont indiqués avant tout paiement.",
      "Les abonnements sont résiliables selon les conditions affichées dans votre espace.",
    ],
  },
  {
    Icon: Ban,
    title: '5. Usages interdits',
    body: [
      "Il est interdit d'utiliser la plateforme à des fins frauduleuses, de publier des contenus illicites, d'usurper une identité ou de compromettre la sécurité du service.",
    ],
  },
  {
    Icon: AlertTriangle,
    title: '6. Responsabilité',
    body: [
      "Nous mettons tout en œuvre pour assurer un service fiable et sécurisé, sans garantir une disponibilité ininterrompue. Notre responsabilité est limitée dans les conditions prévues par la loi applicable.",
    ],
  },
  {
    Icon: RefreshCw,
    title: '7. Évolution des conditions',
    body: [
      "Ces conditions peuvent évoluer. Toute modification substantielle vous sera notifiée. La poursuite de l'utilisation vaut acceptation des conditions mises à jour.",
    ],
  },
  {
    Icon: Scale,
    title: '8. Droit applicable',
    body: [
      "Les présentes conditions sont régies par le droit applicable au lieu d'établissement de l'éditeur. Tout litige sera recherché à l'amiable en priorité.",
    ],
  },
];

// Remplace les balises <HealthyPage /> intégrées au texte par le composant de marque.
function renderBody(text: string, key: number) {
  const parts = text.split('<HealthyPage />');
  return (
    <li key={key} className="text-sm sm:text-base text-slate-600 leading-relaxed">
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <HealthyPage />}
        </span>
      ))}
    </li>
  );
}

export default function TermsScreen({ onBack }: Props) {
  return (
    <div className="min-h-full bg-gradient-to-b from-sky-50 via-white to-blue-50/40 overflow-x-hidden">
      <LandingNav onStart={() => { window.location.href = '/'; }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-sky-100">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-[28rem] h-[28rem] rounded-full bg-blue-200/30 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 py-12 sm:py-20 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 text-sky-800 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" /> Politique d'utilisation
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-teal-900 leading-[1.1]">
            Des règles claires pour un service de confiance.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Ces conditions encadrent votre utilisation de <HealthyPage /> afin de garantir un espace sûr, respectueux et fiable pour tous.
          </p>
          <p className="mt-3 text-xs text-slate-400">Dernière mise à jour : septembre 2026</p>
        </div>
      </section>

      {/* Sections */}
      <section className="max-w-4xl mx-auto px-4 py-12 sm:py-16 space-y-5">
        {SECTIONS.map(({ Icon, title, body }) => (
          <div key={title} className="rounded-2xl sm:rounded-3xl bg-white ring-1 ring-sky-100 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-teal-800 text-lg sm:text-xl">{title}</h2>
            </div>
            <ul className="space-y-2 pl-1">
              {body.map((p, i) => renderBody(p, i))}
            </ul>
          </div>
        ))}

        {/* Contact / éditeur */}
        <div className="rounded-2xl sm:rounded-3xl bg-teal-900 text-white p-6 sm:p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0"><FileText className="w-5 h-5" /></div>
            <h2 className="font-bold text-lg sm:text-xl">Éditeur & contact</h2>
          </div>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            <HealthyPage /> — éditée par <strong>IPPOO</strong> (APTDC · Z-UP.2 — Tchaou Design Office).
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0" /> <a href={`mailto:${CONTACTS.enterpriseEmail}`} className="hover:underline break-all">{CONTACTS.enterpriseEmail}</a></li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> <a href={`tel:${CONTACTS.supportPhoneIntl}`} className="hover:underline">{CONTACTS.supportPhone}</a></li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 shrink-0" /> {CONTACTS.location}</li>
          </ul>
        </div>

        {onBack && (
          <div className="pt-2 text-center">
            <button onClick={onBack} className="inline-flex items-center gap-2 rounded-full bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-3 shadow-lg shadow-sky-500/30 transition">
              Retour à l'accueil <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      <LandingFooter accent="cyan" />
    </div>
  );
}
