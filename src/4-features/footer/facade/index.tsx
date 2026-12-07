import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { CONTACT } from "@/src/6-shared/config";
import { MadeWithLove } from "@/src/6-shared/ui/made-with-love";

export default function Footer() {
  const t = useTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer id="kontakt" className="overflow-hidden bg-saffron text-forest">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 pt-20 pb-10 sm:px-8 sm:pt-32">
        <p className="m-0 font-serif text-[clamp(24px,2.4vw,34px)] italic">{t("kicker")}</p>
        <a
          href={CONTACT.phoneHref}
          className="font-serif text-[clamp(56px,11vw,190px)] leading-[0.9] tracking-[-0.04em] whitespace-nowrap hover:text-forest-700"
        >
          {CONTACT.phoneDisplay}
        </a>
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-forest pt-7 text-[15px]">
          <span>
            {CONTACT.name} · {t("role")}
          </span>
          <span>
            {CONTACT.street}, {CONTACT.city} · {t("hours")}
          </span>
          <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:underline">
            {CONTACT.email}
          </a>
          <span className="flex gap-5">
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              Instagram
            </a>
            <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              Facebook
            </a>
          </span>
        </div>
        <p className="m-0 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
          <span>{t("copyright", { year })}</span>
          <Link href="/privatnost" className="underline underline-offset-4">
            {t("privacy")}
          </Link>
          <MadeWithLove className="sm:ml-auto" heartClassName="text-[#b23a48]" />
        </p>
      </div>
    </footer>
  );
}
