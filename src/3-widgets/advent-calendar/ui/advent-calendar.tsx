"use client";

import { useCallback, useEffect, useState } from "react";

import { ADVENT_NOTES, ADVENT_WEEKS, GIFT_TEXT_WITH_PDF, type AdventNote } from "@/src/5-entities/advent-note";
import { ADVENT } from "@/src/6-shared/config";

import { AFTER_ADVENT, BEFORE_ADVENT, formatCountdown, useAdventDay, useSecondsToNextDay } from "../model/use-advent-day";
import { useOpenedDays } from "../model/use-opened-days";
import styles from "./advent.module.css";
import { NoteReveal } from "./note-reveal";

function noteText(note: AdventNote) {
  return note.kind === "gift" && ADVENT.giftPdfUrl ? GIFT_TEXT_WITH_PDF : note.text;
}

export function AdventCalendar() {
  const today = useAdventDay();
  const { opened, markOpened } = useOpenedDays();
  /** Dan čija je ceduljica trenutno otvorena na ekranu. */
  const [reading, setReading] = useState<number | null>(null);
  const [toast, setToast] = useState<{ text: string; day: number } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const close = useCallback(() => setReading(null), []);

  const inAdvent = today !== null && today >= 1 && today <= 31;
  const todayOpened = inAdvent && opened.has(today);

  const openToday = () => {
    if (!inAdvent || todayOpened) return;
    // Beleži se odmah: ceduljica se otvara samo jednom, i posle osvežavanja stranice.
    markOpened(today);
    setReading(today);
  };

  const explain = (day: number) => {
    if (today === null) return;
    const text =
      day > today
        ? day === today + 1 && todayOpened
          ? "Sledeća ceduljica stiže u ponoć."
          : `Ova ceduljica se otvara ${day}. decembra.`
        : day === today
          ? "Današnju ceduljicu si već otvorio/la. Sledeća stiže u ponoć."
          : "Ovaj dan je prošao. Svaka ceduljica se otvara samo svog dana.";
    setToast({ text, day });
  };

  const week = inAdvent ? ADVENT_WEEKS.find((w) => today >= w.from && today <= w.to) : undefined;
  const subtitle =
    today === BEFORE_ADVENT
      ? "Kalendar se otvara 1. decembra. Vidimo se tada."
      : today === AFTER_ADVENT
        ? "Decembar je za nama. Hvala ti što si dolazio/la."
        : todayOpened
          ? today === 31
            ? "Ovo je bila poslednja ceduljica. Srećna 2027!"
            : "Današnja ceduljica je pročitana. Vidimo se sutra."
          : "Svakog dana jedna ceduljica, samo tog dana. Tvoja današnja te čeka.";

  // Ako je ponoć prošla dok je ceduljica bila otvorena, ona se sama zatvara.
  const openNote = reading !== null && reading === today ? ADVENT_NOTES[reading - 1] : null;

  return (
    <>
      <div className="relative mx-auto flex w-full max-w-[460px] flex-col gap-6 px-5 pt-[84px] pb-8">
        <header className="flex flex-col items-center gap-2 text-center">
          <p className="m-0 text-[12px] font-medium tracking-[2px] text-[#e3b25b] uppercase">
            Decembar {ADVENT.year}.
          </p>
          <h1 className="m-0 font-serif text-[clamp(38px,10vw,46px)] leading-[1.02] font-normal">
            Decembarske <em className="text-[#e3b25b]">ceduljice</em>
          </h1>
          <p className="m-0 max-w-[320px] text-[15px] leading-normal text-[#ead3c4]">{subtitle}</p>
          {todayOpened && today < 31 ? <HeaderCountdown /> : null}
          {week && !todayOpened ? (
            <p className="m-0 mt-1 rounded-full border border-[#e3b25b]/40 px-3.5 py-1 text-[13px] text-[#f6ebdd]">
              <span className="font-serif text-[16px] italic">{week.name}</span>
              <span className="text-[#ead3c4]"> · {week.sub}</span>
            </p>
          ) : null}
        </header>

        <div className={styles.grid} aria-busy={today === null}>
          {ADVENT_NOTES.map((note) => (
            <DayTile
              key={note.day}
              note={note}
              today={today}
              todayOpened={todayOpened}
              shake={toast?.day === note.day}
              onOpen={openToday}
              onExplain={explain}
            />
          ))}
        </div>
      </div>

      {openNote ? <NoteReveal note={openNote} text={noteText(openNote)} onClose={close} /> : null}
      {toast ? (
        <div className={styles.toast} role="status">
          {toast.text}
        </div>
      ) : null}
    </>
  );
}

