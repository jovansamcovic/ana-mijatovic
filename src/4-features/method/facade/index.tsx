import { useTranslations } from "next-intl";

import { METHOD_URL } from "@/src/6-shared/config";

type Level = { title: string; text: string };

const em = (chunks: React.ReactNode) => <em className="text-amber">{chunks}</em>;

export default function Method() {
  const t = useTranslations("Method");
  const levels = t.raw("levels") as Level[];

  return (
    <section className="bg-ivory">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 sm:px-8 sm:py-32 lg:grid-cols-2 lg:gap-24">
        <div className="flex flex-col gap-7">
          <p className="m-0 font-serif text-[clamp(22px,2vw,28px)] text-amber italic">
            {"{ "}
            {t("kicker")}
            {" }"}
          </p>
          <h2 className="m-0 font-serif text-[clamp(44px,5vw,80px)] leading-[0.97] font-normal tracking-[-0.03em]">
            {t.rich("title", { em })}
          </h2>
          <p className="m-0 max-w-[560px] text-[19px] leading-[1.6]">{t("acronym")}</p>
          <a
            href={METHOD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start border-b border-forest pb-0.5 text-[16px] hover:text-amber"
          >
            {t("link")} ↗
          </a>
        </div>

        <div className="flex flex-col gap-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {levels.map((level, index) => (
              <div
                key={level.title}
                className={[
                  "flex flex-col gap-3 rounded-[24px] p-7",
                  index === 0 ? "bg-sand" : "bg-forest text-ivory",
                ].join(" ")}
              >
                <span className={["text-[13px] tracking-[0.14em] uppercase", index === 0 ? "text-amber" : "text-saffron"].join(" ")}>
                  {index === 0 ? "I" : "II"}
                </span>
                <h3 className="m-0 font-serif text-[30px] leading-[1.05] font-normal">{level.title}</h3>
                <p className={["m-0 font-light", index === 0 ? "" : "text-sage-200"].join(" ")}>{level.text}</p>
              </div>
            ))}
          </div>
          <p className="m-0 border-t border-forest pt-6 text-[18px] leading-[1.65]">{t("growth")}</p>
          <p className="m-0 text-[16px] font-light text-muted">{t("integration")}</p>
        </div>
      </div>
    </section>
  );
}
