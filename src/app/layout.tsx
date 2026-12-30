import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#111315" };
export const metadata: Metadata = { metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000") };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
