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
  quantities = [1000, 3000, 5000, 10000, 15000, 50000]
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
  ...tiers("instagram", "followers", metricLabel("followers"), [5, 8, 13, 26, 38, 74]),
  ...tiers("instagram", "views", metricLabel("views"), [5, 11, 14, 19, 24, 32]),
  ...tiers("instagram", "likes", metricLabel("likes"), [5, 9, 12, 19, 24, 35]),

  ...tiers("facebook", "likes", metricLabel("likes"), [5, 15, 23, 31, 53, 68]),
  ...tiers("facebook", "views", metricLabel("views"), [5, 11, 16, 29, 37, 49]),
  ...tiers("facebook", "followers", metricLabel("followers"), [7, 16, 24, 43, 58, 79]),

  ...tiers("tiktok", "followers", metricLabel("followers"), [6, 15, 24, 41, 59, 88]),
  ...tiers("tiktok", "views", metricLabel("views"), [6, 15, 24, 41, 55, 85]),
  ...tiers("tiktok", "likes", metricLabel("likes"), [7, 13, 22, 34, 45, 95]),

  ...tiers("youtube", "subscribers", metricLabel("subscribers"), [28, 73, 115, 218, 239, 390]),
  ...tiers("youtube", "likes", metricLabel("likes"), [8, 17, 28, 44, 63, 81]),
  ...tiers("youtube", "views", metricLabel("views"), [9, 18, 26, 33, 41, 63]),

  ...tiers("twitter", "followers", metricLabel("followers"), [11, 22, 33, 44, 57, 79]),
  ...tiers("twitter", "likes", metricLabel("likes"), [9, 21, 26, 48, 59, 78]),
  ...tiers("twitter", "views", metricLabel("views"), [7, 16, 28, 31, 43, 65]),

  ...tiers("telegram", "members", metricLabel("members"), [6, 19, 34, 53, 68, 93]),
  ...tiers("telegram", "views", metricLabel("views"), [6, 13, 22, 37, 53, 69]),
  ...tiers("telegram", "likes", "Reactions", [4, 8, 13, 15, 19, 25], [1000, 3000, 5000, 10000, 15000, 50000]),

  ...tiers("twitch", "followers", metricLabel("followers"), [8, 18, 28, 45, 62, 95]),
  ...tiers("twitch", "views", metricLabel("views"), [6, 14, 22, 38, 52, 78]),

  ...tiers("linkedin", "followers", metricLabel("followers"), [12, 25, 38, 55, 72, 110]),
  ...tiers("linkedin", "likes", metricLabel("likes"), [8, 16, 24, 38, 52, 85]),

  ...tiers("threads", "followers", metricLabel("followers"), [6, 14, 20, 31, 38, 81]),
  ...tiers("threads", "likes", metricLabel("likes"), [9, 14, 27, 47, 66, 140]),

  ...tiers("spotify", "followers", metricLabel("followers"), [8, 18, 28, 45, 65, 95]),
  ...tiers("spotify", "views", "Plays", [6, 15, 24, 38, 55, 85]),

  ...tiers("whatsapp", "members", metricLabel("members"), [6, 19, 34, 53, 68, 93]),

  ...tiers("kick", "followers", metricLabel("followers"), [8, 18, 28, 45, 62, 95]),
  ...tiers("kick", "views", metricLabel("views"), [6, 14, 22, 38, 52, 78]),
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
