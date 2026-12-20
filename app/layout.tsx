import type { Metadata } from "next";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Devesh Gautam — Projects",
  description: "Personal portfolio of Devesh Gautam. Retro CRT / Macintosh-inspired interface with Projects and Blogs.",
  metadataBase: new URL("https://deveshgautam.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Devesh Gautam — Projects",
    description: "Personal portfolio of Devesh Gautam.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Devesh Gautam — Projects",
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
        {children}
      </body>
    </html>
  );
}
