"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  PLATFORMS,
  PLATFORMS_VISIBLE_INITIALLY,
} from "@/lib/platforms";
import {
  PlatformCard,
  getPlatformCardHeight,
  getPlatformCardWidth,
} from "./PlatformCard";

const GAP = 12;
const SCROLL_VH_PER_EXTRA_CARD = 45;

export function PlatformScrollRow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const total = PLATFORMS.length;
  const extraCards = Math.max(0, total - PLATFORMS_VISIBLE_INITIALLY);

  const [viewportW, setViewportW] = useState(1200);
  const [progress, setProgress] = useState(0);

  const cardWidth = getPlatformCardWidth(viewportW);
  const cardHeight = getPlatformCardHeight(cardWidth);
  const slot = cardWidth + GAP;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.45,
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
  });

  useEffect(() => {
    setProgress(scrollYProgress.get());
  }, [scrollYProgress]);

  useEffect(() => {
    const update = () => setViewportW(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Shorter track: only scroll to reveal cards after the first 4
  const trackHeight =
    extraCards > 0
      ? `${80 + extraCards * SCROLL_VH_PER_EXTRA_CARD}vh`
      : "auto";

  const padding = 32;
  // Start: first 4 cards in place (row aligned left)
  const startX = padding;
  // End: slide left until remaining cards (5–8) enter from the right
  const endX = Math.min(padding, viewportW - total * slot - padding);

  const rowX = useTransform(smoothProgress, [0, 1], [startX, endX]);

  if (reduceMotion) {
    return (
      <div className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-4 scrollbar-hide sm:mt-10">
        {PLATFORMS.map((platform) => (
          <div
            key={platform.id}
            className="flex-shrink-0 snap-center"
            style={{ width: cardWidth }}
          >
            <PlatformCard platform={platform} width={cardWidth} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={trackRef}
      className="relative mt-10 w-full"
      style={{ height: extraCards > 0 ? trackHeight : undefined }}
    >
      <div
        className="sticky top-16 z-10 relative w-full overflow-hidden sm:top-20"
        style={{
          height:
            extraCards > 0
              ? `max(${cardHeight + 80}px, calc(100dvh - 5rem))`
              : cardHeight + 64,
        }}
      >
        <motion.div
          className="flex h-full items-center gap-3 will-change-transform"
          style={{ x: rowX }}
        >
          {PLATFORMS.map((platform) => (
            <div
              key={platform.id}
              className="flex-shrink-0"
              style={{ width: cardWidth }}
            >
              <PlatformCard platform={platform} width={cardWidth} />
            </div>
          ))}
        </motion.div>

        <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 sm:bottom-8 sm:gap-2">
          {PLATFORMS.map((p, i) => {
            const alwaysVisible = i < PLATFORMS_VISIBLE_INITIALLY;
            const revealProgress =
              (progress * extraCards) / Math.max(1, extraCards);
            const active =
              alwaysVisible ||
              i <
                PLATFORMS_VISIBLE_INITIALLY +
                  revealProgress * extraCards;
            return (
              <div
                key={p.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  active ? "w-6 bg-[#0a0f1a]" : "w-1.5 bg-[#0a0f1a]/25"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
