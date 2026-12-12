import type { ReactNode } from "react";

/**
 * Novogodišnja scena oko glavnog banera (po uzoru na Computer Doctor):
 * banner u okviru na sredini, lijevo kugle s logom, dolje lijevo pokloni,
 * desno jelke i beba koja spava na snijegu, a ispod snježni nanos.
 *
 * • Grafika je isječena iz jedne generisane slike (bijela pozadina), pa se
 *   crta sa mix-blend-mode: multiply — bijelo nestaje na krem pozadini scene.
 * • Samo od 1280px naviše (treba prostor sa strane); ispod toga banner je isti
 *   kao bez scene. Raspored i veličine su u globals.css (.hrc-xmas-*).
 * • Sve je dekorativno: aria-hidden, pointer-events: none, bez JavaScripta.
 */

const SNOW_H = 170;
const BACK_CREST =
  "M0 60 C 60 40, 140 46, 220 62 C 330 84, 450 70, 560 78 C 680 86, 780 74, 900 80 C 1020 86, 1140 70, 1240 64 C 1320 58, 1390 44, 1440 52";
const FRONT_CREST =
  "M0 92 C 70 74, 160 80, 260 98 C 380 118, 500 104, 620 110 C 720 116, 800 100, 900 106 C 1010 114, 1120 102, 1220 94 C 1310 88, 1380 76, 1440 84";

function SnowBack() {
  return (
    <svg
      viewBox={`0 0 1440 ${SNOW_H}`}
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 w-full"
      style={{ height: SNOW_H }}
    >
      <defs>
        <linearGradient id="hrc-snow-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#eef1f4" />
          <stop offset="1" stopColor="#f6f4f1" />
        </linearGradient>
      </defs>
      <path d={`${BACK_CREST} L1440 ${SNOW_H} L0 ${SNOW_H} Z`} fill="url(#hrc-snow-back)" />
      <path d={BACK_CREST} fill="none" stroke="#ffffff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function SnowFront() {
  return (
    <svg
      viewBox={`0 0 1440 ${SNOW_H}`}
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 w-full"
      style={{ height: SNOW_H }}
    >
      <defs>
        <linearGradient id="hrc-snow-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.5" stopColor="#ffffff" />
          <stop offset="0.75" stopColor="#f7f8fa" />
          <stop offset="1" stopColor="#faf7f2" />
        </linearGradient>
        <filter id="hrc-snow-soft" x="0" y="-50%" width="100%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <path d={`${FRONT_CREST} L1440 ${SNOW_H} L0 ${SNOW_H} Z`} fill="url(#hrc-snow-front)" />
      <path
        d={FRONT_CREST}
        transform="translate(0 9)"
        fill="none"
        stroke="#cdd8e2"
        strokeWidth="10"
        opacity="0.4"
        filter="url(#hrc-snow-soft)"
      />
      <path
        d={FRONT_CREST}
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function HolidayHeroStage({ holiday, children }: { holiday: boolean; children: ReactNode }) {
  if (!holiday) return <>{children}</>;
  return (
    <div className="hrc-xmas relative">
      <div aria-hidden className="hrc-xmas-decor pointer-events-none absolute inset-0 select-none">
        <SnowBack />
        {/* eslint-disable @next/next/no-img-element */}
        <img src="/holiday/kugle.webp" alt="" width={870} height={892} decoding="async" className="hrc-xmas-art hrc-xmas-kugle" />
        <img src="/holiday/jelke.webp" alt="" width={440} height={345} decoding="async" className="hrc-xmas-art hrc-xmas-jelke" />
        <SnowFront />
        <img src="/holiday/pokloni.webp" alt="" width={980} height={580} decoding="async" className="hrc-xmas-art hrc-xmas-pokloni" />
        <img src="/holiday/beba.webp" alt="" width={1117} height={541} decoding="async" className="hrc-xmas-art hrc-xmas-beba" />
        {/* eslint-enable @next/next/no-img-element */}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
