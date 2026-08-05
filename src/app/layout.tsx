import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/business";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = "https://www.idealspandbarber.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${business.displayName} | Massage, Spa & Barbershop near TRM, Garden City & Mountain Mall`,
  description: `${business.displayName} at Akai Plaza, Thika Road, Nairobi — minutes from TRM, Garden City, Mountain Mall, Roasters and Garden Estate. 5.0★ rated massage, spa & barbershop offering deep tissue massage, facials, nails, haircuts and beard grooming. Book on WhatsApp.`,
  keywords: [
    "massage Thika Road",
    "spa Thika Road",
    "barber Thika Road",
    "barbershop Nairobi",
    "beauty salon Akai Plaza",
    "massage Nairobi",
    "facials Nairobi",
    "haircut Nairobi",
    "kunyoa ndevu",
    "massage near TRM",
    "spa near Garden City",
    "barber near Mountain Mall",
    "spa Garden Estate Nairobi",
    "massage Roasters Thika Road",
    "beauty salon near me Thika Road",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: `${business.displayName} | Near TRM, Garden City & Mountain Mall, Nairobi`,
    description:
      "5.0★ rated massage, spa & barbershop at Akai Plaza, Thika Road — minutes from TRM, Garden City, Mountain Mall, Roasters and Garden Estate. Book on WhatsApp.",
    url: siteUrl,
    locale: "en_KE",
    images: ["/images/hero-massage-african.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "cpeI7ZvzdGtt2auNLVViROSIDms9AxxNJ0XG5Ej88Z0",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["BarberShop", "BeautySalon", "DaySpa"],
  // `name` intentionally matches the registered Google Business Profile name exactly,
  // to avoid a NAP mismatch. The new brand is expressed as an alternateName until the
  // GBP listing itself is renamed to match.
  name: business.name,
  alternateName: business.displayName,
  image: `${siteUrl}/images/hero-massage-african.jpg`,
  logo: `${siteUrl}/apple-icon`,
  telephone: `+${business.phoneIntl}`,
  priceRange: "KES",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7 Thika Road, Akai Plaza",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.lat,
    longitude: business.lng,
  },
  areaServed: [
    { "@type": "Place", name: "Thika Road, Nairobi" },
    ...business.nearbyAreas.map((area) => ({ "@type": "Place", name: area })),
  ],
  url: siteUrl,
  sameAs: [business.facebook],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating.toFixed(1),
    reviewCount: business.reviewCount,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
