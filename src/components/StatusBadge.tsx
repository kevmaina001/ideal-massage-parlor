"use client";

import { useSyncExternalStore } from "react";

function computeIsOpen(): boolean {
  const now = new Date();
  const eat = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  const day = eat.getUTCDay();
  const minutes = eat.getUTCHours() * 60 + eat.getUTCMinutes();
  const openMin = day === 0 ? 10 * 60 : 8 * 60;
  const closeMin = 20 * 60;
  return minutes >= openMin && minutes < closeMin;
}

function subscribe(callback: () => void) {
  const id = setInterval(callback, 60000);
  return () => clearInterval(id);
}

function getServerSnapshot(): boolean | null {
  return null;
}

export function StatusBadge({ className = "" }: { className?: string }) {
  const isOpen = useSyncExternalStore(subscribe, computeIsOpen, getServerSnapshot);

  if (isOpen === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
        isOpen ? "bg-rose-light/40 text-rose-dark" : "bg-ink/5 text-ink-soft"
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isOpen ? "bg-rose-dark" : "bg-ink-soft"}`}
      />
      {isOpen ? "Open now" : "Closed now"}
    </span>
  );
}
