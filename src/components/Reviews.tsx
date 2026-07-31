"use client";

import { useRef } from "react";
import { business } from "@/lib/business";

const reviews = [
  {
    quote:
      "Very good in deep tissue massage. Was having lower back pain for many years but after several sessions my back is back to normal.",
    author: "Kenneth N.",
  },
  {
    quote:
      "Been there over the weekend for facial treatment and am already seeing remarkable improvement on my face. Thank you Sylvia.",
    author: "Val S.",
  },
  {
    quote: "Professional beauticians, I would recommend everyone to visit Ideal. Good work on my nails.",
    author: "Fatma W.",
  },
  {
    quote: "Great barber services. Very helpful and nice staff. I highly recommend.",
    author: "Amos W.",
    tag: "Local Guide",
  },
  {
    quote: "Felt relaxed after a deep tissue massage by Mary, thank you Ideal for the warm welcome.",
    author: "Nduta K.",
  },
  {
    quote: "The best in Thika Road for haircut and beauty services. Nice customer service.",
    author: "Mercyline M.",
  },
];

export function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const amount = card ? card.clientWidth + 20 : 320;
    track.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <section id="reviews" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="mx-auto max-w-xl text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.25em] text-rose uppercase">
          Verified on Google
        </p>
        <h2 className="font-display text-4xl text-ink md:text-5xl">What clients say</h2>
        <div className="mt-5 flex items-center justify-center gap-2 text-ink">
          <span className="text-rose">★★★★★</span>
          <span className="text-sm">
            <strong>{business.rating.toFixed(1)}</strong> average from{" "}
            <strong>{business.reviewCount}</strong> Google reviews
          </span>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-14 grid auto-cols-[85%] grid-flow-col gap-5 overflow-x-auto pb-4 [scroll-snap-type:x_mandatory] sm:auto-cols-[45%] lg:auto-cols-[31%]"
      >
        {reviews.map((r) => (
          <article
            key={r.author}
            className="flex flex-col justify-between rounded-2xl bg-ivory-2 p-7 [scroll-snap-align:start]"
          >
            <p className="text-ink">&ldquo;{r.quote}&rdquo;</p>
            <p className="mt-6 text-sm font-medium text-ink-soft">
              {r.author}
              {r.tag ? <span className="ml-2 font-normal text-ink-soft/70">{r.tag}</span> : null}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          onClick={() => scroll(-1)}
          aria-label="Previous reviews"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          ←
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Next reviews"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          →
        </button>
      </div>

      <p className="mt-10 text-center">
        <a
          href={business.mapsPlaceUrl}
          target="_blank"
          rel="noopener"
          className="text-sm font-medium text-ink underline underline-offset-4 hover:text-rose"
        >
          Read all {business.reviewCount} reviews on Google
        </a>
      </p>
    </section>
  );
}
