import type { Metadata, Viewport } from "next";
import { Nunito, Outfit, Playfair_Display } from "next/font/google";

import { AnalyticsInjector } from "@/components/site/analytics-injector";
import { GlobalBackdrop } from "@/components/site/global-backdrop";
import { HolidayTheme } from "@/components/site/holiday-theme";
import { isHolidayThemeActive } from "@/lib/holiday-theme";
import { getSiteBranding } from "@/lib/queries/site-globals";
import { getMetadataBase, getSiteUrl } from "@/lib/site-url";
import "./globals.css";

/** Body tekstovi — Nunito Regular (400); teže težine samo za UI naglaske. */
const nunito = Nunito({
  variable: "--font-lora",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Geometrijski sans — samo header / CTA (body: Nunito, naslovi: Playfair). */
const outfitHeader = Outfit({
  variable: "--font-header-nav",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Human Reproduction Center",
    template: "%s · Human Reproduction Center",
  },
  description:
    "Napredna reproduktivna medicina i IVF u Budvi. Stručan tim, savremena laboratorija i individualna njega.",
  openGraph: {
    type: "website",
    locale: "sr_ME",
    siteName: "Human Reproduction Center",
    url: getSiteUrl(),
    title: "Human Reproduction Center · Budva",
    description:
      "Napredna reproduktivna medicina i IVF. Stručan tim, savremena laboratorija i individualna njega.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Human Reproduction Center · Budva",
    description:
      "Napredna reproduktivna medicina i IVF. Stručan tim, savremena laboratorija i individualna njega.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "HRC Budva",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

/** iOS / Android: ispravan viewport, pun ekran, boja browser chrome-a */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1917" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let branding: Awaited<ReturnType<typeof getSiteBranding>>;
  try {
    branding = await getSiteBranding();
  } catch (e) {
    console.error("[RootLayout getSiteBranding]", e);
    branding = {
      logoUrl: null,
      faviconUrl: null,
      heroBgUrl: null,
      analyticsHeadHtml: "",
      analyticsBodyHtml: "",
    };
  }

  /** Novogodišnja tema (datum po crnogorskom vremenu) — odluka na serveru. */
  const holiday = isHolidayThemeActive();

  return (
    <html
      lang="me"
      className={`${nunito.variable} ${playfair.variable} ${outfitHeader.variable} h-full min-h-dvh`}
      suppressHydrationWarning
    >
      <body
        className={`relative min-h-dvh font-sans font-normal antialiased text-site-ink${holiday ? " hrc-holiday" : ""}`}
      >
        {/* GlobalBackdrop: fiksirana iza svakog sadržaja na svim stranicama */}
        <GlobalBackdrop holiday={holiday} />
        <AnalyticsInjector
          headHtml={branding.analyticsHeadHtml}
          bodyHtml={branding.analyticsBodyHtml}
        />
        {children}
        <HolidayTheme />
      </body>
    </html>
  );
}
