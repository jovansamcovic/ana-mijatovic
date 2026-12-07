"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

import { ADVENT } from "@/src/6-shared/config";

const KEY = `decembarske-ceduljice-${ADVENT.year}`;
const EVENT = "advent-opened-change";

function read(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

/** Dani čije je ceduljice korisnik otvorio (čuva se samo u njegovom pregledaču). */
export function useOpenedDays() {
  const raw = useSyncExternalStore(subscribe, read, () => "");

  const opened = useMemo(() => {
    try {
      const list = JSON.parse(raw || "[]");
      return new Set<number>(Array.isArray(list) ? list.filter(Number.isInteger) : []);
    } catch {
      return new Set<number>();
    }
  }, [raw]);

  const markOpened = useCallback(
    (day: number) => {
      if (opened.has(day)) return;
      try {
        window.localStorage.setItem(KEY, JSON.stringify([...opened, day].sort((a, b) => a - b)));
      } catch {
        // Privatni režim ili pun storage: kalendar radi i bez pamćenja.
      }
      window.dispatchEvent(new Event(EVENT));
    },
    [opened],
  );

  return { opened, markOpened };
}
