/**
 * Novogodišnja pozadina: beba sa kapicom, fiksirana dolje lijevo iza sadržaja
 * (embrion iz GlobalBackdrop je gore desno, pa se ne preklapaju).
 *
 * KONTROLA: opacity i širina ispod.
 */
export function HolidayBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-0 left-0 select-none opacity-30 md:opacity-45"
      style={{
        zIndex: -1,
        width: "min(46vw, 24rem)",
        transform: "translate(-6%, 4%) rotate(-6deg)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/holiday/beba-kapica.svg"
        alt=""
        width={400}
        height={440}
        style={{ width: "100%", height: "auto" }}
        decoding="async"
      />
    </div>
  );
}
