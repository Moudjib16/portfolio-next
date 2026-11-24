import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/400-italic.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "../styles/site.css";
import { profile } from "@/content/portfolio";

const description =
  "Abdelmoudjib Zerrougue, final-year AI & Data Science engineering student at ESTIN. Machine-learning models evaluated on held-out data, and the software and networks around them.";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description,
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: {
    type: "website",
    title: `${profile.name} | ${profile.role}`,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary", title: profile.name, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef1f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1520" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
