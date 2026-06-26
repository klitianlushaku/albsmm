import Image from "next/image";
import Link from "next/link";

/** Static logo — unoptimized so replacing public/logo.png shows after redeploy/refresh */
export const LOGO_SRC = "/logo.png";
export const LOGO_ALT = "rrituSmm";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src={LOGO_SRC}
        alt={LOGO_ALT}
        width={36}
        height={36}
        unoptimized
        className="h-9 w-9 shrink-0 object-contain"
        priority
      />
      <span className="text-lg font-semibold tracking-tight text-[#0a0f1a]">
        rrituSmm
      </span>
    </Link>
  );
}

/** Header logo */
export function WordmarkLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <Image
        src={LOGO_SRC}
        alt={LOGO_ALT}
        width={120}
        height={40}
        unoptimized
        className="h-9 w-auto max-w-[7.5rem] object-contain object-left sm:h-10 sm:max-w-[8.5rem]"
        priority
      />
    </Link>
  );
}
