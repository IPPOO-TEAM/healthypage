import { ArrowRight, ShieldCheck, Lock, Database, Eye, UserCheck, Server, Mail, Phone, MapPin, Trash2, Share2, Cookie, Baby } from 'lucide-react';
import { HealthyPage } from '../components/Brand';
import { LandingNav } from '../components/LandingNav';
import { LandingFooter } from '../components/LandingFooter';
import { CONTACTS } from '../components/contacts';

interface Props { onBack?: () => void }

const SECTIONS = [
  {
    Icon: Database,
    title: '1. Données que nous collectons',
    body: [
      "Données de compte : nom, prénom, date de naissance, adresse e-mail, numéro de téléphone, profil (patient, professionnel, entreprise, diaspora).",
      "Données de santé : antécédents, allergies, traitements, examens, suivi des cycles, croissance de l'enfant. Ces données sensibles ne sont traitées qu'avec votre consentement explicite.",
      "Données d'usage : appareil, journaux de connexion, préférences de langue, données de navigation nécessaires au bon fonctionnement du service.",
    ],
  },
  {
    Icon: Eye,
    title: '2. Finalités du traitement',
    body: [
      "Fournir les services : téléconsultation, ordonnances, rappels, carnet de santé, mise en relation avec des professionnels.",
      "Assurer la sécurité, prévenir la fraude et respecter nos obligations légales.",
      "Améliorer la plateforme et personnaliser les conseils, sans jamais vendre vos données à des tiers.",
    ],
  },
  {
    Icon: Lock,
    title: '3. Sécurité & conservation',
    body: [
      "Vos données sont chiffrées (AES-256) au repos et en transit, et hébergées dans des centres de données conformes aux réglementations locales.",
      "Votre carnet de santé reste par défaut sur votre appareil. Les durées de conservation sont limitées à ce qui est nécessaire aux finalités décrites.",
    ],
  },
  {
    Icon: Share2,
    title: '4. Partage des données',
    body: [
      "Vos données de santé ne sont partagées qu'avec les professionnels que vous choisissez, et uniquement avec votre accord.",
      "Nous pouvons faire appel à des sous-traitants techniques encadrés par contrat, tenus aux mêmes exigences de confidentialité.",
    ],
  },
  {
    Icon: UserCheck,
    title: '5. Vos droits',
    body: [
      "Accès, rectification, effacement, portabilité, opposition et retrait du consentement à tout moment.",
      "Vous pouvez exporter ou supprimer l'intégralité de vos données depuis les paramètres, ou en nous écrivant.",
    ],
  },
  {
    Icon: Cookie,
    title: '6. Cookies & traceurs',
    body: [
      "Nous utilisons des traceurs strictement nécessaires au fonctionnement et, avec votre consentement, des mesures d'audience anonymisées.",
    ],
  },
  {
    Icon: Baby,
    title: '7. Mineurs',
    body: [
      "Les services destinés aux jeunes filles dès 12 ans sont accessibles avec consentement parental, dans un cadre confidentiel et protecteur.",
    ],
  },
];

export default function PrivacyScreen({ onBack }: Props) {
  return (
    <div className="min-h-full bg-gradient-to-b from-emerald-50 via-white to-teal-50/40 overflow-x-hidden">
      <LandingNav onStart={() => { window.location.href = '/'; }} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-emerald-100">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-[28rem] h-[28rem] rounded-full bg-teal-200/30 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 py-12 sm:py-20 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" /> Politique de confidentialité
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-teal-900 leading-[1.1]">
            Vos données de santé vous appartiennent.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Chez <HealthyPage />, la confidentialité n'est pas une option. Voici comment nous collectons, protégeons et utilisons vos informations — en toute transparence.
          </p>
          <p className="mt-3 text-xs text-slate-400">Dernière mise à jour : septembre 2026</p>
        </div>
      </section>

      {/* Sections */}
      <section className="max-w-4xl mx-auto px-4 py-12 sm:py-16 space-y-5">
        {SECTIONS.map(({ Icon, title, body }) => (
          <div key={title} className="rounded-2xl sm:rounded-3xl bg-white ring-1 ring-emerald-100 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white flex items-center justify-center shadow-md flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-teal-800 text-lg sm:text-xl">{title}</h2>
            </div>
            <ul className="space-y-2 pl-1">
              {body.map((p, i) => (
                <li key={i} className="text-sm sm:text-base text-slate-600 leading-relaxed">{p}</li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact / éditeur */}
        <div className="rounded-2xl sm:rounded-3xl bg-teal-900 text-white p-6 sm:p-8 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0"><Server className="w-5 h-5" /></div>
            <h2 className="font-bold text-lg sm:text-xl">Responsable du traitement</h2>
          </div>
          <p className="text-sm sm:text-base text-white/85 leading-relaxed">
            <HealthyPage /> est éditée par <strong>IPPOO</strong> (APTDC · Z-UP.2 — Tchaou Design Office). Pour toute question relative à vos données ou pour exercer vos droits :
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0" /> <a href={`mailto:${CONTACTS.enterpriseEmail}`} className="hover:underline break-all">{CONTACTS.enterpriseEmail}</a></li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> <a href={`tel:${CONTACTS.supportPhoneIntl}`} className="hover:underline">{CONTACTS.supportPhone}</a></li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4 shrink-0" /> {CONTACTS.location}</li>
          </ul>
          <div className="mt-5 inline-flex items-center gap-2 text-xs text-white/70"><Trash2 className="w-3.5 h-3.5" /> Vous pouvez demander la suppression de vos données à tout moment.</div>
        </div>

        {onBack && (
          <div className="pt-2 text-center">
            <button onClick={onBack} className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 shadow-lg shadow-emerald-500/30 transition">
              Retour à l'accueil <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      <LandingFooter accent="emerald" />
    </div>
  );
}