function HeaderCountdown() {
  const seconds = useSecondsToNextDay();
  if (seconds === null) return null;
  return (
    <div className={styles.countdown} role="timer" aria-label="Vreme do sledeće ceduljice">
      <span className={styles.countdownLabel}>Sledeća ceduljica za</span>
      <span className={`${styles.countdownValue} ${styles.tick}`}>{formatCountdown(seconds)}</span>
    </div>
  );
}

function NextTimer() {
  const seconds = useSecondsToNextDay();
  return (
    <span className={`${styles.nextTimer} ${styles.tick}`}>
      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2h12M6 22h12M7 2c0 5 10 6 10 10S7 17 7 22M17 2c0 5-10 6-10 10s10 5 10 10" />
      </svg>
      {seconds === null ? "--:--" : formatCountdown(seconds, false)}
    </span>
  );
}

type DayTileProps = {
  note: AdventNote;
  today: number | null;
  todayOpened: boolean;
  shake: boolean;
  onOpen: () => void;
  onExplain: (day: number) => void;
};

function DayTile({ note, today, todayOpened, shake, onOpen, onExplain }: DayTileProps) {
  const { day, special } = note;
  const wide = day === 31 ? styles.tileWide : "";
  const shakeCls = shake ? styles.tileShake : "";

  // Pre hidratacije (i bez JavaScript-a) sva polja su zaključana.
  const state =
    today === null || day > today
      ? day === (today ?? 0) + 1 && todayOpened
        ? "next"
        : "locked"
      : day === today && !todayOpened
        ? "gift"
        : "past";

  if (state === "gift") {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Otvori današnju ceduljicu, ${day}. decembar`}
        className={`${styles.tile} ${styles.tileGift} ${wide}`}
      >
        <span className={styles.ribbonV} />
        <span className={styles.ribbonH} />
        <svg aria-hidden="true" width="34" height="18" viewBox="0 0 34 18" className={styles.bow}>
          <path d="M17 15 C 9 2, 1 4, 4 11 C 6 16, 13 15, 17 15 Z" fill="#B23A48" />
          <path d="M17 15 C 25 2, 33 4, 30 11 C 28 16, 21 15, 17 15 Z" fill="#B23A48" />
          <circle cx="17" cy="14" r="3.5" fill="#8E2B36" />
        </svg>
        <span className={styles.giftTag}>{day}</span>
      </button>
    );
  }

  const cls = { locked: styles.tileLocked, next: styles.tileNext, past: styles.tilePast }[state];
  const aria = {
    locked: `${day}. decembar, zaključano`,
    next: `${day}. decembar, otvara se u ponoć`,
    past: `${day}. decembar, prošlo`,
  }[state];

  return (
    <button
      type="button"
      aria-disabled="true"
      aria-label={aria}
      onClick={() => onExplain(day)}
      className={`${styles.tile} ${cls} ${wide} ${shakeCls}`}
    >
      <span className={styles.num}>{day}</span>
      {state === "next" ? <NextTimer /> : null}
      {special && state !== "next" ? <Star /> : null}
    </button>
  );
}

function Star() {
  return (
    <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" className={styles.star}>
      <path d="M12 2l2.6 6.9 7.4.4-5.8 4.6 2 7.1-6.2-4.1-6.2 4.1 2-7.1-5.8-4.6 7.4-.4z" fill="rgba(227,178,91,.55)" />
    </svg>
  );
}
