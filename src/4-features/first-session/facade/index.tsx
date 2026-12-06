import { useTranslations } from "next-intl";

import { BOOKING_URL, CONTACT, MAPS_URL } from "@/src/6-shared/config";
import { PillLink } from "@/src/6-shared/ui/pill-link";

type Stat = { value: string; label: string };

const em = (chunks: React.ReactNode) => <em className="text-amber">{chunks}</em>;

export default function FirstSession() {
  const t = useTranslations("FirstSession");
  const stats = t.raw("stats") as Stat[];

  return (
    <section id="zakazivanje" className="mx-auto flex max-w-[1400px] scroll-mt-[72px] flex-col gap-14 px-5 py-20 sm:px-8 sm:py-36">
      <h2 className="m-0 max-w-[980px] font-serif text-[clamp(48px,6.4vw,104px)] leading-[0.95] font-normal tracking-[-0.03em]">
        {t.rich("title", { em })}
      </h2>
      <p className="-mt-6 m-0 max-w-[620px] text-[clamp(19px,1.5vw,21px)] leading-[1.55]">{t("lead")}</p>

      <dl className="m-0 grid border-t border-forest sm:grid-cols-3">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={[
              "flex flex-col-reverse gap-2 py-7 sm:px-7",
              index === 0 ? "sm:pl-0" : "border-t border-sand-300 sm:border-t-0 sm:border-l",
            ].join(" ")}
          >
            <dt className="text-[15px]">{stat.label}</dt>
            <dd
              className={[
                "m-0 font-serif text-[clamp(80px,9vw,140px)] leading-[0.9] tracking-[-0.04em]",
                index === stats.length - 1 ? "text-amber italic" : "",
              ].join(" ")}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-3">
          {BOOKING_URL ? (
            <PillLink href={BOOKING_URL} variant="saffron" target="_blank" rel="noopener noreferrer">
              {t("bookOnline")}
            </PillLink>
          ) : null}
          <PillLink href={CONTACT.phoneHref} variant="dark">
            {t("call")}
          </PillLink>
          <PillLink href={CONTACT.viberHref} variant="outline">
            {t("viber")}
          </PillLink>
          <PillLink href={CONTACT.whatsappHref} variant="outline" target="_blank" rel="noopener noreferrer">
            {t("whatsapp")}
          </PillLink>
          <PillLink href={`mailto:${CONTACT.email}`} variant="outline">
            {t("email")}
          </PillLink>
        </div>
        {BOOKING_URL ? <p className="m-0 text-[15px] text-muted">{t("bookingNote")}</p> : null}
        <p className="m-0 text-[15px]">
          {CONTACT.street}, {CONTACT.city} ·{" "}
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="border-b border-forest hover:text-amber">
            {t("map")} ↗
          </a>
        </p>
      </div>
    </section>
  );
}
