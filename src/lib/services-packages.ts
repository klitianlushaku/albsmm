import type { PlatformId } from "./platforms";
import type { ServiceType } from "./services-data";
import { metricLabel } from "./service-labels";

export interface ServicePackage {
  id: string;
  platform: PlatformId;
  type: ServiceType;
  /** p.sh. "Followers", "Likes" */
  label: string;
  quantity: number;
  priceEur: number;
  compareAtEur?: number;
  badge?: "basic" | "best" | "popular";
  featured?: boolean;
}

function tiers(
  platform: PlatformId,
  type: ServiceType,
  label: string,
  prices: number[],
  quantities = [1000, 3000, 5000, 10000, 15000]
): ServicePackage[] {
  return quantities.map((quantity, i) => {
    const priceEur = prices[i];
    const id = `${platform}-${type}-${quantity}`;
    return {
      id,
      platform,
      type,
      label,
      quantity,
      priceEur,
      compareAtEur: Math.round(priceEur * 1.85 * 100) / 100,
      featured: i === 2,
      badge: i === 0 ? "basic" : i === 2 ? "best" : undefined,
    };
  });
}

/** Çmimet nga Audienca Agency (zip) — EUR */
export const SERVICE_PACKAGES: ServicePackage[] = [
  ...tiers("instagram", "followers", metricLabel("followers"), [2, 6, 10, 20, 30]),
  ...tiers("instagram", "views", metricLabel("views"), [2.5, 7.5, 12.5, 25, 37.5]),
  ...tiers("instagram", "likes", metricLabel("likes"), [2.5, 7.5, 12.5, 25, 37.5]),

  ...tiers("facebook", "likes", metricLabel("likes"), [3, 9, 15, 30, 45]),
  ...tiers("facebook", "views", metricLabel("views"), [3, 9, 15, 30, 45]),
  ...tiers("facebook", "followers", metricLabel("followers"), [3, 9, 15, 30, 45]),

  ...tiers("tiktok", "followers", metricLabel("followers"), [3.5, 10.5, 17.5, 35, 52.5]),
  ...tiers("tiktok", "views", metricLabel("views"), [2, 6, 10, 20, 30]),
  ...tiers("tiktok", "likes", metricLabel("likes"), [2.5, 7.5, 12.5, 25, 37.5]),

  ...tiers("youtube", "subscribers", metricLabel("subscribers"), [19, 57, 95, 190, 285]),
  ...tiers("youtube", "likes", metricLabel("likes"), [6, 18, 30, 60, 90]),
  ...tiers("youtube", "views", metricLabel("views"), [3, 9, 15, 30, 45]),

  ...tiers("twitter", "followers", metricLabel("followers"), [9, 27, 45, 90, 135]),
  ...tiers("twitter", "likes", metricLabel("likes"), [7, 21, 35, 70, 105]),
  ...tiers("twitter", "views", metricLabel("views"), [2.5, 7.5, 12.5, 25, 37.5]),

  ...tiers("telegram", "members", metricLabel("members"), [3, 9, 15, 30, 45]),
  ...tiers("telegram", "views", metricLabel("views"), [3, 9, 15, 30, 45]),
  ...tiers("telegram", "likes", "Reactions", [3.5, 10.5, 17.5, 35, 52.5]),

  ...tiers("twitch", "followers", metricLabel("followers"), [3.5, 10.5, 17.5, 35, 52.5]),
  ...tiers("twitch", "views", metricLabel("views"), [3.5, 10.5, 17.5, 35, 52.5]),

  ...tiers("linkedin", "followers", metricLabel("followers"), [10, 30, 50, 100, 150]),
  ...tiers("linkedin", "likes", metricLabel("likes"), [10, 30, 50, 100, 150]),

  ...tiers("threads", "followers", metricLabel("followers"), [5.5, 16.5, 27.5, 55, 82.5]),
  ...tiers("threads", "likes", metricLabel("likes"), [6.5, 19.5, 32.5, 65, 97.5]),

  ...tiers("spotify", "followers", metricLabel("followers"), [3, 9, 15, 30, 45]),
  ...tiers("spotify", "views", "Plays", [3, 9, 15, 30, 45]),

  ...tiers("whatsapp", "members", metricLabel("members"), [23, 69, 115, 230, 345]),

  ...tiers("kick", "followers", metricLabel("followers"), [7, 21, 35, 70, 105]),
  ...tiers("kick", "views", metricLabel("views"), [3, 9, 15, 30, 45]),
];

export function getPackagesByPlatform(platform: PlatformId): ServicePackage[] {
  return SERVICE_PACKAGES.filter((p) => p.platform === platform);
}

export function getMinPriceForPlatform(platform: PlatformId): number {
  const pkgs = getPackagesByPlatform(platform);
  if (pkgs.length === 0) return 0;
  return Math.min(...pkgs.map((p) => p.priceEur));
}

export function getPackageCategories(
  platform: PlatformId
): { type: ServiceType; label: string; packages: ServicePackage[] }[] {
  const packages = getPackagesByPlatform(platform);
  const map = new Map<ServiceType, ServicePackage[]>();
  for (const p of packages) {
    const list = map.get(p.type) ?? [];
    list.push(p);
    map.set(p.type, list);
  }
  return Array.from(map.entries()).map(([type, pkgs]) => ({
    type,
    label: pkgs[0]?.label ?? type,
    packages: pkgs,
  }));
}

export function getPackageById(id: string): ServicePackage | undefined {
  return SERVICE_PACKAGES.find((p) => p.id === id);
}

/** Stable on server + client (avoids sq-AL locale mismatch during SSR). */
const quantityFormatter = new Intl.NumberFormat("en-US");

export function formatQuantity(n: number): string {
  return quantityFormatter.format(n);
}

export function perUnitLabel(pkg: ServicePackage): string {
  const per = pkg.priceEur / pkg.quantity;
  const unit = pkg.label.endsWith("s")
    ? pkg.label.slice(0, -1)
    : pkg.label;
  return `€${per.toFixed(4)} / ${unit}`;
}
