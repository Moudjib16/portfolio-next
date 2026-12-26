import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { profile } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const title = `${profile.name} — Security, Network Infrastructure & Systems`;
const description =
  "Engineering portfolio of Abdelmoudjib Zerrougue. Network defense, Linux infrastructure, TLS/PKI, Go networking tools, and reliable production systems.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: {
    type: "website",
    url: profile.siteUrl,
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
  url: profile.siteUrl,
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
    "Linux Infrastructure",
    "pfSense",
    "Suricata",
    "TLS / PKI",
    "Go",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
  ],
};

export const viewport: Viewport = {
  themeColor: "#191724",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("omarchy-theme");if(t==="rose-pine"||t==="mocha"||t==="tokyo"){document.documentElement.dataset.theme=t;}}catch(e){}`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
