import Link from "next/link";

import { BookingIntakeForm } from "@/components/site/booking-intake-form";
import { FadeIn } from "@/components/site/fade-in";
import { isBookingAttachmentsEnabled } from "@/lib/booking/attachments-enabled";
import type { Locale } from "@/lib/i18n";
import { resolvePublicHref } from "@/lib/resolve-public-href";
import { formatHoursDisplay } from "@/lib/format-hours-display";
import { formatPhoneDisplay, telHrefMontenegro } from "@/lib/phone-format";
import type { SiteStringKey } from "@/lib/site-fields";

type Props = {
  locale: Locale;
  privacyHref: string;
  s: Record<SiteStringKey, string>;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  /** Novogodišnja tema: grane i ukrasi u pozadini ove sekcije. */
  holiday?: boolean;
};

export function HomeCtaMotrenko({
  locale,
  privacyHref,
  s,
  eyebrow,
  headingLine1,
  headingLine2,
  holiday = false,
}: Props) {
  const href1 = telHrefMontenegro(s["contact.phone1"]);
  const href2 = telHrefMontenegro(s["contact.phone2"]);
  const display1 = formatPhoneDisplay(s["contact.phone1"]);
  const display2 = formatPhoneDisplay(s["contact.phone2"]);

  return (
    <section
      id="kontakt"
      className="site-section site-section-scrim-md relative z-10 scroll-mt-24 overflow-x-hidden py-section-y"
    >
      {holiday ? (
        <img
          src="/holiday/pozadina-2400.jpg?v=3"
          srcSet="/holiday/pozadina-1280.jpg?v=3 1280w, /holiday/pozadina-2400.jpg?v=3 2400w"
          sizes="100vw"
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 10%, rgba(0,0,0,0.25) 20%, rgba(0,0,0,0.55) 30%, rgba(0,0,0,0.85) 40%, #000 50%, #000 100%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 10%, rgba(0,0,0,0.25) 20%, rgba(0,0,0,0.55) 30%, rgba(0,0,0,0.85) 40%, #000 50%, #000 100%)",
          }}
        />
      ) : null}

      {/* Peach orb desno — premium glow iza CTA */}
      <div
        className="site-ambient-orb-warm absolute -right-[15%] top-[20%] h-[min(36rem,48vw)] w-[min(36rem,48vw)] opacity-60"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-16">
        <FadeIn className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12 xl:gap-14">
          <div className="min-w-0 flex-1 space-y-7 text-center sm:text-left">
            <div>
              <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.3em] text-site-brand">
                {eyebrow}
              </p>
              <h2
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                className="text-[clamp(2.2rem,4.5vw,4.25rem)] font-light leading-[1.06] tracking-tight text-site-ink"
              >
                {headingLine1}
                <br />
                <em className="not-italic text-site-subtle">{headingLine2}</em>
              </h2>
            </div>

            <div className="mx-auto flex w-full max-w-lg flex-wrap justify-center gap-3 sm:mx-0 sm:justify-start">
              <Link
                href={resolvePublicHref(locale, s["header.cta_book_href"])}
                className="site-btn-primary h-12 min-h-[48px] flex-1 px-6 text-[11px] tracking-[0.22em] min-[380px]:flex-none min-[380px]:px-8"
              >
                {s["header.cta_book"]}
              </Link>
              <a
                href={`mailto:${s["contact.email"]}`}
                className="site-card-glass inline-flex h-12 min-h-[48px] flex-1 items-center justify-center px-6 text-[11px] font-medium uppercase tracking-[0.2em] text-site-muted transition-all duration-300 hover:text-site-ink min-[380px]:flex-none min-[380px]:px-8"
              >
                {s["contact.email"]}
              </a>
            </div>

            <div className="mx-auto flex max-w-lg flex-wrap justify-center gap-x-8 gap-y-3 text-[11px] font-medium uppercase tracking-[0.18em] text-site-subtle sm:mx-0 sm:justify-start">
              <span>
                {s["home.hours_mon_fri_label"]}{" "}
                {formatHoursDisplay(s["hours.mon_fri"])}
              </span>
              <span>
                {s["home.hours_sat_sun_label"]}{" "}
                {formatHoursDisplay(s["hours.sat"])} /{" "}
                {formatHoursDisplay(s["hours.sun"])}
              </span>
              {href1 ? (
                <a
                  href={href1}
                  className="transition-colors hover:text-site-brand"
                >
                  {display1}
                </a>
              ) : null}
              {href2 ? (
                <a
                  href={href2}
                  className="transition-colors hover:text-site-brand"
                >
                  {display2}
                </a>
              ) : null}
            </div>
          </div>

          <div className="w-full shrink-0 lg:w-[min(100%,30rem)] xl:w-[min(100%,34rem)]">
            <BookingIntakeForm
              locale={locale}
              privacyHref={privacyHref}
              callDisplay={display1}
              callHref={href1}
              attachmentsEnabled={isBookingAttachmentsEnabled()}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
