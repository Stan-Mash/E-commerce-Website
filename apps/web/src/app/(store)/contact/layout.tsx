import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Elite Style Co. Email, WhatsApp, or call us. Visit us in store at Shop 35, Stanbank House, Moi Avenue, Nairobi CBD.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
