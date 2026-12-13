import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/forms/contact-form";
import { ContactPageCtas } from "@/components/site/contact-page-ctas";
import { PageHero } from "@/components/site/page-hero";
import {
  PageBookingAside,
  PageCtaBand,
  PageRelatedNav,
  type RelatedPage,
} from "@/components/site/site-page-premium";
import { QuestionnaireEmbed } from "@/components/site/questionnaire-embed";
import { SiteInnerSidebar } from "@/components/site/site-inner-sidebar";
import { SiteTeamPageRoster } from "@/components/site/site-team-page-roster";
import { VirtualTourEmbed } from "@/components/site/virtual-tour-embed";
import { CLINIC_PAGE_HERO_BG } from "@/lib/clinic-assets";
import { getDbConnectionUserMessage, isDbConnectionError } from "@/lib/db-errors";
import { FALLBACK_HEADER_NAV, resolveHeaderNav } from "@/lib/fallback-header-nav";
import { isLocale } from "@/lib/i18n";
import { getPublishedSitePage, listPublishedSitePageSlugs } from "@/lib/queries/site-pages";
import { listPublishedTeamSummaries } from "@/lib/queries/posts";
import { SITE_STRING_DEFAULTS, type SiteStringKey } from "@/lib/site-fields";
import { getHomeBreadcrumbLabel, getSiteLayoutData, mergeSiteStrings } from "@/lib/queries/site";
import { resolvePublicHref } from "@/lib/resolve-public-href";
import { stripTimPregledSection, isMeaningfulPublicHtml } from "@/lib/public-cms-html";
import { getNavSiblingPages, getONamaInnerPageContext } from "@/lib/site-page-inner-layout";
import { getServicePageSeo } from "@/lib/service-page-seo";
import { formatBreadcrumbLabel } from "@/lib/breadcrumb-format";
import { withCanonical } from "@/lib/page-metadata";

/** Javne CMS stranice — bez ISR keša da deploy odmah bude vidljiv. */
export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  try {
    const page = await getPublishedSitePage(raw, slug);
    if (!page) return {};
    const seo = getServicePageSeo(raw, slug);
    const meta = withCanonical(`/${raw}/s/${slug}`, {
      title: seo?.title ?? page.title,
      description: seo?.description,
    });
    if (page.unlisted) {
      return {
        ...meta,
        robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
      };
    }
    return meta;
  } catch {
    return { title: "Stranica" };
  }
}

