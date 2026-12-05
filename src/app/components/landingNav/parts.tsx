import logo from '../../../imports/1.png';
import { luminance } from './nav';

/** Logo recadré : le PNG est carré (500×500) et le lettrage n'occupe que x 47→453, y 136→360. */
function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`relative block overflow-hidden shrink-0 ${className}`}>
      <img
        src={logo}
        alt="Healthy Page"
        draggable={false}
        className="absolute max-w-none select-none"
        style={{ width: '123.15%', left: '-11.58%', top: '-60.71%' }}
      />
    </span>
  );
}

/** Logo du header et sa signature APTDC. */
export function HeaderBrand() {
  return (
    <span className="flex flex-col items-start gap-[3px]">
      <BrandLogo className="w-[69px] h-[38px] sm:w-[76px] sm:h-[42px] lg:w-[83px] lg:h-[46px]" />
      <span className="hp-mono text-[8px] min-[380px]:text-[9px] sm:text-[10px] lg:text-[11px] leading-none tracking-[0.06em] sm:tracking-[0.08em] text-[#6E685F] whitespace-nowrap">
        by APTDC-Z-UP.2/TDO
      </span>
    </span>
  );
}

type Side = 'right' | 'left' | 'top' | 'bottom' | 'full';
type Strength = 'soft' | 'medium' | 'strong';

const MASKS: Record<Side, string> = {
  right: 'linear-gradient(to left, #000 0%, rgba(0,0,0,0.85) 35%, transparent 92%)',
  left: 'linear-gradient(to right, #000 0%, rgba(0,0,0,0.85) 35%, transparent 92%)',
  top: 'linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.8) 40%, transparent 95%)',
  bottom: 'linear-gradient(to top, #000 0%, rgba(0,0,0,0.8) 40%, transparent 95%)',
  full: 'radial-gradient(ellipse at center, #000 0%, rgba(0,0,0,0.75) 55%, rgba(0,0,0,0.35) 100%)',
};

const OPACITY: Record<'dark' | 'vivid' | 'tint', Record<Strength, number>> = {
  dark: { soft: 0.18, medium: 0.28, strong: 0.38 },
  vivid: { soft: 0.16, medium: 0.24, strong: 0.32 },
  tint: { soft: 0.1, medium: 0.15, strong: 0.2 },
};

/** Image en transparence sur un aplat. Le parent doit être `relative isolate overflow-hidden` et son contenu `relative`. */
export function Backdrop({
  src,
  on,
  side = 'right',
  strength = 'medium',
}: {
  src: string;
  on: string;
  side?: Side;
  strength?: Strength;
}) {
  const L = luminance(on);
  const family = L <= 0.18 ? 'dark' : L < 0.75 ? 'vivid' : 'tint';
  const mask = MASKS[side];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
        style={{
          opacity: OPACITY[family][strength],
          mixBlendMode: family === 'dark' ? 'luminosity' : 'multiply',
          filter: 'grayscale(1) contrast(1.1)',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
    </div>
  );
}
