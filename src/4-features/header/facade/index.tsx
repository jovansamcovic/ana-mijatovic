"use client";

import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/src/i18n/navigation";
import { routing } from "@/src/i18n/routing";
import { BrandMark } from "@/src/6-shared/ui/brand-mark";

const NAV = [
  { key: "feelings", href: "#recenice" },
  { key: "about", href: "#o-meni" },
  { key: "process", href: "#kako-radimo" },
  { key: "approach", href: "#pristup" },
  { key: "booking", href: "#zakazivanje" },
] as const;

export default function Header() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <>
    <a
      href="#sadrzaj"
      className="sr-only z-[60] rounded-full bg-forest px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      {t("skip")}
    </a>
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label={t("homeLabel")} className="flex items-center gap-3">
          <BrandMark className="h-10 w-10 shrink-0 text-forest" weight={9} />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-[21px]">Dr Ana Mijatović</span>
            <span className="hidden text-[11px] tracking-[0.22em] text-muted uppercase sm:block">
              {t("role")}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3 lg:gap-8">
          <nav aria-label={t("navLabel")} className="hidden items-center gap-6 text-[15px] xl:flex">
            {NAV.map((item) => (
              <a key={item.key} href={item.href} className="transition-colors hover:text-amber">
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>

          <a
            href="#zakazivanje"
            className="hidden min-h-11 items-center rounded-full bg-forest px-5 text-[15px] text-ivory transition-colors hover:bg-forest-700 sm:inline-flex"
          >
            {t("cta")}
          </a>

          <nav aria-label={t("languageLabel")} className="flex text-[13px] tracking-[0.12em]">
            {routing.locales.map((code) => (
              <Link
                key={code}
                href={pathname}
                locale={code}
                aria-current={code === locale ? "page" : undefined}
                className={[
                  "grid min-h-11 min-w-11 place-items-center rounded-full uppercase",
                  code === locale ? "text-forest underline underline-offset-4" : "text-muted hover:text-forest",
                ].join(" ")}
              >
                {code}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
    </>
  );
}
