"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";

import type { Feeling } from "@/src/5-entities/feeling";
import { PillLink } from "@/src/6-shared/ui/pill-link";

export function FeelingsSelector() {
  const t = useTranslations("Feelings");
  const items = t.raw("items") as Feeling[];
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section id="recenice" className="scroll-mt-[72px] bg-forest text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-7">
          <h2 className="m-0 font-serif text-[clamp(22px,2vw,28px)] font-normal text-saffron italic">
            {"{ "}
            {t("label")}
            {" }"}
          </h2>
          <p className="m-0 text-[13px] tracking-[0.14em] text-sage-400 uppercase">{t("hint")}</p>
        </div>

        <ul className="m-0 list-none border-b border-forest-line p-0">
          {items.map((item, index) => {
            const isOpen = open === index;
            const isDimmed = open !== null && !isOpen;
            const panelId = `${baseId}-panel-${index}`;

            return (
              <li key={item.text} className="border-t border-forest-line">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className={[
                    "flex min-h-11 w-full cursor-pointer items-baseline gap-4 py-5 text-left sm:gap-12 sm:py-7",
                    "transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron",
                    isDimmed ? "text-sage-500 hover:text-ivory" : "text-ivory",
                  ].join(" ")}
                >
                  <span className="w-8 shrink-0 text-[14px] text-saffron">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-serif text-[clamp(28px,4.2vw,62px)] leading-[1.04] tracking-[-0.02em]">
                    {item.text}
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-[28px] text-saffron">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  hidden={!isOpen}
                  className="flex-wrap gap-x-16 gap-y-6 pb-10 pl-12 sm:pl-20 [&:not([hidden])]:flex"
                >
                  <p className="m-0 flex-[1_1_380px] font-serif text-[clamp(26px,2.6vw,38px)] leading-[1.15] text-saffron italic">
                    {item.reply}
                  </p>
                  <div className="flex flex-[1_1_340px] flex-col gap-5">
                    <p className="m-0 font-light text-sage-200">{item.how}</p>
                    <div className="flex flex-wrap items-center gap-4">
                      <PillLink href="#prvi-razgovor" variant="saffron">
                        {t("cta")}
                      </PillLink>
                      <span className="text-[13px] tracking-[0.12em] text-sage-400 uppercase">{item.area}</span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
