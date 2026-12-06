import { FeelingsSelector } from "@/src/3-widgets/feelings";
import { Hero } from "@/src/3-widgets/hero";
import { AboutAna } from "@/src/4-features/about-ana";
import { Faq } from "@/src/4-features/faq";
import { FirstSession } from "@/src/4-features/first-session";
import { Footer } from "@/src/4-features/footer";
import { Header } from "@/src/4-features/header";
import { Method } from "@/src/4-features/method";
import { Office } from "@/src/4-features/office";
import { Process } from "@/src/4-features/process";
import { RelationshipBand } from "@/src/4-features/relationship-band";
import { YouAndMe } from "@/src/4-features/you-and-me";

export function HomePage() {
  return (
    <>
      <Header />
      <main id="sadrzaj">
        <Hero />
        <FeelingsSelector />
        <AboutAna />
        <Process />
        <YouAndMe />
        <RelationshipBand />
        <Method />
        <Office />
        <Faq />
        <FirstSession />
      </main>
      <Footer />
    </>
  );
}
