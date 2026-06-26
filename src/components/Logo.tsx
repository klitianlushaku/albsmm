import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0a0f1a] text-sm font-bold text-[#c8f031]">
        A
      </span>
      <span className="text-lg font-semibold tracking-tight text-[#0a0f1a]">
        rrituSmm
      </span>
    </Link>
  );
}

/** Lowercase wordmark — header on scroll */
export function WordmarkLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`text-2xl font-bold lowercase tracking-tight text-[#0a0f1a] transition hover:opacity-80 sm:text-[1.75rem] ${className}`}
    >
      rrituSmm
    </Link>
  );
}
