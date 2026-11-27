import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/albert-sans/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { profile } from "@/data/profile";

const title = `${profile.name}: security, networks, ML and web`;
const description =
  "Final-year AI & Data Science engineering student at ESTIN, Constantine. Firewall and IDS deployment, full-stack web apps and machine-learning models, with every repo linked.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name, url: profile.github }],
  openGraph: { type: "website", title, description, locale: "en_US" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#e7e9e3",
  colorScheme: "light",
};

/** Runs before paint: hide hero parts only when motion will reveal them. */
const motionFlag = `try{if(matchMedia("(prefers-reduced-motion: no-preference)").matches)document.documentElement.classList.add("motion")}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
