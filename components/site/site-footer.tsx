import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import { DEFAULT_HEADER_LOGO } from "@/lib/clinic-assets";
import type { Locale } from "@/lib/i18n";
import { resolvePublicHref } from "@/lib/resolve-public-href";
import { formatHoursDisplay } from "@/lib/format-hours-display";
import { formatPhoneDisplay, telHrefMontenegro } from "@/lib/phone-format";
import type { SiteStringKey } from "@/lib/site-fields";

const CRAFTED_BY_HREF = "https://www.computer-doctor.me";

type Props = {
  locale: Locale;
  s: Record<SiteStringKey, string>;
  footerContactHref?: string | null;
  logoUrl?: string | null;
};

/* Paleta: #F36B21 narandžasta · #F9A45B topli akcent · #F5E7D5 krem · tamni topli "ink" za kontrast */
const INK = "text-[#2a211b]";
const MUTED = "text-[#5d5048]";
const LABEL = "text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7a6a5e]";
const COL_TITLE = "mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F36B21]";

const FOOTER_DAY_LABELS = [
  "Ponedjeljak",
  "Utorak",
  "Srijeda",
  "Četvrtak",
  "Petak",
  "Subota",
  "Nedjelja",
] as const;

function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F5E7D5] to-[#F9A45B]/35 text-[#F36B21] ring-1 ring-[#F9A45B]/40">
      {children}
    </span>
  );
}

function ColTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className={COL_TITLE}>
      {children}
      <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[#F9A45B]/50 to-transparent" />
    </h2>
  );
}

/** Uzastopni dani sa istim vremenom → jedan red (npr. "Ponedjeljak – Petak"). */
export function groupHours(slots: string[], closedLabel: string) {
  const rows: { label: string; time: string; closed: boolean }[] = [];
  let i = 0;
  while (i < FOOTER_DAY_LABELS.length) {
    const time = formatHoursDisplay(slots[i] ?? "") || "—";
    let j = i;
    while (j + 1 < FOOTER_DAY_LABELS.length && (formatHoursDisplay(slots[j + 1] ?? "") || "—") === time) j++;
    const label = j === i ? FOOTER_DAY_LABELS[i] : `${FOOTER_DAY_LABELS[i]} – ${FOOTER_DAY_LABELS[j]}`;
    rows.push({ label, time, closed: time === closedLabel });
    i = j + 1;
  }
  return rows;
}

/** Redovi radnog vremena (grupisani dani) iz site stringova — dijeli se sa drugim komponentama. */
export function siteHourRows(s: Record<SiteStringKey, string>) {
  return groupHours(
    [
      s["hours.mon_fri"],
      s["hours.tuesday"],
      s["hours.mon_fri"],
      s["hours.mon_fri"],
      s["hours.mon_fri"],
      s["hours.sat"],
      s["hours.sun"],
    ],
    s["footer.closed"],
  );
}

