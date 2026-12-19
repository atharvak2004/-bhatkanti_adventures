import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ContactContent from "@/components/pages/ContactContent";

export const metadata: Metadata = pageMeta({
  title: "Contact & Trek Booking",
  description:
    "Book a trek, plan a private group trek near Pune or Mumbai, or read answers to common questions about our treks.",
  path: "/contact",
  keywords: ["trek booking pune", "private group trek near pune", "trekking group in pune"],
});

export default function ContactPage() {
  return <ContactContent />;
}
