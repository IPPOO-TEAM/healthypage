import { useState } from "react";
import {
  ArrowRight, Menu, X, Sparkles, Users, HeartHandshake, Leaf,
  GraduationCap, Baby, Star, Smartphone, BookOpen, FolderHeart,
  Headphones, Dumbbell, Plane, Siren, Gamepad2, Scale, Trees,
} from "lucide-react";
import logo from "../../imports/1.png";
import { LanguagePicker } from "./LanguagePicker";
import { HeaderBrand } from "./landingNav/parts";

/** Filets horizontaux du header : rouge du lettrage « Healthy » du logo. */
const RULE_COLOR = "#FC000C";
/** Hauteur du header (72 px, 80 px dès lg) — synchronisée avec `--zm-header-h` dans subapps.css. */
const HEADER_H = "h-[72px] lg:h-[80px]";

interface Props { onStart: () => void }

const NAV_LINKS = [
  { href: "/#modules", label: "Modules" },
  { href: "/#qui", label: "Pour qui" },
  { href: "/#seniors", label: "Séniors" },
  { href: "/#heritage", label: "Pharmacopée" },
  { href: "/zoun-min", label: "ZOUN-MIN" },
  { href: "/#offres-dediees", label: "Offres" },
  { href: "/kit-grossesse", label: "Kit Grossesse" },
  { href: "/scarification-tradition", label: "Tradition & Soin" },
  { href: "/carnet-sante", label: "Carnet de santé" },
  { href: "/podcast-sante", label: "Podcast Santé" },
  { href: "/podcast", label: "Écouter le podcast" },
  { href: "/fitness", label: "FitnessFlow" },
  { href: "/voyage-loisirs", label: "Voyage & Loisirs" },
  { href: "/urgences-publiques", label: "Urgences" },
  { href: "/jeux-bien-etre", label: "Jeux" },
  { href: "/assistance-juridique", label: "Assistance juridique" },
  { href: "/#avis", label: "Témoignages" },
  { href: "/#telecharger", label: "Télécharger" },
  { href: "/#faq", label: "FAQ" },
  { href: "/specialites", label: "Spécialités" },
  { href: "/a-propos", label: "À propos" },
];

const DRAWER_LINKS = [
  { href: "/#modules", label: "Modules", Icon: Sparkles },
  { href: "/#qui", label: "Pour qui", Icon: Users },
  { href: "/#seniors", label: "Programme Séniors", Icon: HeartHandshake },
  { href: "/#heritage", label: "Pharmacopée & traditions", Icon: Leaf },
  { href: "/zoun-min", label: "ZOUN-MIN — Forêts de vie & botanique", Icon: Trees },
  { href: "/zoun-min/plantes-medicinales", label: "Médecines douces africaines", Icon: Leaf },
  { href: "/#offres-dediees", label: "Offres dédiées", Icon: GraduationCap },
  { href: "/kit-grossesse", label: "Kit Préparation Grossesse", Icon: Baby },
  { href: "/scarification-tradition", label: "Tradition & Tattoo-thérapie", Icon: Leaf },
  { href: "/carnet-sante", label: "Carnet de santé numérique", Icon: FolderHeart },
  { href: "/podcast-sante", label: "Podcast Santé HEALTHY PAGE", Icon: Headphones },
  { href: "/podcast", label: "Écouter le podcast (app)", Icon: Headphones },
  { href: "/fitness", label: "FitnessFlow — coach fitness", Icon: Dumbbell },
  { href: "/voyage-loisirs", label: "Voyage & Loisirs", Icon: Plane },
  { href: "/urgences-publiques", label: "Urgences (Pompiers, Police, Ambulances)", Icon: Siren },
  { href: "/jeux-bien-etre", label: "Jeux & Bien-être", Icon: Gamepad2 },
  { href: "/assistance-juridique", label: "Assistance juridique", Icon: Scale },
  { href: "/#avis", label: "Témoignages", Icon: Star },
  { href: "/#telecharger", label: "Télécharger l'app", Icon: Smartphone },
  { href: "/#faq", label: "Questions fréquentes", Icon: BookOpen },
  { href: "/specialites", label: "Spécialités médicales", Icon: HeartHandshake },
  { href: "/a-propos", label: "À propos", Icon: Sparkles },
];

export function LandingNav({ onStart }: Props) {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-[#FCF6EC]">
        {/* Filets rouges haut et bas */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[3px] h-[3px] z-10" style={{ backgroundColor: RULE_COLOR }} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[3px] z-10" style={{ backgroundColor: RULE_COLOR }} />
        <div className={`max-w-[1280px] mx-auto px-3 sm:px-6 ${HEADER_H} flex items-center justify-between gap-2 sm:gap-6`}>
          <a href="/landing" className="shrink-0" aria-label="HEALTHY PAGE by APTDC-Z-UP.2/TDO · Accueil">
            <HeaderBrand />
          </a>
          <nav className="hp-nav-links hidden lg:flex flex-1 min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden items-center gap-6 text-sm text-slate-600 whitespace-nowrap">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-rose-600 transition">{l.label}</a>
            ))}
          </nav>
          <div className="shrink-0 flex items-center gap-2">
            <LanguagePicker compact />
            <button onClick={onStart} className="text-xs sm:text-sm px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-medium inline-flex items-center gap-1.5 shadow-sm">
              Commencer <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setNavOpen(true)}
              aria-label="Ouvrir le menu"
              className="hp-nav-burger lg:hidden p-2 rounded-full text-slate-700 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>
      <div aria-hidden className={HEADER_H} />

      {navOpen && (
        <div className="hp-nav-drawer fixed inset-0 z-50 lg:hidden">
          <div onClick={() => setNavOpen(false)} className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
          <aside className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <img src={logo} alt="Healthy Page" className="w-14 h-14 object-contain" />
              <button onClick={() => setNavOpen(false)} aria-label="Fermer" className="p-2 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-700" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3">
              {DRAWER_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setNavOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-700 hover:bg-rose-50 hover:text-rose-700 font-medium"
                >
                  <Icon className="w-5 h-5 text-rose-500" />
                  {label}
                </a>
              ))}
            </nav>
            <div className="p-4 border-t border-slate-100 space-y-2">
              <button
                onClick={() => { setNavOpen(false); onStart(); }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-semibold px-4 py-3 shadow-sm"
              >
                Commencer <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
