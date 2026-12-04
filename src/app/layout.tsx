import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { CONTACT } from "@/constants/contact";
import { IMAGES } from "@/constants/images";

const SITE_URL = "https://lumierewellnesscenter.com";
const DESCRIPTION =
  "Personalized facials and skin treatments in Los Angeles. Book your session at Lumiere Wellness Center.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lumiere Wellness Center — Facials in Los Angeles",
    template: "%s · Lumiere Wellness Center",
  },
  description: DESCRIPTION,
  keywords: [
    "Lumiere Wellness Center",
    "facials Los Angeles",
    "skin studio Los Angeles",
    "HydraFacial Los Angeles",
    "facial treatments",
    "skincare",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: CONTACT.name,
    title: "Lumiere Wellness Center — Facials in Los Angeles",
    description: DESCRIPTION,
    images: [IMAGES.hero],
    locale: "en_US",
    alternateLocale: ["es_US"],
  },
};

// Structured data so Google can show name, address and phone (NAP) correctly.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${SITE_URL}/#business`,
  name: CONTACT.name,
  url: SITE_URL,
  image: IMAGES.hero,
  telephone: "+1-645-333-2800",
  email: CONTACT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.addressLine1,
    addressLocality: CONTACT.city,
    addressRegion: CONTACT.region,
    postalCode: CONTACT.postalCode,
    addressCountry: "US",
  },
  hasMap: CONTACT.mapsUrl,
  sameAs: [CONTACT.instagram],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
