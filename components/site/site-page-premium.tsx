import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Phone } from "lucide-react";

import { siteHourRows } from "@/components/site/site-footer";
import type { Locale } from "@/lib/i18n";
import { formatPhoneDisplay, telHrefMontenegro } from "@/lib/phone-format";
import { resolvePublicHref } from "@/lib/resolve-public-href";
import type { SiteStringKey } from "@/lib/site-fields";

/* Ista paleta kao footer: #F36B21 · #F9A45B · #F5E7D5 · topli ink */
const INK = "text-[#2a211b]";
const MUTED = "text-[#5d5048]";
const LABEL = "text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a6a5e]";

export type RelatedPage = { href: string; label: string };

/** Desna "ljepljiva" kartica: zakazivanje, telefoni, radno vrijeme. */
export function PageBookingAside({ locale, s }: { locale: Locale; s: Record<SiteStringKey, string> }) {
  const bookHref = resolvePublicHref(locale, s["header.cta_book_href"] || "#kontakt");
  const phones = [s["contact.phone1"], s["contact.phone2"]]
    .map((p) => (p ?? "").trim())
    .filter(Boolean)
    .map((p) => ({ display: formatPhoneDisplay(p), tel: telHrefMontenegro(p) }))
    .filter((p, i, a) => p.tel && a.findIndex((x) => x.display === p.display) === i);
  const rows = siteHourRows(s);

  return (
    <aside className="lg:sticky lg:top-28">
      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-28px_rgba(42,33,27,0.35)] ring-1 ring-[#2a211b]/[0.06]">
        <div className="bg-gradient-to-br from-[#F36B21] to-[#F9A45B] px-7 pb-7 pt-8 text-white">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/80">
            {s["home.cta_eyebrow"]}
          </p>
          <p
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="text-[1.65rem] font-light leading-[1.15]"
          >
            {s["home.cta_heading_line1"]}
          </p>
        </div>
        <div className="space-y-6 px-7 py-7">
          <Link
            href={bookHref}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-[#F36B21] text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_-10px_rgba(243,107,33,0.7)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e45e16]"
          >
            {s["header.cta_book"]}
          </Link>

          {phones.length ? (
            <div className="space-y-3">
              {phones.map((p) => (
                <a key={p.display} href={p.tel!} className="group flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5E7D5] to-[#F9A45B]/35 text-[#F36B21] ring-1 ring-[#F9A45B]/40">
                    <Phone size={16} strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className={`text-[15px] font-semibold tabular-nums ${INK} transition-colors group-hover:text-[#F36B21]`}>
                    {p.display}
                  </span>
                </a>
              ))}
            </div>
          ) : null}

          <div className="border-t border-[#2a211b]/[0.08] pt-5">
            <p className={`mb-3 flex items-center gap-2 ${LABEL}`}>
              <Clock size={13} strokeWidth={2} aria-hidden className="text-[#F36B21]" />
              {s["footer.hours_title"]}
            </p>
            <dl className="space-y-2">
              {rows.map((r) => (
                <div key={r.label} className="flex items-center justify-between gap-3 text-[13px]">
                  <dt className={MUTED}>{r.label}</dt>
                  <dd className={r.closed ? "text-[12px] text-[#7a6a5e]" : `font-semibold tabular-nums ${INK}`}>
                    {r.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** Široka traka na kraju stranice: poziv na prvi korak. */
export function PageCtaBand({ locale, s }: { locale: Locale; s: Record<SiteStringKey, string> }) {
  const bookHref = resolvePublicHref(locale, s["header.cta_book_href"] || "#kontakt");
  const contactHref = resolvePublicHref(locale, "/s/kontakt");
  return (
    <section className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a211b] via-[#3a2a20] to-[#5a3520] px-7 py-12 text-center shadow-[0_30px_70px_-35px_rgba(42,33,27,0.6)] sm:px-12 lg:mt-20 lg:flex lg:items-center lg:justify-between lg:px-16 lg:py-14 lg:text-left">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F36B21]/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-28 left-10 h-64 w-64 rounded-full bg-[#F9A45B]/20 blur-3xl" />
      <div className="relative">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F9A45B]">
          {s["home.cta_eyebrow"]}
        </p>
        <p
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          className="text-[clamp(1.6rem,3.2vw,2.4rem)] font-light leading-[1.15] text-white"
        >
          {s["home.cta_heading_line1"]}{" "}
          <em className="not-italic text-[#F9A45B]">{s["home.cta_heading_line2"]}</em>
        </p>
      </div>
      <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:mt-0 lg:shrink-0">
        <Link
          href={bookHref}
          className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F36B21] px-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_-10px_rgba(243,107,33,0.8)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e45e16]"
        >
          {s["header.cta_book"]}
        </Link>
        <Link
          href={contactHref}
          className="inline-flex h-12 items-center justify-center rounded-lg border border-white/30 px-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10"
        >
          Kontakt forma
        </Link>
      </div>
    </section>
  );
}

export type PostTeaser = {
  href: string;
  title: string;
  coverUrl: string | null;
  objectPosition: string;
};

/** Desna kolona bloga: najnoviji članci (mala slika + naslov). */
export function LatestPostsAside({ posts, title }: { posts: PostTeaser[]; title: string }) {
  if (!posts.length) return null;
  return (
    <div className="mb-8 rounded-3xl bg-white/85 p-6 shadow-[0_24px_60px_-34px_rgba(42,33,27,0.35)] ring-1 ring-[#2a211b]/[0.06]">
      <h2 className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B21]">
        {title}
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[#F9A45B]/50 to-transparent" />
      </h2>
      <ul className="space-y-1">
        {posts.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="group -mx-2 flex items-center gap-4 rounded-2xl p-2 transition hover:bg-[#F5E7D5]/60">
              <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F5E7D5] ring-1 ring-[#2a211b]/[0.06]">
                {p.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.coverUrl}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    style={{ objectPosition: p.objectPosition }}
                  />
                ) : null}
              </span>
              <span className={`line-clamp-3 text-[14px] font-medium leading-snug ${INK} transition-colors group-hover:text-[#F36B21]`}>
                {p.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Ispod članka: kartice sa slikom. */
export function MorePostsGrid({ posts, title }: { posts: PostTeaser[]; title: string }) {
  if (!posts.length) return null;
  return (
    <div className="mt-16 lg:mt-20">
      <h2 className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B21]">
        {title}
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[#F9A45B]/50 to-transparent" />
      </h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white/85 ring-1 ring-[#2a211b]/[0.07] transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_44px_-26px_rgba(42,33,27,0.4)] hover:ring-[#F36B21]/30"
          >
            <span className="relative aspect-[16/10] w-full overflow-hidden bg-[#F5E7D5]">
              {p.coverUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.coverUrl}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: p.objectPosition }}
                />
              ) : null}
            </span>
            <span className="flex flex-1 flex-col justify-between p-5">
              <span
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className={`line-clamp-3 text-[1.12rem] leading-snug ${INK}`}
              >
                {p.title}
              </span>
              <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B21]">
                Pročitajte
                <ArrowRight size={14} strokeWidth={2} aria-hidden className="transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Povezane stranice (kartice) + Prethodna / Sljedeća. */
export function PageRelatedNav({
  related,
  prev,
  next,
  title,
}: {
  related: RelatedPage[];
  prev: RelatedPage | null;
  next: RelatedPage | null;
  title: string;
}) {
  if (!related.length && !prev && !next) return null;
  return (
    <div className="mt-16 lg:mt-20">
      {related.length ? (
        <>
          <h2 className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B21]">
            {title}
            <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[#F9A45B]/50 to-transparent" />
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group flex min-h-[7rem] flex-col justify-between rounded-2xl bg-white/80 p-6 ring-1 ring-[#2a211b]/[0.07] transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_44px_-26px_rgba(42,33,27,0.4)] hover:ring-[#F36B21]/30"
              >
                <span
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  className={`text-[1.2rem] leading-snug ${INK}`}
                >
                  {r.label}
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B21]">
                  Pročitajte
                  <ArrowRight size={14} strokeWidth={2} aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </>
      ) : null}

      {prev || next ? (
        <nav aria-label="Prethodna i sljedeća stranica" className="mt-10 grid gap-3 border-t border-[#2a211b]/10 pt-8 sm:grid-cols-2">
          {prev ? (
            <Link href={prev.href} className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-white/70">
              <ArrowLeft size={18} aria-hidden className="shrink-0 text-[#F36B21] transition-transform group-hover:-translate-x-1" />
              <span>
                <span className={`block ${LABEL}`}>Prethodna</span>
                <span className={`text-[15px] font-medium ${INK}`}>{prev.label}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={next.href} className="group flex items-center justify-end gap-4 rounded-2xl p-3 text-right transition hover:bg-white/70">
              <span>
                <span className={`block ${LABEL}`}>Sljedeća</span>
                <span className={`text-[15px] font-medium ${INK}`}>{next.label}</span>
              </span>
              <ArrowRight size={18} aria-hidden className="shrink-0 text-[#F36B21] transition-transform group-hover:translate-x-1" />
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}
