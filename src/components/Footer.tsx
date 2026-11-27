import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-on-deep/15 bg-deep text-on-deep/60">
      <div className="wrap flex flex-col gap-2 py-6 text-small md:flex-row md:items-center md:justify-between">
        <p>
          © {profile.year} {profile.name}. Built with Next.js, Tailwind and GSAP;{" "}
          <a href="https://github.com/Moudjib16/portfolio-next" target="_blank" rel="noreferrer" className="underline hover:text-on-deep">
            source on GitHub
          </a>
          .
        </p>
        <p>Chest X-ray image: Kermany et al., Chest X-Ray Images (Pneumonia), CC BY 4.0.</p>
      </div>
    </footer>
  );
}
