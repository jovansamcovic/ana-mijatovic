"use client";

import { useSyncExternalStore } from "react";

import { ADVENT } from "@/src/6-shared/config";

/** Pre decembra. */
export const BEFORE_ADVENT = 0;
/** Posle 31. decembra. */
export const AFTER_ADVENT = 32;

function computeAdventDay(): number {
  // Samo u razvoju: /sr/decembarski-kalendar?danas=12 simulira 12. decembar.
  if (process.env.NODE_ENV !== "production") {
    const forced = Number(new URLSearchParams(window.location.search).get("danas"));
    if (Number.isInteger(forced) && forced >= 0 && forced <= AFTER_ADVENT) return forced;
  }

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: ADVENT.timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const year = get("year");
  const month = get("month");
  const day = get("day");

  if (year < ADVENT.year || (year === ADVENT.year && month < 12)) return BEFORE_ADVENT;
  if (year > ADVENT.year) return AFTER_ADVENT;
  return day;
}

function subscribe(onChange: () => void) {
  // Kalendar ostaje otvoren preko ponoći → proveravamo datum svakog minuta.
  const timer = window.setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/**
 * Današnji dan decembra po vremenu u Srbiji (1–31), BEFORE_ADVENT ili AFTER_ADVENT.
 * Na serveru vraća null, da statički HTML ne bi „zaključao“ pogrešan dan.
 */
export function useAdventDay(): number | null {
  return useSyncExternalStore(subscribe, computeAdventDay, () => null);
}
