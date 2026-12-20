import type { Metadata } from "next";

import "@/styles/globals.css";

import { CRTTransitionProvider } from "@/components/CRTTransitionProvider";
import { CRTTransitionOverlay } from "@/components/CRTTransitionOverlay";

export const metadata: Metadata = {
  title: "Devesh Gautam — Home",
  description: "Personal portfolio of Devesh Gautam. Retro CRT / Macintosh-inspired interface.",
  metadataBase: new URL("https://deveshgautam.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Devesh Gautam — Home",
    description: "Personal portfolio of Devesh Gautam.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Devesh Gautam — Home",
    description: "Personal portfolio of Devesh Gautam.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body className="crt-overlay">
        <div className="crt-scanlines" aria-hidden="true" />
        <div className="crt-noise" aria-hidden="true" />
        <div className="crt-vignette" aria-hidden="true" />
        <CRTTransitionProvider>
          {children}
          <CRTTransitionOverlay />
        </CRTTransitionProvider>
      </body>
    </html>
  );
}
