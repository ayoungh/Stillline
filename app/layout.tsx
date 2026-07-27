import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteContent } from "@/content/site";
import "./globals.css";

const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.siteUrl),
  title: {
    default: "Stillline — Own your attention",
    template: "%s · Stillline",
  },
  description: siteContent.brand.description,
  keywords: [
    "Next.js template",
    "Tailwind CSS",
    "landing page",
    "digital wellbeing",
    "open source",
  ],
  authors: [{ name: "Stillline contributors" }],
  creator: "Stillline contributors",
  openGraph: {
    title: "Stillline — Own your attention",
    description: siteContent.brand.description,
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stillline — Own your attention",
    description: siteContent.brand.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
