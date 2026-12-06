import { setRequestLocale } from "next-intl/server";

import { HomePage } from "@/src/2-pages/home/home-page";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <HomePage />;
}
