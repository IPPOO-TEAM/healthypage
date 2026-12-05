import logo from '../../../imports/1.png';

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
