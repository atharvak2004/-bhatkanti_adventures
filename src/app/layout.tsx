import type { Metadata, Viewport } from "next";
import { Manrope, Oswald, Permanent_Marker, Yatra_One } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollRefresh from "@/components/ScrollRefresh";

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
  title: {
    default: "Bhatkanti Adventures · Trek the Sahyadris",
    template: "%s · Bhatkanti Adventures",
  },
  description:
    "Bhatkanti Adventures is a trekking community exploring the forts, ridges and forests of the Sahyadris. Night treks, monsoon trails and weekend camping.",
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
