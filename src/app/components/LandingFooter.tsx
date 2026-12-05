import { ArrowRight, Heart, Phone, Mail, Globe, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { HealthyPage } from './Brand';
import { CONTACTS, SOCIALS } from './contacts';
import logo from '../../imports/1.png';

// Icônes de marque absentes de lucide-react.
function WhatsAppIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35zM12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2z" />
    </svg>
  );
}
function TikTokIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.1v12.4a2.52 2.52 0 1 1-2.52-2.52c.26 0 .5.04.74.11V9.8a5.62 5.62 0 1 0 4.88 5.57V9.01a7.3 7.3 0 0 0 4.06 1.23V7.14a4.28 4.28 0 0 1-3-1.32z" />
    </svg>
  );
}
function XIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.9 2h3.3l-7.2 8.24L23.5 22h-6.6l-5.17-6.77L5.8 22H2.5l7.7-8.8L2 2h6.77l4.67 6.18L18.9 2zm-1.16 18h1.83L7.34 3.9H5.38l12.36 16.1z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { key: 'whatsapp', label: 'WhatsApp', href: SOCIALS.whatsapp, Icon: WhatsAppIcon, hover: 'hover:bg-green-500' },
  { key: 'facebook', label: 'Facebook', href: SOCIALS.facebook, Icon: Facebook, hover: 'hover:bg-blue-600' },
  { key: 'tiktok', label: 'TikTok', href: SOCIALS.tiktok, Icon: TikTokIcon, hover: 'hover:bg-slate-950' },
  { key: 'instagram', label: 'Instagram', href: SOCIALS.instagram, Icon: Instagram, hover: 'hover:bg-pink-600' },
  { key: 'linkedin', label: 'LinkedIn', href: SOCIALS.linkedin, Icon: Linkedin, hover: 'hover:bg-sky-700' },
  { key: 'x', label: 'X', href: SOCIALS.x, Icon: XIcon, hover: 'hover:bg-slate-950' },
].filter((s) => s.href);

export type FooterAccent = 'rose' | 'emerald' | 'amber' | 'cyan' | 'violet' | 'slate';

interface Props {
  accent?: FooterAccent;
  onStart?: () => void;
}

const ACCENTS: Record<FooterAccent, { btn: string; icon: string }> = {
  rose: { btn: 'bg-rose-600 hover:bg-rose-700', icon: 'text-rose-400 fill-rose-400' },
  emerald: { btn: 'bg-emerald-600 hover:bg-emerald-700', icon: 'text-emerald-400 fill-emerald-400' },
  amber: { btn: 'bg-amber-600 hover:bg-amber-700', icon: 'text-amber-400 fill-amber-400' },
  cyan: { btn: 'bg-cyan-600 hover:bg-cyan-700', icon: 'text-cyan-400 fill-cyan-400' },
  violet: { btn: 'bg-violet-600 hover:bg-violet-700', icon: 'text-violet-400 fill-violet-400' },
  slate: { btn: 'bg-slate-700 hover:bg-slate-800', icon: 'text-slate-300 fill-slate-300' },
};

export function LandingFooter({ accent = 'rose', onStart }: Props) {
  const a = ACCENTS[accent];
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <img src={logo} alt="Healthy Page" className="w-10 h-10 object-contain" />
            <HealthyPage className="text-lg" />
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            La santé numérique pensée par et pour l'Afrique francophone et sa diaspora.
          </p>
          <div className="mt-5 flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase tracking-wider text-slate-300">Cotonou</span>
            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase tracking-wider text-slate-300">Abidjan</span>
            <span className="px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase tracking-wider text-slate-300">Dakar</span>
          </div>
        </div>
        <div>
          <div className="text-white font-semibold mb-3 text-sm">Produit</div>
          <ul className="space-y-2 text-sm">
            <li><a href="/landing#modules" className="hover:text-white">Modules</a></li>
            <li><a href="/landing#qui" className="hover:text-white">Pour qui</a></li>
            <li><a href="/landing#tarifs" className="hover:text-white">Tarifs</a></li>
            <li><a href="/landing#avis" className="hover:text-white">Témoignages</a></li>
            <li><a href="/landing#faq" className="hover:text-white">FAQ</a></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-3 text-sm">Entreprise</div>
          <ul className="space-y-2 text-sm">
            <li><a href="/a-propos" className="hover:text-white">À propos</a></li>
            <li><a href="/specialites" className="hover:text-white">Spécialités</a></li>
            <li><a href="/kit-grossesse" className="hover:text-white">Kit Grossesse</a></li>
            <li><a href="/scarification-tradition" className="hover:text-white">Tradition & Soin</a></li>
            <li><a href="/carnet-sante" className="hover:text-white">Carnet de santé</a></li>
            <li><a href="/confidentialite" className="hover:text-white">Politique de confidentialité</a></li>
            <li><a href="/utilisation" className="hover:text-white">Politique d'utilisation</a></li>
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-3 text-sm">Contact</div>
          <ul className="space-y-2 text-sm">
            <li><a href={`tel:${CONTACTS.supportPhoneIntl}`} className="flex items-center gap-2 hover:text-white"><Phone className="w-3.5 h-3.5 shrink-0" /> {CONTACTS.supportPhone}</a></li>
            <li><a href={`mailto:${CONTACTS.enterpriseEmail}`} className="flex items-center gap-2 hover:text-white break-all"><Mail className="w-3.5 h-3.5 shrink-0" /> {CONTACTS.enterpriseEmail}</a></li>
            <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 shrink-0" /> {CONTACTS.location}</li>
            <li className="flex items-center gap-2"><Globe className="w-3.5 h-3.5 shrink-0" /> healthypage.africa</li>
          </ul>

          {/* Réseaux sociaux */}
          <div className="mt-5">
            <div className="text-white font-semibold mb-2.5 text-sm">Suivez-nous</div>
            <div className="flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map(({ key, label, href, Icon, hover }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`w-9 h-9 rounded-full bg-white/10 text-slate-200 flex items-center justify-center transition ${hover} hover:text-white`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {onStart && (
            <button
              onClick={onStart}
              className={`mt-4 px-4 py-2 ${a.btn} text-white rounded-full text-xs font-medium inline-flex items-center gap-1.5`}
            >
              Commencer <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div>
            © 2026 <HealthyPage />. Édité par IPPOO · APTDC-Z-UP.2. Tous droits réservés. Made with{' '}
            <Heart className={`inline w-3 h-3 ${a.icon}`} /> à Parakou, Cotonou & Dakar.
          </div>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ key, label, href }) => (
              <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
