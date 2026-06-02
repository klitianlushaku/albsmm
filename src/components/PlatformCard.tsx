"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Platform } from "@/lib/platforms";
import { PlatformIcon } from "./PlatformIcon";

export const PLATFORM_CARD_WIDTH = 380;
const CARD_ASPECT = 480 / 380;

export function getPlatformCardWidth(viewportW: number): number {
  const sidePadding = 32;
  const available = viewportW - sidePadding;
  if (viewportW < 400) return Math.min(280, Math.max(260, available));
  if (viewportW < 640) return Math.min(300, available);
  if (viewportW < 1024) return 340;
  return PLATFORM_CARD_WIDTH;
}

export function getPlatformCardHeight(width: number): number {
  return Math.round(width * CARD_ASPECT);
}

interface PlatformCardProps {
  platform: Platform;
  width?: number;
}

const GRADIENT_CARD_IDS = new Set(["instagram", "tiktok"]);

export function PlatformCard({ platform, width = PLATFORM_CARD_WIDTH }: PlatformCardProps) {
  const height = getPlatformCardHeight(width);
  const iconZoneHeight = height * 0.4;
  const useGradient = GRADIENT_CARD_IDS.has(platform.id);

  return (
    <Link
      href={`/platform/${platform.id}`}
      className="group relative flex h-full w-full flex-shrink-0 flex-col overflow-hidden rounded-[1.5rem] p-5 shadow-lg transition-shadow duration-300 hover:shadow-2xl min-[640px]:rounded-[2rem] min-[640px]:p-7 sm:p-8"
      style={{
        ...(useGradient
          ? { background: platform.gradient }
          : { backgroundColor: platform.color }),
        width,
        height,
        minHeight: height,
      }}
    >
      {useGradient && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/5"
          aria-hidden
        />
      )}
      {/* Text — top ~55% */}
      <div className="relative z-10 max-h-[52%] shrink-0">
        <h2 className="text-base font-bold leading-snug tracking-tight text-white min-[640px]:text-lg sm:text-xl">
          {platform.headline}
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-white/85 line-clamp-4 min-[640px]:mt-2 min-[640px]:text-sm">
          {platform.description}
        </p>
      </div>

      {/* Icon — ~40% of card, centered at bottom */}
      <motion.div
        className="absolute left-1/2 z-10 flex -translate-x-1/2 items-end justify-center"
        style={{
          bottom: width < 340 ? "2.75rem" : "3.25rem",
          width: "72%",
          height: iconZoneHeight,
        }}
        whileHover={{ scale: 1.04 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
      >
        <PlatformIcon
          icon={platform.icon}
          className="h-full w-full drop-shadow-lg"
        />
      </motion.div>

      {/* Tag — bottom left */}
      <span className="absolute bottom-4 left-5 z-10 inline-flex w-fit rounded-full bg-white/25 px-2.5 py-1 text-[9px] font-bold tracking-[0.12em] text-white backdrop-blur-sm min-[640px]:bottom-6 min-[640px]:left-7 min-[640px]:px-3 min-[640px]:py-1.5 min-[640px]:text-[10px] sm:bottom-7 sm:left-8 sm:px-4 sm:py-2 sm:text-[11px]">
        {platform.tag}
      </span>
    </Link>
  );
}
