export type AdventNoteKind = "gratitude" | "body" | "connect" | "message" | "task" | "gift";

export type AdventNote = {
  day: number;
  kind: AdventNoteKind;
  /** Da li je za zadatak potrebna olovka i papir. */
  pen: boolean;
  minutes: number;
  title: string;
  text: string;
  /** „Zašto pomaže“ — prazno za poruke. */
  why: string;
  /** Posebni dani (21. i 31.) dobijaju zvezdicu. */
  special: boolean;
};

export type AdventWeek = {
  name: string;
  sub: string;
  from: number;
  to: number;
};
