import type { Metadata, Viewport } from "next";
import { Big_Shoulders_Display, Instrument_Sans } from "next/font/google";
import "./globals.css";

// Geist Mono is self-hosted via @font-face in globals.css (see /public/fonts) —
// it isn't in next/font/google's manifest on this Next version.
const display = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://360.arecasteel.com"),
  title: "Areca 360 — AI-native operating system for steel",
  description:
    "An AI-native operating system for steel trading & processing. One Claude layer powers its documents, its agents, and its credit decisions. Live in production.",
  keywords: [
    "Areca 360",
    "steel ERP",
    "AI-native ERP",
    "Claude",
    "CreditSense",
    "steel trading",
    "steel processing",
  ],
  authors: [{ name: "Ujjwal Kejriwal" }],
  openGraph: {
    title: "Areca 360 — AI-native operating system for steel",
    description:
      "One Claude layer powers its documents, its agents, and its credit decisions. Live in production at a real steel service centre.",
    url: "https://360.arecasteel.com",
    siteName: "Areca 360",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Areca 360 — AI-native operating system for steel",
    description:
      "One Claude layer powers its documents, its agents, and its credit decisions. Live in production at a real steel service centre.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e192a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-micro focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
