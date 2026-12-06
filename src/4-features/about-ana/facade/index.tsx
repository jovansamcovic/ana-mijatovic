import Image from "next/image";
import { useTranslations } from "next-intl";

import portrait from "@/public/ana-mijatovic.webp";

type Fact = { label: string; value: string };

export default function AboutAna() {
  const t = useTranslations("About");
  const facts = t.raw("facts") as Fact[];
  const story = t("story");

  return (
    <section id="o-meni" className="scroll-mt-[72px] bg-ivory">
      <div className="mx-auto grid max-w-[1400px] items-start gap-12 px-5 py-20 sm:px-8 sm:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        <figure className="relative m-0 lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-t-full rounded-b-[32px] bg-sand">
            <Image
              src={portrait}
              alt={t("photoAlt")}
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] h-auto w-full object-cover object-[50%_30%]"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute top-10 -right-3 rounded-full bg-saffron px-5 py-3 font-serif text-[19px] italic sm:-right-5"
          >
            dr med.
          </span>
        </figure>

        <div className="flex flex-col gap-8">
          <p className="m-0 font-serif text-[clamp(22px,2vw,28px)] text-amber italic">
            {"{ "}
            {t("kicker")}
            {" }"}
          </p>
          <div className="flex flex-col gap-3">
            <h2 className="m-0 font-serif text-[clamp(48px,6vw,96px)] leading-[0.95] font-normal tracking-[-0.03em]">
              {t("name")}
            </h2>
            <p className="m-0 text-[14px] tracking-[0.2em] text-muted uppercase">{t("role")}</p>
          </div>
          <p className="m-0 max-w-[620px] text-[clamp(19px,1.5vw,21px)] leading-[1.6]">{t("intro")}</p>
          {story ? <p className="m-0 max-w-[620px] text-[18px] leading-[1.65] font-light">{story}</p> : null}
          <blockquote className="m-0 max-w-[620px] border-l-2 border-saffron pl-6 font-serif text-[clamp(24px,2.2vw,32px)] leading-[1.25] italic">
            „{t("quote")}“
          </blockquote>

          <div className="flex flex-col gap-3">
            <h3 className="m-0 text-[13px] font-medium tracking-[0.16em] uppercase">{t("factsLabel")}</h3>
            <dl className="m-0 border-t border-forest">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-1 border-b border-sand-300 py-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
                >
                  <dt className="text-[13px] tracking-[0.12em] text-muted uppercase">{fact.label}</dt>
                  <dd className="m-0">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
