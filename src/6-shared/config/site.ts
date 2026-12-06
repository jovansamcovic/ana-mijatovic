export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.psihoterapija-kg.rs";

/**
 * Link ka online zakazivanju (npr. Cal.com događaj sa uključenim
 * "Requires confirmation", da terapeutkinja odobrava svaki zahtev).
 * Ako nije postavljen, dugme za online zakazivanje se ne prikazuje.
 */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

export const CONTACT = {
  name: "Dr Ana Mijatović",
  phoneDisplay: "063 386 497",
  phoneIntl: "+381 63 386 497",
  phoneHref: "tel:+38163386497",
  viberHref: "viber://chat?number=%2B38163386497",
  whatsappHref: "https://wa.me/38163386497",
  email: "psihoterapija.drana@gmail.com",
  street: "Branislava Nušića 8/1",
  city: "34000 Kragujevac",
  instagram: "https://www.instagram.com/psihoterapija_kg",
  facebook: "https://www.facebook.com/psihoterapijakragujevac",
} as const;
