import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services & Prices",
  description:
    "Facials, HydraFacial, peels, microdermabrasion, lash and brow services with prices. Book online at Lumiere Wellness Center, Los Angeles.",
  alternates: { canonical: "/services" },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
