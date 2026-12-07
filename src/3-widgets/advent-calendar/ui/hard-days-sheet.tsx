"use client";

import { useEffect } from "react";

import { ADVENT } from "@/src/6-shared/config";

import styles from "./advent.module.css";

export function HardDaysSheet({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="teski-dani">
      <div className={styles.sheet}>
        <div className={styles.card}>
          <h2 id="teski-dani" className={styles.cardTitle}>
            Praznici ne moraju da budu srećni.
          </h2>
          <p className="m-0 text-[15px] leading-normal text-[#5e5047]">
            Ako ti je ovih dana teško, nisi jedini/a. Probaj polako, korak po korak:
          </p>
          <ol className="m-0 flex flex-col gap-2 pl-5 font-serif text-[20px] leading-snug">
            <li>Udahni do 4, izdahni do 6. Deset puta.</li>
            <li>Nabroj 5 stvari koje vidiš, 4 koje čuješ, 3 koje dodiruješ.</li>
            <li>Pošalji nekome poruku: „Teško mi je, možemo li da se čujemo?“</li>
          </ol>
          <div className="flex flex-col gap-2.5 border-t border-[#e4d7c2] pt-3.5">
            <span className="text-[14px] leading-normal text-[#5e5047]">
              Ako ti je jako teško, pozovi Centar Srce, besplatno, svakog dana od 14 do 23 časa.
            </span>
            <a href={ADVENT.helpline.href} className={styles.btnDark}>
              {ADVENT.helpline.display}
            </a>
          </div>
        </div>
        <button type="button" className={styles.linkBtn} onClick={onClose} autoFocus>
          Nazad na kalendar
        </button>
      </div>
    </div>
  );
}
