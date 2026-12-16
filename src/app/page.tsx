import SectionHeader from "@/components/SectionHeader";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main id="main" className="mx-auto max-w-[1000px] px-5 py-16">
      <SectionHeader command="Read" arg="about.md" heading="/about" />
      <p className="text-muted-foreground">{profile.identity.role}</p>
    </main>
  );
}
