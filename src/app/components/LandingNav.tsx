import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { ArrowRight, ArrowUpRight, Menu, Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { LanguagePicker } from "./LanguagePicker";
import { NAV_GROUPS, UTILITY_LINKS, RULE_COLOR, isLightColor, onLight, type NavGroup } from "./landingNav/nav";
import { Backdrop, HeaderBrand } from "./landingNav/parts";

interface Props { onStart: () => void }

const EASE = [0.22, 1, 0.36, 1] as const;
const DISPLAY = { fontWeight: 300, letterSpacing: "-0.02em" } as const;
/** Hauteur du header (72 px, 80 px dès lg) — synchronisée avec `--zm-header-h` dans subapps.css. */
const HEADER_H = "h-[72px] lg:h-[80px]";

export function LandingNav({ onStart }: Props) {
  const [navOpen, setNavOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setNavOpen(false);
    setOpenMenu(null);
    setExpanded(null);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [navOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpenMenu(null); setNavOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (g: NavGroup) =>
    g.children.some((c) => !c.href.includes("#") && (pathname === c.href || pathname.startsWith(c.href + "/")));

  const activeMega = NAV_GROUPS.find((g) => g.label === openMenu);
  const activeIndex = activeMega ? NAV_GROUPS.indexOf(activeMega) + 1 : 0;
  const megaLight = activeMega ? isLightColor(activeMega.accent) : false;
  const closeAll = () => { setOpenMenu(null); setNavOpen(false); };

  return (
    <>
      {/* ── Header principal ── */}
      <header className="hp-header fixed inset-x-0 top-0 z-40 bg-[#FCF6EC]" onMouseLeave={() => setOpenMenu(null)}>
        {/* Filets rouges haut et bas */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[3px] h-[3px] z-10" style={{ backgroundColor: RULE_COLOR }} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[3px] z-10" style={{ backgroundColor: RULE_COLOR }} />
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6">
          <div className={`${HEADER_H} flex items-center justify-between gap-2 sm:gap-6`}>
            <a href="/landing" className="shrink-0" aria-label="HEALTHY PAGE by APTDC-Z-UP.2/TDO · Accueil">
              <HeaderBrand />
            </a>

            {/* Navigation desktop */}
            <nav className="hidden xl:flex items-center h-full" aria-label="Navigation principale">
              {NAV_GROUPS.map((g) => {
                const active = isActive(g);
                const open = openMenu === g.label;
                return (
                  <div key={g.label} className="h-full flex items-center" onMouseEnter={() => setOpenMenu(g.label)}>
                    <a
                      href={g.href}
                      onFocus={() => setOpenMenu(g.label)}
                      onClick={closeAll}
                      aria-expanded={open}
                      className={`relative h-full flex items-center px-3 2xl:px-4 text-[12px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-300 ${
                        active || open ? "text-[#0B0F14]" : "text-[#2B3440] hover:text-[#0B0F14]"
                      }`}
                      style={{ fontWeight: 500 }}
                    >
                      {g.label}
                      <span
                        className={`absolute left-3 right-3 2xl:left-4 2xl:right-4 bottom-[14px] h-[3px] origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          active || open ? "scale-x-100" : "scale-x-0"
                        }`}
                        style={{ backgroundColor: g.accent }}
                      />
                    </a>
                  </div>
                );
              })}
            </nav>

            {/* Actions (boutons d'origine) */}
            <div className="flex items-center gap-2">
              <LanguagePicker compact />
              <button onClick={onStart} className="text-xs sm:text-sm px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-medium inline-flex items-center gap-1.5 shadow-sm">
                Commencer <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setNavOpen(true)}
                aria-label="Ouvrir le menu"
                className="hp-nav-burger xl:hidden p-2 rounded-full text-slate-700 hover:bg-slate-100"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Méga-menu pleine largeur ── */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              key={activeMega.label}
              className="hidden xl:block absolute left-0 right-0 top-full max-h-[calc(100dvh-80px)] overflow-y-auto bg-[#FCF6EC] border-t border-[#E4DFD7] shadow-[0_40px_60px_-40px_rgba(11,15,20,0.35)]"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <div className="max-w-[1280px] mx-auto px-6 py-12 grid grid-cols-12 gap-10">
                <div
                  className={`relative isolate overflow-hidden col-span-3 flex flex-col p-8 ${megaLight ? "text-[#0B0F14]" : "text-white"}`}
                  style={{ backgroundColor: activeMega.accent }}
                >
                  <Backdrop src={activeMega.feature.image} on={activeMega.accent} side="bottom" strength="strong" />
                  <p className="relative hp-eyebrow mb-6">
                    {String(activeIndex).padStart(2, "0")} — {activeMega.label}
                  </p>
                  <p className="relative text-[26px] leading-[1.2] mb-8" style={DISPLAY}>
                    {activeMega.intro}
                  </p>
                  <a href={activeMega.href} onClick={closeAll} className="relative hp-link self-start mt-auto">
                    Tout découvrir
                    <ArrowRight />
                  </a>
                </div>

                <ul className="col-span-5 border-t border-[#E4DFD7]">
                  {activeMega.children.map((child, i) => (
                    <motion.li
                      key={child.href + child.label}
                      className="border-b border-[#E4DFD7]"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.05 + i * 0.05, ease: EASE }}
                    >
                      <a href={child.href} onClick={closeAll} className="group flex items-start gap-6 py-5">
                        <span className="hp-eyebrow pt-[7px] w-6" style={{ color: onLight(activeMega.accent) }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[20px] text-[#0B0F14] transition-transform duration-500 group-hover:translate-x-1" style={{ fontWeight: 300, letterSpacing: "-0.015em" }}>
                            {child.label}
                          </span>
                          <span className="block text-[13px] text-[#6E685F] mt-1">{child.desc}</span>
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 mt-2 shrink-0 text-[#0B0F14] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                          strokeWidth={1.5}
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <a href={activeMega.href} onClick={closeAll} className="col-span-4 self-start group relative block overflow-hidden aspect-[4/3] bg-[#ECE1CE]">
                  <img src={activeMega.feature.image} alt="" className="hp-img-zoom absolute inset-0 w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/80 via-[#0B0F14]/15 to-transparent" />
                  <span className="absolute left-0 right-0 bottom-0 p-6">
                    <span
                      className="inline-block mb-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em]"
                      style={{ backgroundColor: activeMega.accent, color: megaLight ? "#0B0F14" : "#FFFFFF", fontWeight: 500 }}
                    >
                      À la une
                    </span>
                    <span className="block text-white text-[19px] leading-snug" style={{ fontWeight: 300 }}>
                      {activeMega.feature.title}
                    </span>
                    {activeMega.feature.credit && (
                      <span className="block mt-2 text-[10px] text-white/90">{activeMega.feature.credit}</span>
                    )}
                  </span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div aria-hidden className={HEADER_H} />

      {/* Voile sous le méga-menu */}
      <AnimatePresence>
        {activeMega && (
          <motion.div
            className="hidden xl:block fixed inset-0 z-30 bg-[#0B0F14]/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpenMenu(null)}
          />
        )}
      </AnimatePresence>

      {/* ── Menu mobile plein écran ── */}
      <AnimatePresence>
        {navOpen && (
          <motion.div
            className="hp-header fixed inset-0 z-50 bg-[#FCF6EC] xl:hidden flex flex-col"
            initial={{ opacity: 0, x: "6%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "6%" }}
            transition={{ duration: 0.4, ease: EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className={`relative flex items-center justify-between ${HEADER_H} px-3 sm:px-6 border-b border-[#E4DFD7] shrink-0`}>
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[3px] h-[3px]" style={{ backgroundColor: RULE_COLOR }} />
              <HeaderBrand />
              <button onClick={() => setNavOpen(false)} aria-label="Fermer" className="p-2 rounded-full hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-700" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 sm:px-6 py-4" aria-label="Navigation mobile">
              <a
                href="/landing"
                onClick={() => setNavOpen(false)}
                className="flex items-center justify-between py-4 border-b border-[#E4DFD7] text-[24px] text-[#0B0F14]"
                style={DISPLAY}
              >
                Accueil
              </a>
              {NAV_GROUPS.map((g, idx) => {
                const isOpen = expanded === g.label;
                return (
                  <motion.div
                    key={g.label}
                    className="border-b border-[#E4DFD7]"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 + idx * 0.04, ease: EASE }}
                  >
                    <div className="flex items-center">
                      <a
                        href={g.href}
                        onClick={() => setNavOpen(false)}
                        className="flex-1 min-w-0 py-4 text-[24px] text-[#0B0F14] flex items-center gap-4"
                        style={DISPLAY}
                      >
                        <span className={`w-2.5 h-2.5 shrink-0 ${isActive(g) ? "" : "opacity-60"}`} style={{ backgroundColor: g.accent }} />
                        {g.label}
                      </a>
                      <button
                        onClick={() => setExpanded(isOpen ? null : g.label)}
                        className="w-11 h-11 shrink-0 flex items-center justify-center text-[#0B0F14]"
                        aria-label={isOpen ? `Replier ${g.label}` : `Déplier ${g.label}`}
                        aria-expanded={isOpen}
                      >
                        {isOpen ? <Minus className="w-4 h-4" strokeWidth={1.5} /> : <Plus className="w-4 h-4" strokeWidth={1.5} />}
                      </button>
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          className="overflow-hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                        >
                          {g.children.map((child) => (
                            <li key={child.href + child.label}>
                              <a href={child.href} onClick={() => setNavOpen(false)} className="flex items-start justify-between gap-4 py-3 pl-1 pr-2">
                                <span className="min-w-0">
                                  <span className="block text-[15px] text-[#0B0F14]" style={{ fontWeight: 500 }}>{child.label}</span>
                                  <span className="block text-[12px] text-[#6E685F] mt-0.5">{child.desc}</span>
                                </span>
                                <ArrowUpRight className="w-4 h-4 mt-1 shrink-0 text-[#6E685F]" strokeWidth={1.5} />
                              </a>
                            </li>
                          ))}
                          <li className="h-3" />
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}

              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-6 text-[11px] uppercase tracking-[0.16em] text-[#6E685F]" style={{ fontWeight: 500 }}>
                {UTILITY_LINKS.map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setNavOpen(false)} className="hover:text-[#0B0F14]">
                    {l.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="shrink-0 px-4 sm:px-6 py-5 border-t border-[#E4DFD7]">
              <button
                onClick={() => { setNavOpen(false); onStart(); }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-semibold px-4 py-3 shadow-sm"
              >
                Commencer <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
