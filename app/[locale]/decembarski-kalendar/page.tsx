import type { Metadata, Viewport } from "next";
import { setRequestLocale } from "next-intl/server";

import { AdventPage } from "@/src/2-pages/advent/advent-page";
import { redirect } from "@/src/i18n/navigation";
import { CONTACT } from "@/src/6-shared/config";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export const viewport: Viewport = {
  themeColor: "#5b1a22",
};

export const metadata: Metadata = {
  title: `Decembarske ceduljice — ${CONTACT.name}`,
  description:
    "Decembarski kalendar za klijente: svakog dana jedna ceduljica sa zahvalnošću, mini zadatkom ili porukom.",
  alternates: { canonical: "/sr/decembarski-kalendar/" },
  openGraph: {
    title: "Decembarske ceduljice",
    description: "Svakog dana u decembru otvori jednu ceduljicu.",
    url: "/sr/decembarski-kalendar/",
  },
};

export default async function Page({ params }: PageProps) {
  const { locale } = await params;

  // Sadržaj kalendara postoji samo na srpskom.
  if (locale !== "sr") {
    redirect({ href: "/decembarski-kalendar", locale: "sr" });
  }

  setRequestLocale(locale);

  return <AdventPage />;
}
