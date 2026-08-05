import Link from "next/link";

export function Logo({ invert = false, className = "" }: { invert?: boolean; className?: string }) {
  const accent = invert ? "text-rose-light" : "text-rose";
  const badge = invert ? "bg-ivory text-ink" : "bg-ink text-rose-light";
  const text = invert ? "text-ivory" : "text-ink";

  return (
    <Link href="#home" className={`flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold ${badge}`}
      >
        IB
      </span>
      <span className={`font-display text-xl tracking-tight ${text}`}>
        Ideal <span className={accent}>Spa &amp; Barber</span>
      </span>
    </Link>
  );
}
