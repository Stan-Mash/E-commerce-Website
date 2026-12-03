import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Description Guide",
  robots: { index: false, follow: false },
};

export default function ProductDescriptionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
