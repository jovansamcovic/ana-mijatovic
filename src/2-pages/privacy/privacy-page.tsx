import { useTranslations } from "next-intl";

import { Footer } from "@/src/4-features/footer";
import { Header } from "@/src/4-features/header";
import { Link } from "@/src/i18n/navigation";

type Section = { h: string; p: string };

export function PrivacyPage() {
  const t = useTranslations("Privacy");
  const sections = t.raw("sections") as Section[];

  return (
    <>
      <Header />
      <main id="sadrzaj" className="mx-auto max-w-[760px] px-5 py-16 sm:px-8 sm:py-24">
        <Link href="/" className="text-[15px] text-muted hover:text-forest">
          {t("back")}
        </Link>
        <h1 className="mt-8 mb-3 font-serif text-[clamp(44px,6vw,72px)] leading-none font-normal tracking-[-0.02em]">
          {t("title")}
        </h1>
        <p className="m-0 text-[14px] text-muted">{t("updated")}</p>
        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.h} className="flex flex-col gap-3 border-t border-sand-300 pt-6">
              <h2 className="m-0 font-serif text-[28px] leading-tight font-normal">{section.h}</h2>
              <p className="m-0">{section.p}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
