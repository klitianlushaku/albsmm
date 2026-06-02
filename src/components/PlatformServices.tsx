"use client";

import { useState } from "react";
import type { PlatformId } from "@/lib/platforms";
import { getPackageCategories } from "@/lib/services-packages";
import { PackageCard } from "./PackageCard";

interface PlatformServicesProps {
  platformId: PlatformId;
}

export function PlatformServices({ platformId }: PlatformServicesProps) {
  const categories = getPackageCategories(platformId);
  const [active, setActive] = useState(0);

  if (categories.length === 0) {
    return (
      <p className="text-[#5c6578]">Nuk ka paketa për këtë platformë ende.</p>
    );
  }

  const current = categories[active] ?? categories[0];

  return (
    <div>
      {categories.length > 1 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat, i) => (
            <button
              key={cat.type}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                i === active
                  ? "bg-[#0a0f1a] text-white"
                  : "bg-white text-[#5c6578] border border-[#e8ecf1] hover:border-[#0a0f1a]/30"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-[#0a0f1a]">
          {current.label} — zgjidh paketën
        </h2>
        <span className="hidden rounded-full bg-[#c8f031]/50 px-3 py-1 text-xs font-semibold text-[#0a0f1a] sm:inline">
          {perUnitHint(current.packages[0])}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {current.packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>
    </div>
  );
}

function perUnitHint(pkg: { priceEur: number; quantity: number } | undefined) {
  if (!pkg) return "";
  const per = pkg.priceEur / pkg.quantity;
  return `nga €${per.toFixed(4)} për njësi`;
}
