// Single source of truth for the studio's contact details.
export const CONTACT = {
  addressLine1: "611 N Virgil Ave - Apt 406",
  addressLine2: "Los Angeles, CA",
  phoneDisplay: "+1 645-333-2800",
  phoneE164: "+16453332800",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("611 N Virgil Ave Apt 406, Los Angeles, CA"),
} as const;
