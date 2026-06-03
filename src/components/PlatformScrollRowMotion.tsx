"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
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

type TouchAxis = "x" | "y" | null;

function getHorizontalWheelDelta(e: WheelEvent): number {
  if (e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    return e.deltaY;
  }
  if (Math.abs(e.deltaX) >= Math.abs(e.deltaY) * 0.45) {
    return e.deltaX;
  }
  return 0;
}

function isTrackPinned(
  rect: DOMRect,
  stickyTop: number,
  vh: number
): boolean {
  return rect.top <= stickyTop + 6 && rect.bottom >= vh * 0.42;
}

export function PlatformScrollRowMotion() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<{ x: number; y: number; axis: TouchAxis }>({
    x: 0,
    y: 0,
    axis: null,
  });
  const dragRef = useRef<{ active: boolean; x: number }>({
    active: false,
    x: 0,
  });

  const total = PLATFORMS.length;
  const extraCards = Math.max(0, total - PLATFORMS_VISIBLE_INITIALLY);

  const [viewportW, setViewportW] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [progress, setProgress] = useState(0);

  const cardWidth = getPlatformCardWidth(viewportW);
  const cardHeight = getPlatformCardHeight(cardWidth);
  const slot = cardWidth + GAP;
  const stickyTop = 80;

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
    const update = () => setViewportW(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /** Desktop: horizontal wheel / trackpad + click-drag left/right */
  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky || extraCards === 0) return;

    const drive = (delta: number) => {
      if (Math.abs(delta) < 0.5) return;
      window.scrollBy({ top: delta, behavior: "auto" });
    };

    const inZone = () => {
      const rect = track.getBoundingClientRect();
      return isTrackPinned(rect, stickyTop, window.innerHeight);
    };

    const onWheel = (e: WheelEvent) => {
      if (!inZone()) return;
      const horizontal = getHorizontalWheelDelta(e);
      if (Math.abs(horizontal) < 1) return;
      e.preventDefault();
      drive(horizontal * 1.05);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!inZone() || e.touches.length !== 1) return;
      const t = e.touches[0];
      touchRef.current = { x: t.clientX, y: t.clientY, axis: null };
    };

    const onTouchMove = (e: TouchEvent) => {
      const state = touchRef.current;
      if (state.axis === null && e.touches.length === 1) {
        const t = e.touches[0];
        const dx = t.clientX - state.x;
        const dy = t.clientY - state.y;
        if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
          state.axis = Math.abs(dx) > Math.abs(dy) * 1.05 ? "x" : "y";
        }
      }
      if (state.axis !== "x" || e.touches.length !== 1) return;
      e.preventDefault();
      const t = e.touches[0];
      const dx = t.clientX - state.x;
      drive(-dx * 1.45);
      state.x = t.clientX;
      state.y = t.clientY;
    };

    const resetTouch = () => {
      touchRef.current = { x: 0, y: 0, axis: null };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 || !inZone()) return;
      dragRef.current = { active: true, x: e.clientX };
      sticky.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.x;
      if (Math.abs(dx) < 1) return;
      e.preventDefault();
      drive(-dx * 1.35);
      dragRef.current.x = e.clientX;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;
      try {
        sticky.releasePointerCapture(e.pointerId);
      } catch {
        /* already released */
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    sticky.addEventListener("touchstart", onTouchStart, { passive: true });
    sticky.addEventListener("touchmove", onTouchMove, { passive: false });
    sticky.addEventListener("touchend", resetTouch);
    sticky.addEventListener("touchcancel", resetTouch);
    sticky.addEventListener("pointerdown", onPointerDown);
    sticky.addEventListener("pointermove", onPointerMove);
    sticky.addEventListener("pointerup", onPointerUp);
    sticky.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.removeEventListener("wheel", onWheel);
      sticky.removeEventListener("touchstart", onTouchStart);
      sticky.removeEventListener("touchmove", onTouchMove);
      sticky.removeEventListener("touchend", resetTouch);
      sticky.removeEventListener("touchcancel", resetTouch);
      sticky.removeEventListener("pointerdown", onPointerDown);
      sticky.removeEventListener("pointermove", onPointerMove);
      sticky.removeEventListener("pointerup", onPointerUp);
      sticky.removeEventListener("pointercancel", onPointerUp);
    };
  }, [extraCards, stickyTop]);

  const trackHeight =
    extraCards > 0
      ? `${80 + extraCards * SCROLL_VH_PER_EXTRA_CARD}vh`
      : "auto";

  const padding = 32;
  const startX = padding;
  const endX = Math.min(padding, viewportW - total * slot - padding);
  const rowX = useTransform(smoothProgress, [0, 1], [startX, endX]);

  const stickyHeight =
    extraCards > 0
      ? `max(${cardHeight + 80}px, calc(100vh - 5rem))`
      : cardHeight + 64;

  return (
    <div
      ref={trackRef}
      className="platform-scroll-track relative mt-10 w-full"
      style={{ height: extraCards > 0 ? trackHeight : undefined }}
    >
      <div
        ref={stickyRef}
        className="platform-scroll-sticky sticky top-16 z-10 relative w-full cursor-grab overflow-hidden active:cursor-grabbing sm:top-20"
        style={{ height: stickyHeight, touchAction: "pan-y pinch-zoom" }}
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
                PLATFORMS_VISIBLE_INITIALLY + revealProgress * extraCards;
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
