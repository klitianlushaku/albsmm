import Link from "next/link";
import type { Platform } from "@/lib/platforms";
import { getMinPriceForPlatform, getPackageCategories } from "@/lib/services-packages";
import { PlatformIcon } from "@/components/PlatformIcon";
import { ArrowRight } from "lucide-react";

const GRADIENT_ICON_IDS = new Set(["instagram", "tiktok"]);

interface ServicePlatformCardProps {
  platform: Platform;
  compact?: boolean;
}

export function ServicePlatformCard({
  platform,
  compact = false,
}: ServicePlatformCardProps) {
  const minPrice = getMinPriceForPlatform(platform.id);
  const types = getPackageCategories(platform.id)
    .map((c) => c.label)
    .slice(0, 3)
    .join(" · ");

  return (
    <Link
      href={`/platform/${platform.id}`}
      className={`group flex items-center gap-4 rounded-2xl border border-[#e8ecf1] bg-white p-4 shadow-sm transition hover:border-[#c8f031]/60 hover:shadow-md ${
        compact ? "sm:p-4" : "sm:p-5"
      }`}
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14"
        style={
          GRADIENT_ICON_IDS.has(platform.id)
            ? { background: platform.gradient }
            : { backgroundColor: platform.color }
        }
      >
        <PlatformIcon icon={platform.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-base font-bold text-[#0a0f1a] sm:text-lg">
          {platform.name}
        </p>
        {!compact && (
          <p className="mt-0.5 truncate text-xs font-medium text-[#5c6578]">
            {types}
          </p>
        )}
        {minPrice > 0 && (
          <p className="mt-1 text-sm font-semibold text-[#0a0f1a]">
            nga <span className="text-[#0a0f1a]">€{minPrice.toFixed(2)}</span>
          </p>
        )}
      </div>
      <ArrowRight className="h-5 w-5 shrink-0 text-[#5c6578] transition group-hover:translate-x-0.5 group-hover:text-[#0a0f1a]" />
    </Link>
  );
}
