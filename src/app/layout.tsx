import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/albert-sans/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { profile } from "@/data/profile";

const siteUrl = "https://portfolio-moudjib16.vercel.app";
const title = `${profile.name}: security, networks, ML, web & mobile`;
const description =
  "Final-year AI & Data Science engineering student at ESTIN, Constantine. Firewall and IDS deployment, full-stack web apps, ML/RL models, and offline-first Android software, with every repo linked.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.linkedin],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Constantine",
    addressCountry: "DZ",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "École Supérieure en Sciences et Technologies de l'Informatique et du Numérique (ESTIN)",
  },
  knowsAbout: [
    "Network Security",
    "pfSense",
    "Suricata",
    "Machine Learning",
    "Deep Learning",
    "Reinforcement Learning",
    "Next.js",
    "TypeScript",
    "Go",
    "Kotlin",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e7e9e3" },
    { media: "(prefers-color-scheme: dark)", color: "#141a23" },
  ],
};

/**
 * Runs before paint:
 * - the theme: the stored choice, otherwise the system setting;
 * - the motion flag: hero parts start hidden only when motion will reveal them.
 */
const boot = `(function(){var d=document.documentElement,s=null;try{s=localStorage.getItem("theme")}catch(e){}
if(s!=="light"&&s!=="dark"){s=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}
d.dataset.theme=s;
try{if(matchMedia("(prefers-reduced-motion: no-preference)").matches)d.classList.add("motion")}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
