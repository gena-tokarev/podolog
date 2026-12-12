import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/config";

const languageUrls = Object.fromEntries(
  locales.map((locale) => [locale, `${siteConfig.siteUrl}/${locale}`]),
);

const privacyUrls = Object.fromEntries(
  locales.map((locale) => [locale, `${siteConfig.siteUrl}/${locale}/privacy`]),
);

export default function sitemap(): MetadataRoute.Sitemap {
  const privacyPages: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${siteConfig.siteUrl}/${locale}/privacy`,
    changeFrequency: "yearly",
    priority: 0.2,
    alternates: {
      languages: {
        ...privacyUrls,
        "x-default": `${siteConfig.siteUrl}/pl/privacy`,
      },
    },
  }));

  const homePages: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${siteConfig.siteUrl}/${locale}`,
    changeFrequency: "monthly",
    priority: locale === "pl" ? 1 : 0.8,
    images: [`${siteConfig.siteUrl}${siteConfig.heroImage}`],
    alternates: {
      languages: {
        ...languageUrls,
        "x-default": `${siteConfig.siteUrl}/pl`,
      },
    },
  }));

  return [...homePages, ...privacyPages];
}
