"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { business, waLink } from "@/lib/business";

const slides = [
  {
    src: "/images/hero-massage-african.jpg",
    alt: "Massage therapist at work in the spa treatment room, Ideal Barber and Beauty Parlour",
  },
  {
    src: "/images/hero-barbershop.jpg",
    alt: "Interior of Ideal Barber and Beauty Parlour, Thika Road",
  },
];

const glimpses = [
  { label: "Massage", image: "/images/service-massage.jpg" },
  { label: "Facials", image: "/images/about-facial.jpg" },
  { label: "Nails", image: "/images/service-nails.jpg" },
  { label: "Haircuts", image: "/images/service-barber.jpg" },
];

const SLIDE_INTERVAL = 5500;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((i) => (i + 1) % slides.length);
    }, SLIDE_INTERVAL);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    if (!section || !image || !content) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let frame = 0;

    function handleMove(e: MouseEvent) {
      const rect = section!.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        image!.style.transform = `scale(1.08) translate3d(${x * -18}px, ${y * -18}px, 0)`;
        content!.style.transform = `translate3d(${x * 12}px, ${y * 8}px, 0)`;
      });
    }

    function handleLeave() {
      cancelAnimationFrame(frame);
      image!.style.transform = "scale(1.08) translate3d(0, 0, 0)";
      content!.style.transform = "translate3d(0, 0, 0)";
    }

    section.addEventListener("mousemove", handleMove);
    section.addEventListener("mouseleave", handleLeave);
    return () => {
      section.removeEventListener("mousemove", handleMove);
      section.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative overflow-hidden">
      <div
        ref={imageRef}
        className="absolute inset-0 duration-500 ease-out will-change-transform"
        style={{ transform: "scale(1.08)", transitionProperty: "transform" }}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
            style={{ opacity: i === activeSlide ? 1 : 0 }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
      </div>

      <div
        ref={contentRef}
        className="relative mx-auto flex min-h-[86vh] max-w-6xl flex-col justify-end px-6 pb-20 pt-40 duration-300 ease-out will-change-transform"
        style={{ transitionProperty: "transform" }}
      >
        <p className="mb-4 text-xs font-medium tracking-[0.25em] text-rose-light uppercase">
          Thika Road, Akai Plaza · Nairobi
        </p>
        <h1 className="font-display max-w-2xl text-5xl leading-[1.05] text-ivory sm:text-6xl md:text-7xl">
          Calm spa.
          <br />
          <span className="italic text-rose-light">Sharp cuts.</span>
        </h1>
        <p className="mt-6 max-w-md text-base text-ivory/80">
          Thika Road&rsquo;s destination for massage, spa and beauty &mdash; deep tissue
          treatments, facials and nails, plus haircuts and beard grooming next door.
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
              <strong>{business.rating.toFixed(1)}</strong> rated on Google
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
          {glimpses.map((g) => (
            <div key={g.label} className="flex items-center gap-2.5">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-ivory/30">
                <Image src={g.image} alt={g.label} fill sizes="44px" className="object-cover" />
              </div>
              <span className="text-xs font-medium text-ivory/80">{g.label}</span>
            </div>
          ))}
          <span className="text-xs text-ivory/60">+ waxing, steaming, colouring &amp; more</span>
        </div>

        <div className="mt-10 flex items-center gap-2.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              onClick={() => setActiveSlide(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === activeSlide}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeSlide ? "w-8 bg-ivory" : "w-4 bg-ivory/35 hover:bg-ivory/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