export default async function SitePage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();

  let page: Awaited<ReturnType<typeof getPublishedSitePage>>;
  try {
    page = await getPublishedSitePage(raw, slug);
  } catch (e) {
    console.error(e);
    return (
      <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-transparent">
        <article className="mx-auto max-w-3xl px-6 py-10 lg:px-16">
          <Link
            href={`/${raw}`}
            className="text-[11px] font-medium uppercase tracking-[0.25em] text-site-brand hover:underline"
          >
            ← Početna
          </Link>
          <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            {isDbConnectionError(e)
              ? getDbConnectionUserMessage(e)
              : "Greška pri učitavanju stranice."}
          </p>
        </article>
      </main>
    );
  }

  if (!page) notFound();

  let teamRoster: Awaited<ReturnType<typeof listPublishedTeamSummaries>> = [];
  const wantsTeamRoster = page.showTeamRoster ?? slug === "tim";
  if (wantsTeamRoster) {
    try {
      teamRoster = await listPublishedTeamSummaries(raw);
    } catch (e) {
      console.error("[SitePage listPublishedTeamSummaries]", e);
    }
  }
  const showTeamRoster = wantsTeamRoster && teamRoster.length > 0;
  const rawArticleHtml = showTeamRoster
    ? stripTimPregledSection(page.body)
    : page.body;
  const articleHtml =
    rawArticleHtml && isMeaningfulPublicHtml(rawArticleHtml)
      ? rawArticleHtml
      : null;

  let navResolved = await resolveHeaderNav(FALLBACK_HEADER_NAV, raw, {});
  let privacyHref = resolvePublicHref(raw, "/s/politika-privatnosti");
  let contactStrings: Record<SiteStringKey, string> = mergeSiteStrings(
    raw,
    SITE_STRING_DEFAULTS[raw],
  );
  try {
    const layout = await getSiteLayoutData(raw);
    contactStrings = layout.s;
    navResolved = await resolveHeaderNav(
      layout.nav.length > 0 ? layout.nav : FALLBACK_HEADER_NAV,
      raw,
      layout.s,
    );
    privacyHref = resolvePublicHref(
      raw,
      layout.s["footer.privacy_href"] || "/s/politika-privatnosti",
    );
  } catch (e) {
    console.error(e);
  }

  const innerNav = page.unlisted
    ? null
    : getONamaInnerPageContext(raw, slug, navResolved);
  /* Premium izgled: obične tekstualne stranice bez bočnog menija i bez ugrađenih blokova. */
  const premium =
    !page.unlisted &&
    !innerNav &&
    !!articleHtml &&
    !showTeamRoster &&
    !page.questionnaireEmbedUrl &&
    !page.virtualTourEmbedUrl;

  let related: RelatedPage[] = [];
  let prevPage: RelatedPage | null = null;
  let nextPage: RelatedPage | null = null;
  if (premium) {
    const siblings = getNavSiblingPages(raw, slug, navResolved);
    let ordered: RelatedPage[] = [];
    let selfIdx = -1;
    if (siblings) {
      ordered = siblings.map((x) => ({ href: x.href, label: x.label }));
      selfIdx = siblings.findIndex((x) => x.slug?.toLowerCase() === slug.toLowerCase());
    } else {
      // Rezerva: stranice sa istim prefiksom (npr. "tim-…")
      const prefix = slug.includes("-") ? slug.slice(0, slug.indexOf("-") + 1) : "";
      if (prefix) {
        try {
          const slugs = (await listPublishedSitePageSlugs())
            .filter((x) => x.startsWith(prefix))
            .sort();
          const pages = await Promise.all(
            slugs.map(async (x) => {
              const p = x === slug ? page : await getPublishedSitePage(raw, x).catch(() => null);
              return p ? { href: `/${raw}/s/${x}`, label: p.title, slug: x } : null;
            }),
          );
          const list = pages.filter((x): x is { href: string; label: string; slug: string } => !!x);
          ordered = list.map(({ href, label }) => ({ href, label }));
          selfIdx = list.findIndex((x) => x.slug === slug);
        } catch (e) {
          console.error("[SitePage related]", e);
        }
      }
    }
    if (selfIdx >= 0) {
      prevPage = selfIdx > 0 ? ordered[selfIdx - 1]! : null;
      nextPage = selfIdx < ordered.length - 1 ? ordered[selfIdx + 1]! : null;
      related = ordered.filter((_, i) => i !== selfIdx).slice(0, 3);
    }
  }

  const homeCrumb = await getHomeBreadcrumbLabel(raw);
  const currentCrumb = {
    label: formatBreadcrumbLabel(page.title),
    href: `/${raw}/s/${slug}`,
    current: true as const,
  };
  const breadcrumbs = page.unlisted
    ? [{ label: homeCrumb, href: `/${raw}` }, currentCrumb]
    : [
        { label: homeCrumb, href: `/${raw}` },
        ...(innerNav
          ? [
              {
                label: formatBreadcrumbLabel(innerNav.sectionLabel),
                href: innerNav.sectionHref,
              },
              currentCrumb,
            ]
          : [currentCrumb]),
      ];

  const articleInner = page.unlisted
    ? "wp-content wp-content--article max-w-3xl mx-auto"
    : innerNav
      ? "wp-content wp-content--article wp-content--inner-panel site-card-elevated-lg max-w-none px-6 py-8 backdrop-blur-sm sm:px-10 sm:py-10"
      : "wp-content wp-content--article max-w-3xl";

  if (slug === "kontakt") {
    return (
      <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-transparent">
        <PageHero backgroundImage={CLINIC_PAGE_HERO_BG} breadcrumbs={breadcrumbs}>
          <h1
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="max-w-[95vw] text-[clamp(1.85rem,6.5vw,3.5rem)] font-light leading-[1.08] tracking-tight text-zinc-900 [text-shadow:0_1px_24px_rgba(255,255,255,0.9),0_0_1px_rgba(255,255,255,0.95)] sm:max-w-none sm:leading-[1.05]"
          >
            {page.title}
          </h1>
          <div className="mt-5 h-0.5 w-14 bg-site-brand sm:mt-6 sm:w-16" />
        </PageHero>

        <div
          id="kontakt-forma"
          className="mx-auto w-full max-w-3xl scroll-mt-28 px-6 py-10 sm:py-12 lg:px-12"
        >
          <ContactPageCtas locale={raw} s={contactStrings} />
          <ContactForm locale={raw} privacyHref={privacyHref} />
          <div className="mt-12">
            <Link
              href={`/${raw}`}
              className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-zinc-950"
            >
              ← Početna
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /* Uvodni stil samo kad je prvi pasus pravi, duži tekst (ne komad naslova). */
  const firstPara = articleHtml?.trim().match(/^<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? "";
  const premiumLead = firstPara.replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/gi, " ").trim().length >= 120;

  if (premium && articleHtml) {
    return (
      <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-transparent">
        <PageHero backgroundImage={CLINIC_PAGE_HERO_BG} breadcrumbs={breadcrumbs} vivid>
          <h1
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            className="max-w-[95vw] text-[clamp(1.85rem,6.5vw,3.5rem)] font-light leading-[1.08] tracking-tight text-zinc-900 [text-shadow:0_1px_24px_rgba(255,255,255,0.9),0_0_1px_rgba(255,255,255,0.95)] sm:max-w-none sm:leading-[1.05]"
          >
            {page.title}
          </h1>
          <div className="mt-5 h-0.5 w-14 bg-site-brand sm:mt-6 sm:w-16" />
        </PageHero>

        <div className="mx-auto w-full max-w-7xl px-6 py-10 sm:py-14 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <article
              className={`wp-content wp-content--article wp-content--premium min-w-0 lg:col-span-8 ${premiumLead ? "has-lead" : ""}`}
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{ __html: articleHtml }}
            />
            <div className="hidden lg:col-span-4 lg:block">
              <PageBookingAside locale={raw} s={contactStrings} />
            </div>
          </div>

          <PageCtaBand locale={raw} s={contactStrings} />
          <PageRelatedNav related={related} prev={prevPage} next={nextPage} title="Povezane stranice" />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-transparent">
      <PageHero backgroundImage={CLINIC_PAGE_HERO_BG} breadcrumbs={breadcrumbs}>
        <h1
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          className="max-w-[95vw] text-[clamp(1.85rem,6.5vw,3.5rem)] font-light leading-[1.08] tracking-tight text-zinc-900 [text-shadow:0_1px_24px_rgba(255,255,255,0.9),0_0_1px_rgba(255,255,255,0.95)] sm:max-w-none sm:leading-[1.05]"
        >
          {page.title}
        </h1>
        <div className="mt-5 h-0.5 w-14 bg-site-brand sm:mt-6 sm:w-16" />
      </PageHero>

      <div
        className={
          page.unlisted
            ? "mx-auto w-full max-w-4xl px-6 py-10 sm:py-12 lg:px-12"
            : "mx-auto w-full max-w-7xl px-6 py-10 sm:py-12 lg:px-12"
        }
      >
        {innerNav ? (
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
            <SiteInnerSidebar
              sectionTitle={innerNav.sectionLabel}
              sectionHref={innerNav.sectionHref}
              items={innerNav.items}
              activeSlug={slug}
            />
            <div className="min-w-0 flex-1">
              {showTeamRoster ? (
                <div className="mb-10">
                  <SiteTeamPageRoster locale={raw} members={teamRoster} />
                </div>
              ) : null}
              {page.questionnaireEmbedUrl ? (
                <QuestionnaireEmbed
                  embedUrl={page.questionnaireEmbedUrl}
                  title={page.title}
                />
              ) : null}
              {articleHtml ? (
                <article
                  className={articleInner}
                  // eslint-disable-next-line react/no-danger
                  dangerouslySetInnerHTML={{ __html: articleHtml }}
                />
              ) : !showTeamRoster &&
                !page.questionnaireEmbedUrl &&
                !page.virtualTourEmbedUrl ? (
                <p className="rounded-xl border border-[#f0e6dc] bg-white/80 px-5 py-6 text-sm text-zinc-600">
                  Sadržaj ove stranice još nije dodat. Uredite stranicu u admin panelu ili
                  objavite profile tima (Blog → uloga „tim“) sa naslovnom slikom.
                </p>
              ) : null}
              {page.virtualTourEmbedUrl ? (
                <VirtualTourEmbed
                  embedUrl={page.virtualTourEmbedUrl}
                  locale={raw}
                  title={page.title}
                />
              ) : null}
            </div>
          </div>
        ) : (
          <div>
            {showTeamRoster ? (
              <div className="mb-10">
                <SiteTeamPageRoster locale={raw} members={teamRoster} />
              </div>
            ) : null}
            {page.questionnaireEmbedUrl ? (
              <QuestionnaireEmbed
                embedUrl={page.questionnaireEmbedUrl}
                title={page.title}
              />
            ) : null}
            {articleHtml ? (
              <article
                className={articleInner}
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{ __html: articleHtml }}
              />
            ) : !showTeamRoster &&
              !page.questionnaireEmbedUrl &&
              !page.virtualTourEmbedUrl ? (
              <p className="rounded-xl border border-[#f0e6dc] bg-white/80 px-5 py-6 text-sm text-zinc-600">
                Sadržaj ove stranice još nije dodat. Uredite stranicu u admin panelu ili
                objavite profile tima sa naslovnom slikom.
              </p>
            ) : null}
            {page.virtualTourEmbedUrl ? (
              <VirtualTourEmbed
                embedUrl={page.virtualTourEmbedUrl}
                locale={raw}
                title={page.title}
              />
            ) : null}
          </div>
        )}
        <div className="mt-16 pt-8">
          <Link
            href={`/${raw}`}
            className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-400 transition-colors hover:text-zinc-950"
          >
            ← Početna
          </Link>
        </div>
      </div>
    </main>
  );
}
