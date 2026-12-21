import type { Metadata, Viewport } from "next";
import { Baskervville, Epilogue } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const epilogue = Epilogue({ subsets: ["latin"], variable: "--font-epilogue" });

const baskervville = Baskervville({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-baskervville",
});

export const metadata: Metadata = {
  title: `${site.name} | Unofficial website concept`,
  description: site.disclaimer,
  // A private presentation: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f8f4e9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${epilogue.variable} ${baskervville.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Scroll reveals start hidden; show everything if scripts are off. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-intro]{display:none}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
