import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";

import "../globals.css";
import { routing } from "@/src/i18n/routing";
import { CONTACT, SESSION, SITE_URL } from "@/src/6-shared/config";

// Fontovi su hostovani lokalno (app/fonts, OFL licenca): sajt ne šalje zahteve Google-u.
const instrumentSerif = localFont({
  variable: "--font-instrument",
  display: "swap",
  src: [
    { path: "../fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
});

const jost = localFont({
  variable: "--font-jost",
  display: "swap",
  src: [
    { path: "../fonts/Jost-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/Jost-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Jost-Medium.woff2", weight: "500", style: "normal" },
  ],
});

/**
 * Slika koja se prikazuje kad se link podeli (Viber, WhatsApp, Facebook...).
 * Fajl je u public/; preporuka 1200 × 630 px.
 */
const SHARE_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
};

const OPEN_GRAPH_LOCALES: Record<string, string> = {
  sr: "sr_RS",
  en: "en_US",
};

type LocaleParams = {
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  themeColor: "#e8a33d",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    keywords: t.raw("keywords") as string[],
    authors: [{ name: CONTACT.name }],
    alternates: {
      canonical: `/${locale}/`,
      languages: Object.fromEntries(routing.locales.map((code) => [code, `/${code}/`])),
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.png", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      title: t("shareTitle"),
      description: t("openGraph.description"),
      siteName: CONTACT.name,
      locale: OPEN_GRAPH_LOCALES[locale] ?? OPEN_GRAPH_LOCALES.sr,
      alternateLocale: routing.locales
        .filter((code) => code !== locale)
        .map((code) => OPEN_GRAPH_LOCALES[code]),
      url: `/${locale}/`,
      type: "website",
      images: [{ ...SHARE_IMAGE, alt: t("openGraph.imageAlt") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("shareTitle"),
      description: t("openGraph.description"),
      images: [SHARE_IMAGE.url],
    },
    robots: { index: true, follow: true },
  };
}

/** Strukturirani podaci za lokalnu pretragu ("psihoterapeut Kragujevac"). */
function LocalBusinessJsonLd({ locale }: { locale: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `${CONTACT.name} — psihoterapija`,
    url: `${SITE_URL}/${locale}/`,
    telephone: CONTACT.phoneIntl,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.street,
      postalCode: "34000",
      addressLocality: "Kragujevac",
      addressCountry: "RS",
    },
    openingHours: "Mo-Fr 09:00-21:00",
    priceRange: `${SESSION.priceRsd} RSD / ${SESSION.minutes} min`,
    sameAs: [CONTACT.instagram, CONTACT.facebook],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

type LocaleLayoutProps = Readonly<
  LocaleParams & {
    children: React.ReactNode;
  }
>;

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={[instrumentSerif.variable, jost.variable].join(" ")}>
      <body>
        <LocalBusinessJsonLd locale={locale} />
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
