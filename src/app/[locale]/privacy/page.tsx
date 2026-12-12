import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { siteConfig } from "@/config/site";
import { privacyPolicy } from "@/content/privacy-policy";
import PodologyLogo from "@/icons/podology-logo.svg";
import { isLocale, localeDetails, locales } from "@/i18n/config";
import { cn } from "@/lib/utils";

function languageAlternates() {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, `/${locale}/privacy`]),
    ),
    "x-default": "/pl/privacy",
  };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const policy = privacyPolicy[locale];

  return {
    title: `${policy.title} | ${siteConfig.businessName}`,
    description: policy.description,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      url: `/${locale}/privacy`,
      siteName: siteConfig.businessName,
      locale: localeDetails[locale].ogLocale,
      title: policy.title,
      description: policy.description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function PrivacyPage({
  params,
}: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const policy = privacyPolicy[locale];

  return (
    <div className="min-h-[100dvh] bg-[#f7f3ea] text-[#17352b]">
      <header className="bg-[#15271f] text-white">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-3 rounded-sm text-sm font-semibold text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <PodologyLogo aria-hidden="true" className="size-9 text-[#e7d7b4]" />
            <span>{policy.backLabel}</span>
          </Link>

          <nav aria-label={policy.languagesLabel}>
            <ul className="flex items-center gap-1">
              {locales.map((item) => {
                const language = localeDetails[item];
                const isCurrent = item === locale;

                return (
                  <li key={item}>
                    <Link
                      href={`/${item}/privacy`}
                      hrefLang={item}
                      lang={item}
                      aria-current={isCurrent ? "page" : undefined}
                      aria-label={`${language.name} (${language.code})`}
                      className={cn(
                        "flex min-h-9 items-center rounded-full px-2.5 text-xs font-semibold tracking-wide text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                        isCurrent &&
                          "bg-white text-[#17352b] hover:bg-white hover:text-[#17352b]",
                      )}
                    >
                      {language.code}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <h1 className="font-heading text-4xl font-medium tracking-[-0.02em] sm:text-5xl">
          {policy.title}
        </h1>
        <p className="mt-3 text-sm text-[#17352b]/65">{policy.updated}</p>
        <p className="mt-6 leading-7">{policy.intro}</p>

        {policy.sections.map((section) => (
          <section key={section.heading} className="mt-9">
            <h2 className="text-lg font-semibold">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-7">
                {paragraph}
              </p>
            ))}
            {section.items ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 marker:text-[#17352b]/45">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </main>
    </div>
  );
}
