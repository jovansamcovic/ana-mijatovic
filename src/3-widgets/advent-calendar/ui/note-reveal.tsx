"use client";

import { useEffect, useRef, useState } from "react";

import { NOTE_KIND_LABEL, type AdventNote } from "@/src/5-entities/advent-note";
import { ADVENT } from "@/src/6-shared/config";

import { renderNoteImage } from "../lib/note-image";
import styles from "./advent.module.css";

type Props = {
  note: AdventNote;
  text: string;
  /** Ceduljica je već otvorena ranije danas → bez animacije koverte. */
  skipEnvelope: boolean;
  onClose: () => void;
};

type Phase = "envelope" | "leaving" | "card";

export function NoteReveal({ note, text, skipEnvelope, onClose }: Props) {
  const [phase, setPhase] = useState<Phase>(skipEnvelope ? "card" : "envelope");
  const [status, setStatus] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const label = `${note.day}. decembar · ${NOTE_KIND_LABEL[note.kind]} · ${note.minutes} min`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  useEffect(() => {
    if (phase === "leaving") {
      const t = window.setTimeout(() => setPhase("card"), 380);
      return () => window.clearTimeout(t);
    }
    if (phase === "card") closeRef.current?.focus({ preventScroll: true });
  }, [phase]);

  const skip = () => phase === "envelope" && setPhase("card");

  const fileName = `ceduljica-${note.day}-decembar.png`;

  async function saveImage() {
    try {
      const blob = await renderNoteImage(note, text);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.append(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 2000);
      setStatus("Slika je sačuvana.");
    } catch {
      setStatus("Slika nije mogla da se sačuva.");
    }
  }

  async function share() {
    const shareText = `${note.title}\n${text}`;
    const url = window.location.href.split("?")[0];
    try {
      const blob = await renderNoteImage(note, text);
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: note.title, text: shareText });
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: note.title, text: shareText, url });
        return;
      }
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      setStatus("Tekst ceduljice je kopiran.");
    } catch (error) {
      if ((error as DOMException)?.name !== "AbortError") setStatus("Deljenje nije uspelo.");
    }
  }

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`Ceduljica za ${note.day}. decembar`}
      onClick={phase === "envelope" ? skip : undefined}
    >
      {phase !== "card" ? (
        <div className={styles.stage} aria-hidden="true">
          <div className={`${styles.envelope} ${phase === "leaving" ? styles.envelopeOut : ""}`}>
            <div className={styles.envBack} />
            <div
              className={styles.letter}
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget && phase === "envelope") setPhase("leaving");
              }}
            >
              <span className={styles.letterLabel}>{note.day}. decembar</span>
              <span className={styles.letterTitle}>{note.title}</span>
              <span className={styles.letterLines}>
                <span />
                <span style={{ width: "86%" }} />
                <span style={{ width: "64%" }} />
              </span>
            </div>
            <div className={styles.pocket} />
            <svg className={styles.pocketEdge} viewBox="0 0 100 66" preserveAspectRatio="none">
              <path d="M0 0 L50 37 L100 0" fill="none" stroke="#d9cbb3" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
              <path d="M0 66 L42 30 M100 66 L58 30" fill="none" stroke="#e2d4bd" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className={styles.flap} />
            <div className={styles.seal}>{note.day}</div>
          </div>
          <p className={styles.tapHint}>Dodirni da odmah pročitaš</p>
        </div>
      ) : (
        <div className={styles.sheet}>
          <article className={styles.card}>
            <span className={styles.cardSeal} aria-hidden="true">
              {note.day}
            </span>
            <span className={styles.cardLabel}>{label}</span>
            <h2 className={styles.cardTitle}>{note.title}</h2>
            <p className={styles.cardText}>{text}</p>
            {note.why ? (
              <div className={styles.cardWhy}>
                <span className={styles.cardLabel}>Zašto pomaže</span>
                <span>{note.why}</span>
              </div>
            ) : null}
            {note.kind === "gift" && ADVENT.giftPdfUrl ? (
              <a href={ADVENT.giftPdfUrl} download className={styles.btnDark}>
                <DownloadIcon color="#FBF6EC" />
                Preuzmi svesku (PDF)
              </a>
            ) : null}
          </article>

          <div className={styles.actions}>
            <button type="button" className={styles.btnPrimary} onClick={saveImage}>
              <DownloadIcon color="#2B0A0E" />
              Sačuvaj sliku
            </button>
            <button type="button" className={styles.btnGhost} onClick={share}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12" />
                <path d="M7 8l5-5 5 5" />
                <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
              </svg>
              Podeli
            </button>
          </div>
          <p className="m-0 min-h-5 text-center text-[13px] text-[#ead3c4]" role="status">
            {status}
          </p>
          <button ref={closeRef} type="button" className={`${styles.linkBtn} ${styles.afterCard}`} onClick={onClose}>
            Vrati ceduljicu u kalendar
          </button>
        </div>
      )}
    </div>
  );
}

function DownloadIcon({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}
