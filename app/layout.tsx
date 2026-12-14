import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteLayout } from "@/components/site-layout";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: {
    default: site.searchTitle,
    template: "%s | Swake Freedivers Siquijor",
  },
  description: site.searchDescription,
  keywords: [
    "freediving Siquijor",
    "freediving Philippines",
    "Siquijor freediving",
    "intro to freediving Siquijor",
    "line training Siquijor",
    "fundive Siquijor",
    "local freedive shop Siquijor",
    "local freediving center Siquijor",
    "guided fundive Siquijor",
    "freedive Siquijor",
    "discover freediving Siquijor",
    "freedive certification",
    "Molchanovs certification Siquijor",
    "freediving certification Siquijor",
    "learn freediving Siquijor",
    "local freediving Siquijor",
    "local freediver Siquijor",
  ],
  alternates: {
    canonical: "/",
  },
  // Google Search Console ownership check (HTML tag method). Keep this, or
  // Search Console loses access to the site.
  verification: {
    google: "TBcHRDZZh04Kl4jePBarTt90ri1DlEC5I-4Ab1Xqo0w",
  },
  openGraph: {
    type: "website",
    url: site.baseUrl,
    siteName: site.name,
    title: site.searchTitle,
    description: site.tagline,
    locale: "en_PH",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Swake Freedivers Siquijor – Freediving in Siquijor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.searchTitle,
    description: site.tagline,
    images: ["/og-image.jpg"],
  },
};

// Montserrat for headings (matches the logo), Inter for body text.
const display = Montserrat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ocean-950">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
