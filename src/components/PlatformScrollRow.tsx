"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
const CARD_ENTER_X = 110;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/** 0 → hidden off to the right, 1 → fully in place */
function getCardReveal(
  index: number,
  progress: number,
  extraCards: number
): number {
  if (index < PLATFORMS_VISIBLE_INITIALLY) return 1;
  if (extraCards <= 0) return 1;
  const slot = (index - PLATFORMS_VISIBLE_INITIALLY + 1) / extraCards;
  const start = slot - 1 / extraCards;
  const span = 1 / extraCards;
  return clamp((progress - start) / span, 0, 1);
}

function isTrackActive(rect: DOMRect, stickyTop: number): boolean {
  const vh = window.innerHeight;
  return rect.top <= stickyTop + 8 && rect.bottom >= vh * 0.35;
}

export function PlatformScrollRow() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reduceMotion = useReducedMotion();
  const total = PLATFORMS.length;
  const extraCards = Math.max(0, total - PLATFORMS_VISIBLE_INITIALLY);

  const [mounted, setMounted] = useState(false);
  const [viewportW, setViewportW] = useState(390);
  const [progress, setProgress] = useState(0);

  const cardWidth = getPlatformCardWidth(viewportW);
  const cardHeight = getPlatformCardHeight(cardWidth);
  const slot = cardWidth + GAP;
  const stickyTop = viewportW >= 640 ? 80 : 64;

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
    setMounted(true);
    setViewportW(window.innerWidth);
    setProgress(scrollYProgress.get());
  }, [scrollYProgress]);

  useEffect(() => {
    const update = () => setViewportW(window.innerWidth);
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /** Horizontal swipe / trackpad → scroll page down through the sticky track */
  useEffect(() => {
    if (!mounted || reduceMotion || extraCards === 0) return;

    const WHEEL_SCALE = 1.15;
    const TOUCH_SCALE = 1.4;

    const onWheel = (e: WheelEvent) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (!isTrackActive(rect, stickyTop)) return;

      const horizontal =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) * 0.6
          ? e.deltaX
          : e.shiftKey
            ? e.deltaY
            : 0;

      if (Math.abs(horizontal) < 2) return;

      e.preventDefault();
      window.scrollBy({ top: horizontal * WHEEL_SCALE, behavior: "auto" });
    };

    const onTouchStart = (e: TouchEvent) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (!isTrackActive(rect, stickyTop)) return;
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      const start = touchStart.current;
      if (!start) return;

      const dx = start.x - e.touches[0].clientX;
      const dy = start.y - e.touches[0].clientY;

      if (Math.abs(dx) <= Math.abs(dy) * 1.1) return;

      e.preventDefault();
      window.scrollBy({ top: dx * TOUCH_SCALE, behavior: "auto" });
      touchStart.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const onTouchEnd = () => {
      touchStart.current = null;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    const sticky = stickyRef.current;
    sticky?.addEventListener("touchstart", onTouchStart, { passive: true });
    sticky?.addEventListener("touchmove", onTouchMove, { passive: false });
    sticky?.addEventListener("touchend", onTouchEnd);
    sticky?.addEventListener("touchcancel", onTouchEnd);

    return () => {
      window.removeEventListener("wheel", onWheel);
      sticky?.removeEventListener("touchstart", onTouchStart);
      sticky?.removeEventListener("touchmove", onTouchMove);
      sticky?.removeEventListener("touchend", onTouchEnd);
      sticky?.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [mounted, reduceMotion, extraCards, stickyTop]);

  const trackHeight =
    extraCards > 0
      ? `${80 + extraCards * SCROLL_VH_PER_EXTRA_CARD}vh`
      : "auto";

  const padding = 32;
  const startX = padding;
  const endX = Math.min(padding, viewportW - total * slot - padding);
  const rowX = useTransform(smoothProgress, [0, 1], [startX, endX]);

  const renderCard = useCallback(
    (index: number) => {
      const platform = PLATFORMS[index];
      const reveal = getCardReveal(index, progress, extraCards);
      const enterX = (1 - reveal) * CARD_ENTER_X;

      return (
        <motion.div
          key={platform.id}
          className="flex-shrink-0"
          style={{ width: cardWidth }}
          initial={false}
          animate={{
            x: enterX,
            opacity: 0.35 + reveal * 0.65,
            scale: 0.92 + reveal * 0.08,
          }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 24,
            mass: 0.5,
          }}
        >
          <PlatformCard platform={platform} width={cardWidth} />
        </motion.div>
      );
    },
    [cardWidth, progress, extraCards]
  );

  const snapRow = (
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

  if (!mounted || reduceMotion) {
    return snapRow;
  }

  const stickyHeight = extraCards > 0
    ? `max(${cardHeight + 80}px, calc(100vh - ${stickyTop}px))`
    : cardHeight + 64;

  return (
    <div
      ref={trackRef}
      className="platform-scroll-track relative mt-10 w-full"
      style={{ height: extraCards > 0 ? trackHeight : undefined }}
    >
      <div
        ref={stickyRef}
        className="platform-scroll-sticky sticky top-16 z-10 relative w-full overflow-hidden sm:top-20"
        style={{ height: stickyHeight }}
      >
        <motion.div
          className="flex h-full items-center gap-3 will-change-transform"
          style={{ x: rowX }}
        >
          {PLATFORMS.map((_, i) => renderCard(i))}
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
