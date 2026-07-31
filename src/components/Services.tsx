import Image from "next/image";
import { waLink } from "@/lib/business";

const categories = [
  {
    key: "spa",
    title: "Spa & Massage",
    image: "/images/service-massage.jpg",
    alt: "Deep tissue massage treatment",
    description:
      "Our most-booked treatment — Mary's deep tissue sessions are the most-praised in our reviews.",
    items: ["Deep tissue massage", "Relaxation massage", "Steaming", "Full-body spa treatment"],
    message: "Hi, I'd like to enquire about spa & massage services.",
  },
  {
    key: "barber",
    title: "Barber",
    image: "/images/service-barber.jpg",
    alt: "Barber giving a precision fade haircut",
    description:
      "Precision fades, classic cuts and a proper beard shape-up — finished the Ideal way.",
    items: [
      "Classic & skin-fade haircuts",
      "Beard trim & hot shave (kunyoa ndevu)",
      "Hair colouring",
      "Kids' haircuts",
    ],
    message: "Hi, I'd like to enquire about a barber appointment.",
  },
  {
    key: "beauty",
    title: "Beauty & Nails",
    image: "/images/service-nails.jpg",
    alt: "Manicure treatment at Ideal Barber and Beauty Parlour",
    description: "Professional nail care and gentle, skin-specific facials with visible results.",
    items: ["Manicure & pedicure", "Facial treatments", "Waxing", "Body scrub"],
    message: "Hi, I'd like to enquire about beauty & nail services.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-ivory-2 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-3 text-xs font-medium tracking-[0.25em] text-rose uppercase">
            What we do
          </p>
          <h2 className="font-display text-4xl text-ink md:text-5xl">Services</h2>
          <p className="mt-4 text-ink-soft">
            Browse by category, then message us on WhatsApp to check availability and current
            pricing.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {categories.map((c, i) => (
            <div
              key={c.key}
              className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div>
                <h3 className="font-display text-3xl text-ink">{c.title}</h3>
                <p className="mt-3 text-ink-soft">{c.description}</p>
                <ul className="mt-6 space-y-2">
                  {c.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-ink">
                      <span className="h-px w-5 bg-rose" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(c.message)}
                  target="_blank"
                  rel="noopener"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-rose hover:text-rose-dark"
                >
                  Enquire on WhatsApp
                  <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-16 text-center text-sm text-ink-soft">
          Prices vary by treatment — message us on WhatsApp for current rates.
        </p>
      </div>
    </section>
  );
}
