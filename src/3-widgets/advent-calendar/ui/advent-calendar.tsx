"use client";

import { useCallback, useEffect, useState } from "react";

import { ADVENT_NOTES, ADVENT_WEEKS, GIFT_TEXT_WITH_PDF, type AdventNote } from "@/src/5-entities/advent-note";
import { ADVENT } from "@/src/6-shared/config";

import { AFTER_ADVENT, BEFORE_ADVENT, useAdventDay } from "../model/use-advent-day";
import { useOpenedDays } from "../model/use-opened-days";
import styles from "./advent.module.css";
import { HardDaysSheet } from "./hard-days-sheet";
import { NoteReveal } from "./note-reveal";

type View = { kind: "none" } | { kind: "note"; day: number; skipEnvelope: boolean } | { kind: "hard" };

function noteText(note: AdventNote) {
  return note.kind === "gift" && ADVENT.giftPdfUrl ? GIFT_TEXT_WITH_PDF : note.text;
}

export function AdventCalendar() {
  const today = useAdventDay();
  const { opened, markOpened } = useOpenedDays();
  const [view, setView] = useState<View>({ kind: "none" });
  const [toast, setToast] = useState<{ text: string; day: number } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  const close = useCallback(() => setView({ kind: "none" }), []);

  const openToday = () => {
    if (today === null || today < 1 || today > 31) return;
    setView({ kind: "note", day: today, skipEnvelope: false });
    markOpened(today);
  };

  const explain = (day: number) => {
    if (today === null) return;
    const text =
      day > today
        ? `Ova ceduljica se otvara ${day}. decembra. Dođi tada.`
        : opened.has(day)
          ? `Ceduljica od ${day}. decembra je pročitana. Svaka se otvara samo svog dana.`
          : `Ceduljica od ${day}. decembra je prošla. Današnja te čeka.`;
    setToast({ text, day });
  };

  const week = today ? ADVENT_WEEKS.find((w) => today >= w.from && today <= w.to) : undefined;
  const subtitle =
    today === BEFORE_ADVENT
      ? "Kalendar se otvara 1. decembra. Vidimo se tada."
      : today === AFTER_ADVENT
        ? "Decembar je za nama. Hvala ti što si dolazio/la."
        : "Svakog dana otvori jednu. Svaka ceduljica se otvara samo svog dana, zato dođi i sutra.";

  // Ako je ponoć prošla dok je ceduljica bila otvorena, ona se sama zatvara.
  const openNote = view.kind === "note" && view.day === today ? ADVENT_NOTES[view.day - 1] : null;

  return (
    <>
      <div className="relative mx-auto flex w-full max-w-[460px] flex-col gap-5 px-5 pt-[84px] pb-8">
        <header className="flex flex-col items-center gap-2 text-center">
          <p className="m-0 text-[12px] font-medium tracking-[2px] text-[#e3b25b] uppercase">
            Decembar {ADVENT.year}.
          </p>
          <h1 className="m-0 font-serif text-[clamp(38px,10vw,46px)] leading-[1.02] font-normal">
            Decembarske <em className="text-[#e3b25b]">ceduljice</em>
          </h1>
          <p className="m-0 max-w-[320px] text-[15px] leading-normal text-[#ead3c4]">{subtitle}</p>
          {week ? (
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
              opened={opened.has(note.day)}
              shake={toast?.day === note.day}
              onOpen={openToday}
              onExplain={explain}
            />
          ))}
        </div>

        <ul className="m-0 flex list-none flex-wrap justify-center gap-x-4 gap-y-1 p-0 text-[12px] text-[#ead3c4]">
          <li className="flex items-center gap-1.5">
            <span className="inline-block size-2.5 rounded-sm bg-[#e3b25b]" aria-hidden="true" /> danas
          </li>
          <li className="flex items-center gap-1.5">
            <span className="inline-block size-2.5 rounded-sm bg-[#fbf6ec]" aria-hidden="true" /> pročitano
          </li>
          <li className="flex items-center gap-1.5">
            <span className="inline-block size-2.5 rounded-sm border border-dashed border-[#ead3c4]/60" aria-hidden="true" /> propušteno
          </li>
          <li className="flex items-center gap-1.5">
            <span className="inline-block size-2.5 rounded-sm border border-[#e3b25b]/50" aria-hidden="true" /> uskoro
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setView({ kind: "hard" })}
          className="mt-2 h-11 self-center rounded-full border border-[#f6ebdd]/40 bg-transparent px-[18px] text-[14px] text-[#f6ebdd] hover:bg-white/5"
        >
          Praznici su mi teški
        </button>
      </div>

      {openNote && view.kind === "note" ? (
        <NoteReveal note={openNote} text={noteText(openNote)} skipEnvelope={view.skipEnvelope} onClose={close} />
      ) : null}
      {view.kind === "hard" ? <HardDaysSheet onClose={close} /> : null}
      {toast ? (
        <div className={styles.toast} role="status">
          {toast.text}
        </div>
      ) : null}
    </>
  );
}

type DayTileProps = {
  note: AdventNote;
  today: number | null;
  opened: boolean;
  shake: boolean;
  onOpen: () => void;
  onExplain: (day: number) => void;
};

function DayTile({ note, today, opened, shake, onOpen, onExplain }: DayTileProps) {
  const { day, special } = note;
  const wide = day === 31 ? styles.tileWide : "";
  const shakeCls = shake ? styles.tileShake : "";

  // Pre hidratacije (i bez JavaScript-a) sva polja su zatvorena.
  const state = today === null || day > today ? "locked" : day === today ? "today" : opened ? "opened" : "missed";

  if (state === "today") {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Otvori današnju ceduljicu, ${day}. decembar`}
        className={`${styles.tile} ${styles.tileToday} ${opened ? styles.tileTodayOpened : ""} ${wide}`}
      >
        <span className={`${styles.todaySeal} font-serif`}>{day}</span>
      </button>
    );
  }

  const cls = {
    locked: styles.tileLocked,
    opened: styles.tileOpened,
    missed: styles.tileMissed,
  }[state];
  const aria = {
    locked: `${day}. decembar, otvara se tog dana`,
    opened: `${day}. decembar, pročitano`,
    missed: `${day}. decembar, prošlo`,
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
      {special ? <Star color={state === "opened" ? "#C9972E" : "#E3B25B"} /> : null}
      {state === "opened" ? (
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" className="absolute bottom-1.5 left-1.5" fill="none" stroke="#8e2b36" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      ) : null}
    </button>
  );
}

function Star({ color }: { color: string }) {
  return (
    <svg aria-hidden="true" width="11" height="11" viewBox="0 0 24 24" className={styles.star}>
      <path d="M12 2l2.6 6.9 7.4.4-5.8 4.6 2 7.1-6.2-4.1-6.2 4.1 2-7.1-5.8-4.6 7.4-.4z" fill={color} />
    </svg>
  );
}
