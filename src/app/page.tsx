import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import OffTheClock from "@/components/OffTheClock";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PointerGlow from "@/components/PointerGlow";
import PageScroll from "@/components/PageScroll";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link rounded-[2px] bg-ink px-4 py-3 text-small font-medium text-film">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <OffTheClock />
        <Contact />
      </main>
      <Footer />
      <PointerGlow />
      <PageScroll />
    </>
  );
}
