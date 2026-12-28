import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: profile.name,
  description: profile.role,
};

// Apply a saved preference before paint. Only the root attribute may differ.
const initializeTheme = `try {
  if (localStorage.getItem("theme") === "light")
    document.documentElement.dataset.theme = "light";
} catch {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
