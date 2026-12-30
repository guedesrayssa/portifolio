import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./base.css";
import "./filigree.css";
import "./simulations.css";

const literary = localFont({
  variable: "--font-literary",
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
});
const tech = localFont({ variable: "--tech", src: "./fonts/Tektur-Medium.woff2", weight: "500" });
const mono = localFont({ variable: "--mono", src: "./fonts/DMMono-Regular.woff2" });
const body = localFont({
  variable: "--font-body",
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
});

const title = "Rayssa Guedes | Software & AI Engineer";
const description =
  "Portfolio of Rayssa Guedes, a software and AI engineer building applications that connect data, models and useful interfaces.";
// NEXT_PUBLIC_SITE_URL wins; otherwise Vercel supplies the deployment host.
const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const metadata: Metadata = {
  title,
  description,
  applicationName: "Portfólio de Rayssa Guedes",
  authors: [{ name: "Rayssa Guedes" }],
  creator: "Rayssa Guedes",
  keywords: [
    "Rayssa Guedes",
    "Software Engineer",
    "AI Engineer",
    "Engenheira de Software",
    "Python",
    "React",
    "Next.js",
    "Ciência da Computação",
  ],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "pt_BR",
    title,
    description,
    siteName: "Rayssa Guedes",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/handshake.jpg" fetchPriority="high" />
        <link rel="preload" as="image" href="/rayssa-script.webp" />
      </head>
      <body className={`${tech.variable} ${mono.variable} ${body.variable} ${literary.variable}`}>
        {children}
      </body>
    </html>
  );
}
