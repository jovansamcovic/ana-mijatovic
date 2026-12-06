import { useTranslations } from "next-intl";

import { BrandMark } from "@/src/6-shared/ui/brand-mark";

type Point = { title: string; text: string };

function Seal({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={[
        "grid size-[clamp(150px,15vw,220px)] place-items-center rounded-full bg-saffron shadow-[0_0_0_10px_var(--color-ivory)]",
        className,
      ].join(" ")}
    >
      <BrandMark className="w-[70%] text-forest" weight={4} title={label} />
    </div>
  );
}

export default function YouAndMe() {
  const t = useTranslations("YouAndMe");
  const points = t.raw("points") as Point[];

  return (
    <section id="pristup" className="relative grid scroll-mt-[72px] md:grid-cols-2">
      <div className="flex flex-col gap-7 bg-ivory px-[clamp(24px,6vw,96px)] py-[clamp(64px,9vw,128px)]">
        <span className="font-serif text-[clamp(110px,14vw,220px)] leading-[0.8] tracking-[-0.04em] italic">
          {t("you")}
        </span>
        <p className="m-0 max-w-[420px] font-serif text-[clamp(26px,2.4vw,34px)] leading-[1.2]">
          {t("youText")}
        </p>
      </div>

      <Seal label={t("markLabel")} className="relative z-10 mx-auto -my-[calc(clamp(150px,15vw,220px)/2)] md:hidden" />

      <div className="flex flex-col gap-7 bg-sand px-[clamp(24px,6vw,96px)] py-[clamp(64px,9vw,128px)]">
        <span className="text-right font-serif text-[clamp(110px,14vw,220px)] leading-[0.8] tracking-[-0.04em] italic">
          {t("me")}
        </span>
        <div className="ml-auto flex max-w-[460px] flex-col gap-5">
          <p className="m-0 font-serif text-[clamp(26px,2.4vw,34px)] leading-[1.2]">{t("meIntro")}</p>
          {points.map((point) => (
            <p key={point.title} className="m-0 border-t border-forest pt-4">
              <b className="font-medium">{point.title}</b> {point.text}
            </p>
          ))}
        </div>
      </div>

      <Seal
        label={t("markLabel")}
        className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:grid"
      />
    </section>
  );
}
