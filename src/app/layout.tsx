import type { Metadata, Viewport } from "next";
import "@fontsource-variable/unbounded/wght.css";
import "@fontsource-variable/manrope/wght.css";
import "../styles/site.css";
import { profile } from "@/content/portfolio";

const title = `${profile.name}, ${profile.role}`;
const description =
  "Abdelmoudjib Zerrougue, final-year engineering student at ESTIN in Constantine. Web applications, machine-learning models and secure networks.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: profile.name, url: profile.links.github }],
  openGraph: { type: "website", title, description, locale: "en_US" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#120f2e",
  colorScheme: "dark",
};

/** Runs before paint: hide hero parts only when motion will reveal them. */
const motionFlag = `if (matchMedia("(prefers-reduced-motion: no-preference)").matches) document.documentElement.classList.add("motion");`;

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
