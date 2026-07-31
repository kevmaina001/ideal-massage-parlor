const faqs = [
  {
    q: "Do you serve clients from TRM, Garden City, Mountain Mall, Roasters or Garden Estate?",
    a: "Yes — we're right on Thika Road at Akai Plaza, an easy stop whether you're coming from TRM, Garden City, Mountain Mall (directly opposite us), Roasters or Garden Estate.",
  },
  {
    q: "Do you take walk-ins, or do I need to book?",
    a: "Walk-ins are welcome, but booking on WhatsApp first helps us guarantee you a slot, especially on weekends.",
  },
  {
    q: "Do you offer both barber and spa services in one place?",
    a: "Yes — haircuts and beard grooming, plus massage, facials and nail care, all at our Akai Plaza location on Thika Road.",
  },
  {
    q: "What payment methods do you accept?",
    a: "M-Pesa and mobile/NFC card payments are both accepted on-site.",
  },
  {
    q: "Is it suitable for kids?",
    a: "Yes — we're marked “Good for kids” on Google and welcome younger clients for haircuts.",
  },
  {
    q: "Where exactly are you located?",
    a: "7 Thika Road, Akai Plaza, Nairobi — opposite Mountain Mall, close to Garden City and TRM. See the map above for directions.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24 md:py-32">
      <div className="text-center">
        <p className="mb-3 text-xs font-medium tracking-[0.25em] text-rose uppercase">
          Good to know
        </p>
        <h2 className="font-display text-4xl text-ink md:text-5xl">Frequently Asked Questions</h2>
      </div>

      <div className="mt-14 divide-y divide-line border-t border-b border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-ink">
              <span className="font-medium">{f.q}</span>
              <span className="ml-4 shrink-0 text-rose transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
