export const business = {
  // Matches the registered Google Business Profile name exactly — used only
  // for schema.org/NAP-sensitive fields so the site never mismatches the GBP listing.
  name: "Ideal Barber and Beauty Parlour",
  // The brand name shown in visible site copy (nav, footer, headings, WhatsApp messages).
  displayName: "Ideal Spa & Barber",
  shortName: "Ideal",
  phoneDisplay: "0759 963702",
  phoneIntl: "254759963702",
  telHref: "tel:+254759963702",
  address: "7 Thika Road, Akai Plaza, Nairobi",
  facebook: "https://www.facebook.com/idealbarberandspa/",
  mapsPlaceUrl:
    "https://www.google.com/maps/place/Ideal+Barber+and+Beauty+Parlour/@-1.2329467,36.8730506,17z",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=Ideal+Barber+and+Beauty+Parlour,7+Thika+Rd,Nairobi&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-1.2329467,36.8730506",
  lat: -1.2329467,
  lng: 36.8730506,
  rating: 5.0,
  reviewCount: 52,
  // Nearby landmarks/neighbourhoods used for local-SEO copy and structured data.
  nearbyAreas: ["TRM", "Garden City", "Mountain Mall", "Roasters", "Garden Estate"],
  hours: [
    { day: "Monday", time: "8:00 AM – 8:00 PM" },
    { day: "Tuesday", time: "8:00 AM – 8:00 PM" },
    { day: "Wednesday", time: "8:00 AM – 8:00 PM" },
    { day: "Thursday", time: "8:00 AM – 8:00 PM" },
    { day: "Friday", time: "8:00 AM – 8:00 PM" },
    { day: "Saturday", time: "8:00 AM – 8:00 PM" },
    { day: "Sunday", time: "10:00 AM – 8:00 PM" },
  ],
} as const;

export const defaultBookingMessage = `Hi ${business.displayName}, I'd like to book an appointment.`;

export function waLink(message: string) {
  return `https://wa.me/${business.phoneIntl}?text=${encodeURIComponent(message)}`;
}
