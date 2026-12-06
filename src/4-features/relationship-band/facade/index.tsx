import { useTranslations } from "next-intl";

const em = (chunks: React.ReactNode) => <em className="text-saffron">{chunks}</em>;

export default function RelationshipBand() {
  const t = useTranslations("Band");

  return (
    <section className="bg-forest text-ivory">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-16 gap-y-6 px-5 py-14 sm:px-8 sm:py-24">
        <p className="m-0 max-w-[820px] font-serif text-[clamp(30px,3.6vw,54px)] leading-[1.1] tracking-[-0.02em]">
          {t.rich("text", { em })}
        </p>
        <p className="m-0 max-w-[300px] text-[14px] text-sage-400">{t("note")}</p>
      </div>
    </section>
  );
}
