import { business, waLink } from "@/lib/business";

export function FloatingCta() {
  const message = "Hi Ideal Barber & Beauty, I'd like to book an appointment.";

  return (
    <>
      <a
        href={waLink(message)}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 max-md:bottom-20"
      >
        <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.36.687 4.56 1.875 6.41L4 29l7.78-1.84A11.94 11.94 0 0 0 16 27c6.628 0 12-5.373 12-12S22.63 3 16.001 3zm0 21.75c-1.936 0-3.75-.523-5.313-1.44l-.38-.223-4.62 1.093 1.117-4.5-.246-.393A9.7 9.7 0 0 1 5.25 15c0-5.936 4.814-10.75 10.75-10.75S26.75 9.064 26.75 15 21.936 24.75 16 24.75zm5.9-8.06c-.32-.16-1.9-.938-2.194-1.045-.294-.108-.508-.16-.722.16-.213.32-.83 1.045-1.018 1.26-.187.213-.374.24-.694.08-.32-.16-1.35-.497-2.572-1.586-.95-.848-1.59-1.895-1.777-2.215-.187-.32-.02-.493.14-.652.144-.144.32-.374.48-.56.16-.187.213-.32.32-.534.107-.213.053-.4-.027-.56-.08-.16-.722-1.74-.99-2.383-.26-.626-.525-.54-.722-.55l-.615-.01c-.213 0-.56.08-.854.4-.294.32-1.12 1.095-1.12 2.67 0 1.574 1.147 3.095 1.307 3.308.16.213 2.257 3.445 5.468 4.83.764.33 1.36.527 1.826.674.767.244 1.465.21 2.017.127.615-.092 1.9-.777 2.168-1.526.267-.75.267-1.393.187-1.526-.08-.134-.294-.213-.614-.373z" />
        </svg>
      </a>

      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-ivory px-4 py-3 md:hidden">
        <a
          href={business.telHref}
          className="flex-1 rounded-full border border-ink/20 py-3 text-center text-sm font-medium text-ink"
        >
          Call
        </a>
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener"
          className="flex-1 rounded-full bg-ink py-3 text-center text-sm font-medium text-ivory"
        >
          WhatsApp
        </a>
      </div>
    </>
  );
}
