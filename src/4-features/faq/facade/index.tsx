import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";

type Item = { q: string; a: string };

export default function Faq() {
  const t = useTranslations("Faq");
  const items = t.raw("items") as Item[];

  return (
    <section id="pitanja" className="scroll-mt-[72px] bg-sand">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 py-20 sm:px-8 sm:py-36">
        <h2 className="m-0 font-serif text-[clamp(22px,2vw,28px)] font-normal text-amber italic">
          {"{ "}
          {t("title")}
          {" }"}
        </h2>
        <div className="border-t border-forest">
          {items.map((item, index) => (
            <details key={item.q} open={index === 0} className="border-b border-[#c9bba3]">
              <summary className="flex items-baseline justify-between gap-6 py-6 font-serif text-[clamp(30px,3.6vw,52px)] leading-[1.05] tracking-[-0.02em]">
                {item.q}
                <span aria-hidden="true" className="faq-sign shrink-0 font-sans text-[28px] text-amber transition-transform">
                  +
                </span>
              </summary>
              <p className="m-0 max-w-[680px] pb-8 text-[18px] font-light">{item.a}</p>
            </details>
          ))}
        </div>
        <Link href="/privatnost" className="self-start border-b border-forest pb-0.5 text-[16px] hover:text-amber">
          {t("privacyLink")} →
        </Link>
      </div>
    </section>
  );
}
