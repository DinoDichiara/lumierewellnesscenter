// Single source of truth for the studio's contact details (NAP: Name, Address, Phone).
// Keep this identical to the Google Business Profile, Instagram bio and any directory
// listing — search engines compare these character by character.

const street = "611 N Virgil Ave";
const unit = "Unit 406";
const city = "Los Angeles";
const region = "CA";
const postalCode = "90004";

const phoneE164 = "+16453332800";

export const CONTACT = {
  name: "Lumiere Wellness Center",

  // Address — USPS style: street line, then "City, ST ZIP".
  street,
  unit,
  city,
  region,
  postalCode,
  addressLine1: `${street}, ${unit}`,
  addressLine2: `${city}, ${region} ${postalCode}`,
  addressOneLine: `${street}, ${unit}, ${city}, ${region} ${postalCode}`,

  // Phone — dial with E.164, display in US national format.
  phoneE164,
  phoneDisplay: "(645) 333-2800",
  telHref: `tel:${phoneE164}`,
  smsHref: `sms:${phoneE164}`,
  whatsappNumber: phoneE164.replace("+", ""),

  email: "lumierewellnesscenter@gmail.com",
  instagram: "https://www.instagram.com/lumierewellnesscenter/",

  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(`${street}, ${city}, ${region} ${postalCode}`),
  // Keyless Google Maps embed (the classic "output=embed" format).
  mapsEmbedUrl:
    "https://maps.google.com/maps?t=m&z=16&ie=UTF8&iwloc=&output=embed&q=" +
    encodeURIComponent(`${street}, ${city}, ${region} ${postalCode}`),
} as const;

export const whatsappHref = (message: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
