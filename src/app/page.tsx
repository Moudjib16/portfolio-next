import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Areas from "@/components/Areas";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Areas />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer builtWith="Built with Next.js and GSAP" />
      <Motion />
    </>
  );
}
