"use client";

import { FormEvent } from "react";
import { business } from "@/lib/business";

export function Booking() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const service = String(data.get("service") ?? "");
    const datetime = String(data.get("datetime") ?? "").trim();
    const notes = String(data.get("notes") ?? "").trim();

    const lines = [
      "Hi Ideal Barber & Beauty, I'd like to book an appointment.",
      `Name: ${name}`,
      `Service: ${service}`,
    ];
    if (datetime) lines.push(`Preferred date/time: ${datetime}`);
    if (notes) lines.push(`Notes: ${notes}`);

    const url = `https://wa.me/${business.phoneIntl}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  }

  return (
    <section id="book" className="bg-ink py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.25em] text-rose-light uppercase">
          Ready when you are
        </p>
        <h2 className="font-display text-4xl md:text-5xl">Book Your Visit</h2>
        <p className="mt-4 text-ivory/70">
          Fill this in and we&rsquo;ll open WhatsApp with your details ready to send.
        </p>

        <form onSubmit={handleSubmit} className="mt-12 space-y-5 text-left">
          <div>
            <label htmlFor="bf-name" className="mb-1.5 block text-xs font-medium text-ivory/70">
              Name
            </label>
            <input
              id="bf-name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full rounded-lg border-0 bg-ivory/95 px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-rose"
            />
          </div>

          <div>
            <label htmlFor="bf-service" className="mb-1.5 block text-xs font-medium text-ivory/70">
              Service
            </label>
            <select
              id="bf-service"
              name="service"
              required
              defaultValue=""
              className="w-full rounded-lg border-0 bg-ivory/95 px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-rose"
            >
              <option value="" disabled>
                Choose a service
              </option>
              <optgroup label="Barber">
                <option>Haircut</option>
                <option>Beard trim / shave</option>
                <option>Hair colouring</option>
                <option>Kids&rsquo; haircut</option>
              </optgroup>
              <optgroup label="Beauty & Nails">
                <option>Manicure / Pedicure</option>
                <option>Facial treatment</option>
                <option>Waxing</option>
                <option>Body scrub</option>
              </optgroup>
              <optgroup label="Spa & Massage">
                <option>Deep tissue massage</option>
                <option>Steaming</option>
                <option>Full-body spa</option>
              </optgroup>
            </select>
          </div>

          <div>
            <label htmlFor="bf-datetime" className="mb-1.5 block text-xs font-medium text-ivory/70">
              Preferred date &amp; time
            </label>
            <input
              id="bf-datetime"
              name="datetime"
              type="text"
              placeholder="e.g. Sat 2 Aug, 2pm"
              className="w-full rounded-lg border-0 bg-ivory/95 px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-rose"
            />
          </div>

          <div>
            <label htmlFor="bf-notes" className="mb-1.5 block text-xs font-medium text-ivory/70">
              Notes (optional)
            </label>
            <textarea
              id="bf-notes"
              name="notes"
              rows={3}
              placeholder="Anything else we should know?"
              className="w-full resize-y rounded-lg border-0 bg-ivory/95 px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:outline-none focus:ring-2 focus:ring-rose"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-rose px-6 py-4 text-sm font-medium text-ivory transition-colors hover:bg-rose-dark"
          >
            Continue on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
