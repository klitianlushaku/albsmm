import type { PlatformId } from "./platforms";

export type ServiceType =
  | "followers"
  | "likes"
  | "views"
  | "comments"
  | "subscribers"
  | "members"
  | "shares";

export interface ServiceItem {
  id: string;
  platform: PlatformId;
  type: ServiceType;
  name: string;
  description: string;
  minQuantity: number;
  maxQuantity: number;
  pricePerUnit: number; // EUR për njësi (p.sh. për 1000)
  unitSize: number; // sa njësi përfshin çmimi (zakonisht 1000)
}

export const SERVICES: ServiceItem[] = [
  {
    id: "ig-followers",
    platform: "instagram",
    type: "followers",
    name: "Ndjekës Instagram",
    description: "Ndjekës realë dhe të qëndrueshëm për profilin tuaj.",
    minQuantity: 100,
    maxQuantity: 50000,
    pricePerUnit: 2.5,
    unitSize: 1000,
  },
  {
    id: "ig-likes",
    platform: "instagram",
    type: "likes",
    name: "Pëlqime Instagram",
    description: "Pëlqime për postime ose Reels.",
    minQuantity: 50,
    maxQuantity: 100000,
    pricePerUnit: 1.2,
    unitSize: 1000,
  },
  {
    id: "ig-views",
    platform: "instagram",
    type: "views",
    name: "Shikime Reels",
    description: "Shikime për video dhe Reels.",
    minQuantity: 500,
    maxQuantity: 500000,
    pricePerUnit: 0.8,
    unitSize: 1000,
  },
  {
    id: "fb-likes",
    platform: "facebook",
    type: "likes",
    name: "Pëlqime Faqe/Postim",
    description: "Pëlqime për faqe ose postime Facebook.",
    minQuantity: 100,
    maxQuantity: 50000,
    pricePerUnit: 2.0,
    unitSize: 1000,
  },
  {
    id: "fb-followers",
    platform: "facebook",
    type: "followers",
    name: "Ndjekës Faqe",
    description: "Ndjekës për faqen tuaj Facebook.",
    minQuantity: 100,
    maxQuantity: 30000,
    pricePerUnit: 3.0,
    unitSize: 1000,
  },
  {
    id: "yt-subs",
    platform: "youtube",
    type: "subscribers",
    name: "Abonentë YouTube",
    description: "Abonentë për kanalin tuaj.",
    minQuantity: 50,
    maxQuantity: 20000,
    pricePerUnit: 8.0,
    unitSize: 1000,
  },
  {
    id: "yt-views",
    platform: "youtube",
    type: "views",
    name: "Shikime Video",
    description: "Shikime për video YouTube.",
    minQuantity: 1000,
    maxQuantity: 1000000,
    pricePerUnit: 1.5,
    unitSize: 1000,
  },
  {
    id: "yt-likes",
    platform: "youtube",
    type: "likes",
    name: "Pëlqime Video",
    description: "Pëlqime për video YouTube.",
    minQuantity: 100,
    maxQuantity: 100000,
    pricePerUnit: 2.0,
    unitSize: 1000,
  },
  {
    id: "tt-followers",
    platform: "tiktok",
    type: "followers",
    name: "Ndjekës TikTok",
    description: "Ndjekës për profilin TikTok.",
    minQuantity: 100,
    maxQuantity: 100000,
    pricePerUnit: 3.5,
    unitSize: 1000,
  },
  {
    id: "tt-likes",
    platform: "tiktok",
    type: "likes",
    name: "Pëlqime TikTok",
    description: "Pëlqime për video TikTok.",
    minQuantity: 100,
    maxQuantity: 500000,
    pricePerUnit: 1.0,
    unitSize: 1000,
  },
  {
    id: "tt-views",
    platform: "tiktok",
    type: "views",
    name: "Shikime TikTok",
    description: "Shikime për video TikTok.",
    minQuantity: 1000,
    maxQuantity: 1000000,
    pricePerUnit: 0.5,
    unitSize: 1000,
  },
  {
    id: "tw-followers",
    platform: "twitter",
    type: "followers",
    name: "Ndjekës X",
    description: "Ndjekës për profilin X (Twitter).",
    minQuantity: 100,
    maxQuantity: 50000,
    pricePerUnit: 4.0,
    unitSize: 1000,
  },
  {
    id: "tg-members",
    platform: "telegram",
    type: "members",
    name: "Anëtarë Kanal",
    description: "Anëtarë për kanal ose grup Telegram.",
    minQuantity: 100,
    maxQuantity: 50000,
    pricePerUnit: 2.5,
    unitSize: 1000,
  },
  {
    id: "twitch-followers",
    platform: "twitch",
    type: "followers",
    name: "Ndjekës Twitch",
    description: "Ndjekës për kanalin tënd Twitch.",
    minQuantity: 100,
    maxQuantity: 100000,
    pricePerUnit: 3.5,
    unitSize: 1000,
  },
  {
    id: "twitch-views",
    platform: "twitch",
    type: "views",
    name: "Shikime Stream",
    description: "Shikime për transmetime live.",
    minQuantity: 500,
    maxQuantity: 500000,
    pricePerUnit: 1.2,
    unitSize: 1000,
  },
  {
    id: "li-followers",
    platform: "linkedin",
    type: "followers",
    name: "Ndjekës LinkedIn",
    description: "Ndjekës për profilin profesional LinkedIn.",
    minQuantity: 100,
    maxQuantity: 30000,
    pricePerUnit: 5.0,
    unitSize: 1000,
  },
  {
    id: "li-likes",
    platform: "linkedin",
    type: "likes",
    name: "Pëlqime Postim",
    description: "Pëlqime për postime LinkedIn.",
    minQuantity: 50,
    maxQuantity: 50000,
    pricePerUnit: 3.0,
    unitSize: 1000,
  },
];

export function getServicesByPlatform(platform: PlatformId): ServiceItem[] {
  return SERVICES.filter((s) => s.platform === platform);
}

export function getServiceById(id: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function calculatePrice(
  service: ServiceItem,
  quantity: number
): number {
  return (quantity / service.unitSize) * service.pricePerUnit;
}

export { SERVICE_METRIC_LABELS as SERVICE_TYPE_LABELS } from "./service-labels";
