import Image from "next/image";
import { useTranslations } from "next-intl";

import { OFFICE_PHOTOS } from "@/src/6-shared/config";

/** Prikazuje se tek kada se u OFFICE_PHOTOS dodaju prave fotografije ordinacije. */
export default function Office() {
  const t = useTranslations("Office");

  if (OFFICE_PHOTOS.length === 0) return null;

  return (
    <section className="bg-ivory">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-5 pb-20 sm:px-8 sm:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="m-0 font-serif text-[clamp(40px,5vw,72px)] leading-none font-normal">{t("title")}</h2>
          <p className="m-0 text-[17px] font-light">{t("lead")}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICE_PHOTOS.map((photo) => (
            <div key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-sand">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
