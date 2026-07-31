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

const siteUrl = "https://www.idealbarberandbeauty.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ideal Barber and Beauty Parlour | Barber, Spa & Beauty on Thika Road, Nairobi",
  description:
    "Ideal Barber and Beauty Parlour at Akai Plaza, Thika Road, Nairobi. 5.0★ rated barbershop, spa & beauty salon offering haircuts, beard grooming, massage, facials and nails. Book on WhatsApp.",
  keywords: [
    "barber Thika Road",
    "barbershop Nairobi",
    "spa Thika Road",
    "beauty salon Akai Plaza",
    "massage Nairobi",
    "facials Nairobi",
    "haircut Nairobi",
    "kunyoa ndevu",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Ideal Barber and Beauty Parlour | Thika Road, Nairobi",
    description:
      "5.0★ rated barbershop, spa & beauty salon at Akai Plaza, Thika Road. Haircuts, beard grooming, massage, facials & nails. Book on WhatsApp.",
    url: siteUrl,
    locale: "en_KE",
    images: ["/images/hero-barbershop.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["BarberShop", "BeautySalon", "DaySpa"],
  name: business.name,
  image: `${siteUrl}/images/hero-barbershop.jpg`,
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
