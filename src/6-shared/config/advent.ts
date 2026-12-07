/**
 * Decembarski kalendar (/sr/decembarski-kalendar).
 * Ceduljica se može otvoriti samo na svoj dan, po vremenu u Srbiji.
 */
export const ADVENT = {
  year: 2026,
  timeZone: "Europe/Belgrade",
  /**
   * PDF poklon za 31. decembar (npr. "/sveska-2027.pdf" u public/).
   * Dok je prazno, 31. decembra se prikazuje poruka bez dugmeta za preuzimanje.
   */
  giftPdfUrl: "",
} as const;
