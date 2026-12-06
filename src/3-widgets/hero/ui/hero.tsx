import { useTranslations } from "next-intl";

import { CONTACT } from "@/src/6-shared/config";
import { BrandMark } from "@/src/6-shared/ui/brand-mark";
import { PillLink } from "@/src/6-shared/ui/pill-link";

const em = (chunks: React.ReactNode) => (
  <em className="font-serif text-[1.2em]">{chunks}</em>
);

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative overflow-hidden bg-saffron text-forest">
      {/* Znak izlazi iza ivice kao sunce na horizontu. */}
      <BrandMark
        className="pointer-events-none absolute -top-[4%] -right-[30%] w-[95vw] max-w-[760px] opacity-35 sm:-right-[6%] sm:w-[58vw] sm:opacity-90"
        weight={1.6}
        dot="#fbfaf6"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 pt-14 sm:px-8 sm:pt-24 lg:pt-36">
        <h1 className="font-serif text-[clamp(88px,17vw,270px)] leading-[0.82] font-normal tracking-[-0.04em]">
          {t("line1")}
          <br />
          {t("line2")} <em>{t("accent")}</em>
        </h1>
      </div>

      {/* Horizont i senka reči, kao predmeti na Dalijevim pejzažima. */}
      <div aria-hidden="true" className="relative mt-3 h-px bg-forest sm:mt-6" />
      <div aria-hidden="true" className="relative mx-auto h-[clamp(28px,4vw,56px)] max-w-[1400px] overflow-hidden px-5 sm:px-8">
        <span
          className="block font-serif text-[clamp(88px,17vw,270px)] leading-[0.82] tracking-[-0.04em] whitespace-nowrap opacity-[0.12]"
          style={{ transform: "translateY(45%) scaleY(-0.45) skewX(-40deg)", transformOrigin: "top left" }}
        >
          {t("line2")} <em>{t("accent")}</em>
        </span>
      </div>

      <div className="relative mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-8 px-5 pt-6 pb-14 sm:px-8 sm:pb-24">
        <p className="m-0 max-w-[440px] text-[clamp(19px,1.6vw,23px)] leading-[1.45]">
          {t.rich("lead", { em })}
        </p>
        <div className="flex flex-wrap gap-3">
          <PillLink href="#recenice" variant="dark">
            {t("primary")}
          </PillLink>
          <PillLink href={CONTACT.phoneHref} variant="outline">
            {CONTACT.phoneDisplay}
          </PillLink>
        </div>
      </div>
    </section>
  );
}
