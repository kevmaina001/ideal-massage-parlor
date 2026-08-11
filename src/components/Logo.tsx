import Image from "next/image";
import Link from "next/link";

export function Logo({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <Link href="#home" className="inline-flex shrink-0 items-center">
      <Image
        src="/images/logo.png"
        alt="Ideal Spa & Barber"
        width={160}
        height={160}
        priority
        className={`rounded-full object-cover ${className}`}
      />
    </Link>
  );
}
