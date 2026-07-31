import Image from "next/image";
import { business, waLink } from "@/lib/business";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-barbershop.jpg"
          alt="Interior of Ideal Barber and Beauty Parlour, Thika Road"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
      </div>

      <div className="relative mx-auto flex min-h-[86vh] max-w-6xl flex-col justify-end px-6 pb-20 pt-40">
        <p className="mb-4 text-xs font-medium tracking-[0.25em] text-rose-light uppercase">
          Thika Road, Akai Plaza · Nairobi
        </p>
        <h1 className="font-display max-w-2xl text-5xl leading-[1.05] text-ivory sm:text-6xl md:text-7xl">
          Sharp cuts.
          <br />
          <span className="italic text-rose-light">Calm spa.</span>
        </h1>
        <p className="mt-6 max-w-md text-base text-ivory/80">
          Thika Road&rsquo;s 5.0★ destination for barbering, beauty and spa &mdash; haircuts and
          beard grooming on one floor, massage, facials and nails on the other.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={waLink("Hi Ideal Barber & Beauty, I'd like to book an appointment.")}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-rose px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-rose-dark"
          >
            Book on WhatsApp
          </a>
          <a
            href="#services"
            className="rounded-full border border-ivory/40 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-ivory/10"
          >
            See Services
          </a>

          <div className="ml-1 flex items-center gap-2 text-ivory/90">
            <span className="text-rose-light">★★★★★</span>
            <span className="text-sm">
              <strong>{business.rating.toFixed(1)}</strong> · {business.reviewCount} Google
              reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
