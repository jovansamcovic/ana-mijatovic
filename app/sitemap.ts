import type { MetadataRoute } from "next";

import { routing } from "@/src/i18n/routing";
import { SITE_URL } from "@/src/6-shared/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}/`,
    changeFrequency: "monthly",
    priority: locale === routing.defaultLocale ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((code) => [code, `${SITE_URL}/${code}/`]),
      ),
    },
  }));
}
