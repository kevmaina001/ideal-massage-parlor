import { business } from "@/lib/business";

export function Location() {
  return (
    <section id="location" className="bg-ivory-2 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.25em] text-rose uppercase">
            Find us
          </p>
          <h2 className="font-display text-4xl text-ink md:text-5xl">Location &amp; Hours</h2>
          <p className="mt-5 text-base font-medium text-ink">{business.address}</p>
          <p className="mt-2 text-sm text-ink-soft">
            Minutes from {business.nearbyAreas.join(", ")} &mdash; an easy stop if you&rsquo;re
            already in the area.
          </p>

          <dl className="mt-8 divide-y divide-line border-t border-line">
            {business.hours.map((h) => (
              <div key={h.day} className="flex items-center justify-between py-3 text-sm">
                <dt className="text-ink-soft">{h.day}</dt>
                <dd className="font-medium text-ink">{h.time}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={business.mapsDirectionsUrl}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-ivory hover:bg-rose"
            >
              Get Directions
            </a>
            <a
              href={business.telHref}
              className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink hover:border-ink"
            >
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="aspect-[4/5] overflow-hidden rounded-2xl md:aspect-square">
          <iframe
            title="Ideal Barber and Beauty Parlour on Google Maps"
            src={business.mapsEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
