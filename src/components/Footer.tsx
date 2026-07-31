import { business, waLink } from "@/lib/business";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-ivory/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-lg text-ivory">Ideal Barber &amp; Beauty</p>
          <p className="mt-3 text-sm">{business.address}</p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-ivory">Explore</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href="#services" className="hover:text-rose-light">Services</a></li>
            <li><a href="#reviews" className="hover:text-rose-light">Reviews</a></li>
            <li><a href="#location" className="hover:text-rose-light">Location</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-ivory">Contact</h4>
          <ul className="space-y-2.5 text-sm">
            <li><a href={business.telHref} className="hover:text-rose-light">{business.phoneDisplay}</a></li>
            <li>
              <a
                href={waLink("Hi Ideal Barber & Beauty, I'd like to book an appointment.")}
                target="_blank"
                rel="noopener"
                className="hover:text-rose-light"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href={business.facebook} target="_blank" rel="noopener" className="hover:text-rose-light">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-6 py-6 text-center text-xs">
        © {year} Ideal Barber and Beauty Parlour. All rights reserved.
      </div>
    </footer>
  );
}
