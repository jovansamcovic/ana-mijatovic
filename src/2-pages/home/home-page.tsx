import { FeelingsSelector } from "@/src/3-widgets/feelings";
import { Hero } from "@/src/3-widgets/hero";
import { Faq } from "@/src/4-features/faq";
import { FirstSession } from "@/src/4-features/first-session";
import { Footer } from "@/src/4-features/footer";
import { Header } from "@/src/4-features/header";
import { RelationshipBand } from "@/src/4-features/relationship-band";
import { YouAndMe } from "@/src/4-features/you-and-me";

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeelingsSelector />
        <YouAndMe />
        <RelationshipBand />
        <FirstSession />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