export function SiteFooter({ locale, s, footerContactHref, logoUrl }: Props) {
  const resolvedLogo = logoUrl?.trim() || DEFAULT_HEADER_LOGO;

  const hourSlots = [
    s["hours.mon_fri"],
    s["hours.tuesday"],
    s["hours.mon_fri"],
    s["hours.mon_fri"],
    s["hours.mon_fri"],
    s["hours.sat"],
    s["hours.sun"],
  ];

  const socialItems = (
    [
      { label: "Facebook" as const, href: (s["social.facebook"] ?? "").trim() },
      { label: "Instagram" as const, href: (s["social.instagram"] ?? "").trim() },
      { label: "YouTube" as const, href: (s["social.youtube"] ?? "").trim() },
      { label: "LinkedIn" as const, href: (s["social.linkedin"] ?? "").trim() },
    ] as const
  ).filter((x) => x.href.startsWith("http://") || x.href.startsWith("https://"));

  const closedLabel = s["footer.closed"];
  const hourRows = groupHours(hourSlots, closedLabel);

  const mapsHref = (s["contact.maps_href"] ?? "").trim();
  const mapsIsUrl = mapsHref.startsWith("http://") || mapsHref.startsWith("https://");

  const primaryPhone = formatPhoneDisplay((s["contact.phone1"] ?? "").trim());
  const secondaryPhone = formatPhoneDisplay((s["contact.phone2"] ?? "").trim());
  const primaryTel = telHrefMontenegro(s["contact.phone1"] ?? "");
  const secondaryTel = telHrefMontenegro(s["contact.phone2"] ?? "");
  const email = (s["contact.email"] ?? "").trim();
  const address = (s["contact.address"] ?? "").trim();
  const tagline = (s["footer.tagline"] ?? "").trim();
  const kontaktHref = footerContactHref ?? resolvePublicHref(locale, "/s/kontakt");
  const bookHref = resolvePublicHref(locale, s["header.cta_book_href"] || "#kontakt");
  const craftedIntro = "DigitaL eXperience"; // isto na svim jezicima

  const contactRow = (href: string, icon: ReactNode, label: string, value: ReactNode) => (
    <a
      href={href}
      className="group -mx-2 flex min-h-[52px] items-center gap-4 rounded-xl px-2 py-1.5 transition-colors hover:bg-white/70"
    >
      <IconBadge>{icon}</IconBadge>
      <span className="min-w-0">
        <span className={`mb-0.5 block ${LABEL}`}>{label}</span>
        <span className={`block text-[14px] font-medium ${INK} transition-colors group-hover:text-[#F36B21]`}>
          {value}
        </span>
      </span>
    </a>
  );

  return (
    <footer
      id="contact"
      className="site-footer-motrenko relative z-30 shrink-0 overflow-hidden bg-[#f6efe6] selection:bg-[#F36B21] selection:text-white"
    >
      {/* Mek prelaz od sekcije iznad + tanka topla linija */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F9A45B]/55 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#F5E7D5]/80 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-14">
        {/* ── 1. Brend + CTA ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 items-center gap-10 border-b border-[#2a211b]/10 pb-12 pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-14 lg:pt-20">
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left lg:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={resolvedLogo}
              alt={s["org.brand"]}
              className="h-[4.75rem] w-auto max-w-[220px] shrink-0 object-contain"
            />
            <div className="sm:border-l sm:border-[#2a211b]/10 sm:pl-7">
              <p
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className={`mb-2.5 text-[15px] font-semibold uppercase tracking-[0.16em] ${INK}`}
              >
                {s["org.brand"]}
              </p>
              <p className={`max-w-[34rem] text-[14px] leading-[1.75] ${MUTED}`}>{s["footer.about_body"]}</p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-end">
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href={bookHref}
                className="inline-flex h-12 items-center justify-center rounded-lg bg-[#F36B21] px-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_-10px_rgba(243,107,33,0.7)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e45e16] hover:shadow-[0_14px_30px_-10px_rgba(243,107,33,0.75)]"
              >
                {s["header.cta_book"]}
              </Link>
              <Link
                href={kontaktHref}
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#F36B21]/45 bg-white px-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F36B21] transition duration-200 hover:-translate-y-0.5 hover:border-[#F36B21] hover:bg-[#F36B21]/[0.06]"
              >
                Kontakt forma
              </Link>
            </div>
            {socialItems.length > 0 ? (
              <div className="flex items-center gap-3">
                <span className={LABEL}>{s["footer.social_title"]}</span>
                <span aria-hidden className="h-px w-6 bg-[#2a211b]/15" />
                {socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#F36B21] shadow-[0_4px_14px_-6px_rgba(42,33,27,0.25)] ring-1 ring-[#2a211b]/10 transition duration-200 hover:-translate-y-0.5 hover:bg-[#F36B21] hover:text-white hover:ring-[#F36B21]"
                  >
                    <SocialIcon label={item.label} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* ── 2. KONTAKT | RADNO VRIJEME | LOKACIJA ─────────────────── */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#2a211b]/10 py-12 md:grid-cols-12 md:gap-10 lg:gap-14 lg:py-14">
          <section className="md:col-span-4">
            <ColTitle>{s["footer.col_contact"]}</ColTitle>
            {tagline ? <p className={`mb-5 text-[14px] leading-relaxed ${MUTED}`}>{tagline}</p> : null}
            <div className="grid gap-2">
              {primaryPhone && primaryTel
                ? contactRow(primaryTel, <Phone size={17} strokeWidth={1.75} aria-hidden />, "Telefon", primaryPhone)
                : null}
              {secondaryPhone && secondaryPhone !== primaryPhone && secondaryTel
                ? contactRow(secondaryTel, <Phone size={17} strokeWidth={1.75} aria-hidden />, "Mobilni", secondaryPhone)
                : null}
              {email
                ? contactRow(`mailto:${email}`, <Mail size={17} strokeWidth={1.75} aria-hidden />, "Email", <span className="break-all">{email}</span>)
                : null}
            </div>
          </section>

          <section className="md:col-span-4">
            <ColTitle>{s["footer.hours_title"]}</ColTitle>
            <dl className="overflow-hidden rounded-2xl bg-white/70 ring-1 ring-[#2a211b]/[0.07]">
              {hourRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 border-b border-[#2a211b]/[0.07] px-5 py-3.5 last:border-b-0"
                >
                  <dt className={`text-[14px] ${INK}`}>{row.label}</dt>
                  <dd
                    className={
                      row.closed
                        ? "shrink-0 rounded-full bg-[#F5E7D5] px-3 py-0.5 text-[12px] font-medium text-[#7a6a5e]"
                        : `shrink-0 text-[14px] font-semibold tabular-nums ${INK}`
                    }
                  >
                    {row.time}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="md:col-span-4">
            <ColTitle>Lokacija</ColTitle>
            {address ? (
              <div className="rounded-2xl bg-white/70 p-5 ring-1 ring-[#2a211b]/[0.07]">
                <div className="flex items-start gap-4">
                  <IconBadge>
                    <MapPin size={17} strokeWidth={1.75} aria-hidden />
                  </IconBadge>
                  <div className="min-w-0">
                    <span className={`mb-1 block ${LABEL}`}>Adresa</span>
                    <p className={`text-[15px] font-medium leading-snug ${INK}`}>{address}</p>
                  </div>
                </div>
                {mapsIsUrl ? (
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-5 flex items-center justify-between rounded-xl border border-[#F36B21]/25 bg-[#F5E7D5]/50 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F36B21] transition hover:border-[#F36B21]/60 hover:bg-[#F5E7D5]"
                  >
                    Google Maps
                    <ArrowRight size={16} strokeWidth={2} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </section>
        </div>

        {/* ── 3. Pravno + potpis ───────────────────────────────────── */}
        <div className="flex flex-col items-center gap-5 py-8 text-center lg:flex-row lg:justify-between lg:gap-8 lg:text-left">
          <p className={`text-[13px] ${MUTED} lg:flex-1`}>
            © {new Date().getFullYear()} {s["footer.copyright"]}
          </p>
          <a
            href={CRAFTED_BY_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ring-1 ring-[#2a211b]/10 transition hover:ring-[#F36B21]/40"
          >
            <span className={`text-[11px] ${MUTED}`}>{craftedIntro}</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F36B21]">
              {s["footer.crafted_by"]}
            </span>
          </a>
          <nav aria-label="Pravne informacije" className="flex items-center justify-center gap-6 lg:flex-1 lg:justify-end">
            <Link
              href={resolvePublicHref(locale, s["footer.privacy_href"])}
              className={`py-2 text-[13px] font-medium ${INK} underline-offset-4 transition-colors hover:text-[#F36B21] hover:underline`}
            >
              {s["footer.privacy"]}
            </Link>
            <span aria-hidden className="h-3.5 w-px bg-[#2a211b]/20" />
            <Link
              href={resolvePublicHref(locale, s["footer.terms_href"])}
              className={`py-2 text-[13px] font-medium ${INK} underline-offset-4 transition-colors hover:text-[#F36B21] hover:underline`}
            >
              {s["footer.terms"]}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ label }: { label: "Facebook" | "Instagram" | "YouTube" | "LinkedIn" }) {
  const item = { label };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
    >
      {item.label === "Facebook" && (
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      )}
      {item.label === "Instagram" && (
        <>
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="5"
            ry="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <line
            x1="17.5"
            y1="6.5"
            x2="17.51"
            y2="6.5"
            stroke="currentColor"
            strokeWidth="2"
          />
        </>
      )}
      {item.label === "YouTube" && (
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-2C18.88 4 12 4 12 4s-6.88 0-8.59.42a2.78 2.78 0 0 0-1.95 2C1 8.13 1 12 1 12s0 3.87.46 5.58a2.78 2.78 0 0 0 1.95 2C5.12 20 12 20 12 20s6.88 0 8.59-.42a2.78 2.78 0 0 0 1.95-2C23 15.87 23 12 23 12s0-3.87-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      )}
      {item.label === "LinkedIn" && (
        <>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </>
      )}
    </svg>
  );
}
