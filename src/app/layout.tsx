import type { Metadata, Viewport } from "next";
import { Manrope, Oswald, Permanent_Marker, Yatra_One } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollRefresh from "@/components/ScrollRefresh";
import { site } from "@/lib/site";
import { shareImage, siteKeywords } from "@/lib/seo";

// Fonts picked to match the Bhatkanti badge: condensed headings, brush lettering, bold Devanagari.
const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const marker = Permanent_Marker({
  variable: "--font-marker",
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const yatra = Yatra_One({
  variable: "--font-yatra",
  weight: "400",
  subsets: ["devanagari", "latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: {
    default: "Bhatkanti Adventures · Treks near Pune & Mumbai in the Sahyadris",
    template: "%s · Bhatkanti Adventures",
  },
  description:
    "Weekend treks, night treks and fort camping near Pune and Mumbai. Bhatkanti Adventures is a Pune trekking group exploring the forts and peaks of the Sahyadris.",
  keywords: siteKeywords,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    title: "Bhatkanti Adventures · Treks near Pune & Mumbai",
    description: "Weekend treks, night treks and fort camping in the Sahyadris, with pickups from Pune and Mumbai.",
    images: [{ url: shareImage.file, alt: shareImage.alt, width: shareImage.w, height: shareImage.h }],
  },
  twitter: { card: "summary_large_image", images: [{ url: shareImage.file, alt: shareImage.alt }] },
};

export const viewport: Viewport = {
  themeColor: "#0c0a09",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${marker.variable} ${manrope.variable} ${yatra.variable} antialiased`}
    >
      <body className="grain font-sans">
        <Nav />
        {children}
        <Footer />
        <ScrollRefresh />
      </body>
    </html>
  );
}
