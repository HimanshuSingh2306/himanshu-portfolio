import type { Metadata } from "next";
import type { ReactNode } from "react";
import { seo } from "@/content/seo";
import localFont from "next/font/local";
import "./globals.css";

const Manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--manrope",
  display: "swap",
});

const IBMPlexMono = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  weight: "400",
  variable: "--plex-mono",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: seo.home.title,
  description: seo.home.description,
  authors: [{ name: seo.name }],
  robots: seo.robots,
};

// Apply a saved preference before paint. Only the root attribute may differ.
const initializeTheme = `try {
  if (localStorage.getItem("theme") === "light")
    document.documentElement.dataset.theme = "light";
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${Manrope.variable} ${IBMPlexMono.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
