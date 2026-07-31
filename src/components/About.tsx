import Image from "next/image";
import { business } from "@/lib/business";

const team = [
  { initial: "M", name: "Mary", role: "Massage therapist — deep tissue & relaxation" },
  { initial: "S", name: "Sylvia", role: "Beautician — facials & skin treatments" },
  { initial: "P", name: "Peter", role: "Barber — fades, cuts & beard shaping" },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid items-center gap-14 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <Image
            src="/images/about-facial.jpg"
            alt="Facial treatment at Ideal Spa & Barber"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-3 text-xs font-medium tracking-[0.25em] text-rose uppercase">
            About Ideal
          </p>
          <h2 className="font-display text-4xl leading-tight text-ink md:text-5xl">
            Where the spa table meets the barber&rsquo;s chair
          </h2>
          <p className="mt-6 max-w-lg text-ink-soft">
            Tucked into Akai Plaza on Thika Road &mdash; just minutes from TRM, Garden City and
            Mountain Mall &mdash; {business.displayName} has built its reputation one massage,
            one facial, and one haircut at a time &mdash; earning a perfect 5.0★ rating on
            Google.
          </p>
          <p className="mt-4 max-w-lg text-ink-soft">
            It&rsquo;s a business built on service, not scale &mdash; the kind of place where
            regulars ask for Peter, Mary or Sylvia by name.
          </p>

          <ul className="mt-10 divide-y divide-line border-t border-line">
            {team.map((t) => (
              <li key={t.name} className="flex items-center gap-4 py-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-sm text-ivory">
                  {t.initial}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{t.name}</p>
                  <p className="text-sm text-ink-soft">{t.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
