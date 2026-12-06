import type { MetadataRoute } from "next";

import { routing } from "@/src/i18n/routing";
import { SITE_URL } from "@/src/6-shared/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "privatnost/"];

  return routing.locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${SITE_URL}/${locale}/${page}`,
      changeFrequency: "monthly" as const,
      priority: page ? 0.3 : locale === routing.defaultLocale ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((code) => [code, `${SITE_URL}/${code}/${page}`]),
        ),
      },
    })),
  );
}
