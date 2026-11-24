import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Systems from "@/components/Systems";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Work />
      <Systems />
      <Contact />
    </main>
  );
}
