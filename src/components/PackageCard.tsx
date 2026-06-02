import Link from "next/link";
import type { ServicePackage } from "@/lib/services-packages";
import {
  formatQuantity,
  perUnitLabel,
} from "@/lib/services-packages";
import { getPlatform } from "@/lib/platforms";
import { ArrowRight } from "lucide-react";

interface PackageCardProps {
  pkg: ServicePackage;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const platform = getPlatform(pkg.platform);

  return (
    <Link
      href={`/checkout?package=${pkg.id}`}
      className={`group relative flex flex-col rounded-2xl border-2 bg-white p-6 shadow-sm transition hover:shadow-lg ${
        pkg.featured
          ? "border-[#0a0f1a] ring-2 ring-[#c8f031]/40"
          : "border-[#e8ecf1] hover:border-[#0a0f1a]/30"
      }`}
    >
      {pkg.badge === "best" && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
          Më i mirë
        </span>
      )}
      {pkg.badge === "basic" && (
        <span className="absolute -top-3 left-4 rounded-full bg-[#f4f6f9] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#5c6578] border border-[#e8ecf1]">
          Paketa bazike
        </span>
      )}

      <div
        className="mb-4 inline-flex w-fit rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
        style={{ backgroundColor: platform?.color ?? "#0a0f1a" }}
      >
        {pkg.label}
      </div>

      <p className="text-4xl font-bold tracking-tight text-[#0a0f1a] sm:text-5xl">
        {formatQuantity(pkg.quantity)}
      </p>
      <p className="mt-1 text-sm font-medium text-[#5c6578]">{pkg.label}</p>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-2 border-t border-[#e8ecf1] pt-5">
        <div>
          <p className="text-3xl font-bold text-[#0a0f1a]">
            €{pkg.priceEur.toFixed(2)}
          </p>
          {pkg.compareAtEur && (
            <p className="text-sm text-[#5c6578] line-through">
              €{pkg.compareAtEur.toFixed(2)}
            </p>
          )}
        </div>
        <span className="text-xs text-[#5c6578]">{perUnitLabel(pkg)}</span>
      </div>

      <span className="mt-5 flex items-center justify-center gap-1 rounded-full bg-[#0a0f1a] py-2.5 text-sm font-semibold text-white transition group-hover:bg-[#1a2234]">
        Porosit tani
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
