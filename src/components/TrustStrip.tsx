const facts = [
  "On-site services",
  "M-Pesa & card accepted",
  "Good for kids",
  "Wheelchair-accessible",
];

export function TrustStrip() {
  return (
    <div className="border-b border-line bg-ivory">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-6 text-center">
        {facts.map((f) => (
          <span key={f} className="text-xs font-medium tracking-wide text-ink-soft uppercase">
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}
