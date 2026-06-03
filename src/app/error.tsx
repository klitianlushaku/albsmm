"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-[#0a0f1a]">
        Diçka shkoi keq
      </h1>
      <p className="mt-3 text-[#5c6578]">
        Faqja nuk u ngarkua. Provo përsëri — nëse vazhdon, rifresko ose kthehu
        në fillim.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[#0a0f1a] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1a2234]"
        >
          Provo përsëri
        </button>
        <Link
          href="/"
          className="rounded-full border-2 border-[#0a0f1a] px-6 py-3 text-sm font-semibold text-[#0a0f1a] hover:bg-[#f4f6f9]"
        >
          Ballina
        </Link>
      </div>
    </div>
  );
}
