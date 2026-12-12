import type { Metadata, Viewport } from "next";
import { Amiri, Aref_Ruqaa, Scheherazade_New, Tajawal, Cormorant_Garamond } from "next/font/google";
import { wedding, dateLabel } from "@/config/wedding";
import "./globals.css";

const display = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const thuluth = Aref_Ruqaa({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--font-thuluth", display: "swap" });
const quran   = Scheherazade_New({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--font-quran", display: "swap" });
const body    = Tajawal({ subsets: ["arabic", "latin"], weight: ["300", "400", "500"], variable: "--font-body", display: "swap" });
const latin   = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-latin", display: "swap" });

const title = `زفاف ${wedding.couple.groom} و${wedding.couple.bride}`;
const description = `${wedding.texts.description} — ${dateLabel} — ${wedding.venue.name}`;
const site = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  title,
  description,
  metadataBase: site ? new URL(site) : undefined,
  openGraph: { title, description, type: "website", locale: "ar_EG" },
  twitter: { card: "summary", title, description },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#F4EDE2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${display.variable} ${thuluth.variable} ${quran.variable} ${body.variable} ${latin.variable}`}>
      <head>
        <link rel="preload" as="image" href="/envelope-cover.jpg" />
        <link rel="preload" as="image" href="/bg-embossed.jpg" />
      </head>
      <body>
        <div className="bg-fixed-layer" aria-hidden="true">
          <img src="/bg-embossed.jpg" alt="" />
        </div>
        {children}
      </body>
    </html>
  );
}
