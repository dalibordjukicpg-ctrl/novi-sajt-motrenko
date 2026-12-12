/**
 * Novogodišnji snježni nanos preko donje ivice glavnog banera:
 * pokriva oštru (zaobljenu) ivicu, pa banner "stoji u snijegu" i meko prelazi u pozadinu.
 *
 * • Ne zauzima mjesto u rasporedu (visina 0); leži iznad banera, ispod headera.
 * • Dno nanosa se postepeno gubi, pa nema nove oštre linije.
 * • Telefon dobija uži isječak grebena (blaži talasi na uskom ekranu).
 * • Dekorativno: aria-hidden, pointer-events: none.
 */

const H = 120;
/** Zadnji, niži greben (blago hladan ton) — daje dubinu. */
const BACK =
  "M0 44 C 90 30, 170 36, 260 48 C 380 64, 480 40, 600 44 C 730 48, 820 30, 950 38 C 1080 46, 1170 60, 1290 46 C 1360 38, 1410 30, 1440 34";
/** Prednji greben — glavni nanos. */
const FRONT =
  "M0 58 C 70 46, 150 50, 240 62 C 350 76, 460 56, 580 60 C 700 64, 790 48, 910 54 C 1030 60, 1130 72, 1250 60 C 1330 52, 1390 46, 1440 50";

function Drift({ id, viewWidth, className }: { id: string; viewWidth: number; className: string }) {
  const W = 1440;
  return (
    <svg viewBox={`0 0 ${viewWidth} ${H}`} preserveAspectRatio="none" className={className}>
      <defs>
        <linearGradient id={`hhs-back-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#f8fafc" />
          <stop offset="0.55" stopColor="#f4efe8" stopOpacity="0.6" />
          <stop offset="0.72" stopColor="#f4efe8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`hhs-front-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.46" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#fbf6ef" stopOpacity="0.75" />
          <stop offset="0.78" stopColor="#f7efe4" stopOpacity="0" />
        </linearGradient>
        <filter id={`hhs-soft-${id}`} x="0" y="-50%" width="100%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <path d={`${BACK} L${W} ${H} L0 ${H} Z`} fill={`url(#hhs-back-${id})`} />
      <path d={BACK} fill="none" stroke="#ffffff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d={`${FRONT} L${W} ${H} L0 ${H} Z`} fill={`url(#hhs-front-${id})`} />
      {/* meka sjenka ispod grebena */}
      <path
        d={FRONT}
        transform="translate(0 8)"
        fill="none"
        stroke="#c5d3de"
        strokeWidth="9"
        opacity="0.35"
        filter={`url(#hhs-soft-${id})`}
      />
      <path
        d={FRONT}
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function HolidayHeroSnow() {
  return (
    <div aria-hidden className="pointer-events-none relative z-[2] h-0 select-none">
      {/* Telefon: samo prvih ~520 jedinica grebena → blaži talasi */}
      <Drift id="m" viewWidth={520} className="absolute inset-x-0 -top-[26px] h-[64px] w-full md:hidden" />
      <Drift
        id="d"
        viewWidth={1440}
        className="absolute inset-x-0 hidden w-full md:-top-[52px] md:block md:h-[124px]"
      />
    </div>
  );
}
