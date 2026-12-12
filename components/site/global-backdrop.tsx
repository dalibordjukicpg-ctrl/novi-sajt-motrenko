/**
 * GlobalBackdrop — pozadina cijelog sajta
 * ───────────────────────────────────────
 * Rendruje se jednom u root layout-u, fiksirana iza svakog sadržaja.
 * Jedna simetrična krem slika (talasi i bokeh sa obje strane, mirna sredina);
 * ne pomjera se pri skrolovanju, pa se ništa ne "lomi" niti presijava.
 *
 * Slike: public/site-pozadina-1280.jpg i public/site-pozadina-2400.jpg
 */

export function GlobalBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 right-0 select-none overflow-hidden"
      style={{
        zIndex: -1,
        top: -3,
        height: "calc(100lvh + 6px)",
        minHeight: "calc(100% + 6px)",
        background: "#f7efe4",
      }}
    >
      {/* Telefon / tablet uspravno: uža verzija, talasi ostaju uz ivice ekrana */}
      <picture>
        <source media="(orientation: portrait) and (max-width: 1024px)" srcSet="/site-pozadina-uspravno-900.jpg" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/site-pozadina-2400.jpg"
          srcSet="/site-pozadina-1280.jpg 1280w, /site-pozadina-2400.jpg 2400w"
          sizes="100vw"
          alt=""
          decoding="async"
          fetchPriority="low"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
    </div>
  );
}
