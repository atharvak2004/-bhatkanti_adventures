import type { Metadata } from "next";
import ContactContent from "@/components/pages/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ask about a trek, plan a private group outing, or read our FAQ.",
};

export default function ContactPage() {
  return <ContactContent />;
}
