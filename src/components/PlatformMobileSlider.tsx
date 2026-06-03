"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PLATFORMS } from "@/lib/platforms";
import {
  PlatformCard,
  getPlatformCardHeight,
  getPlatformCardWidth,
} from "./PlatformCard";

const AUTO_MS = 4000;
const PAUSE_AFTER_INTERACTION_MS = AUTO_MS * 2;
const GAP = 12;

export function PlatformMobileSlider() {
  const reduceMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pauseUntilRef = useRef(0);
  const userScrollingRef = useRef(false);
  const scrollEndTimer = useRef<number | null>(null);
  const indexRef = useRef(0);

  const total = PLATFORMS.length;
  const [index, setIndex] = useState(0);
  const [viewportW, setViewportW] = useState(390);

  const cardWidth = getPlatformCardWidth(viewportW);
  const cardHeight = getPlatformCardHeight(cardWidth);
  const slot = cardWidth + GAP;
  const platform = PLATFORMS[index];

  const pauseAuto = useCallback(() => {
    pauseUntilRef.current = Date.now() + PAUSE_AFTER_INTERACTION_MS;
  }, []);

  const scrollToIndex = useCallback(
    (target: number, smooth: boolean) => {
      const el = scrollerRef.current;
      if (!el) return;
      const normalized = ((target % total) + total) % total;
      el.scrollTo({
        left: normalized * slot,
        behavior: smooth && !reduceMotion ? "smooth" : "auto",
      });
      setIndex(normalized);
    },
    [slot, total, reduceMotion]
  );

  const goTo = useCallback(
    (target: number) => {
      scrollToIndex(target, true);
      pauseAuto();
    },
    [scrollToIndex, pauseAuto]
  );

  const goNext = useCallback(() => {
    goTo(index + 1);
  }, [goTo, index]);

  const goPrev = useCallback(() => {
    goTo(index - 1);
  }, [goTo, index]);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    setViewportW(window.innerWidth);
    const onResize = () => setViewportW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: indexRef.current * slot, behavior: "auto" });
  }, [cardWidth, slot]);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      if (userScrollingRef.current) return;
      const next = (indexRef.current + 1) % total;
      scrollToIndex(next, true);
    }, AUTO_MS);

    return () => window.clearInterval(timer);
  }, [total, reduceMotion, scrollToIndex]);

  const onScroll = () => {
    userScrollingRef.current = true;
    pauseAuto();

    if (scrollEndTimer.current) {
      window.clearTimeout(scrollEndTimer.current);
    }

    scrollEndTimer.current = window.setTimeout(() => {
      const el = scrollerRef.current;
      if (!el) return;
      const nearest = Math.round(el.scrollLeft / slot);
      const clamped = Math.max(0, Math.min(total - 1, nearest));
      setIndex(clamped);
      userScrollingRef.current = false;
    }, 120);
  };

  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      className="platform-mobile-slider relative mt-8 sm:mt-10"
      aria-roledescription="carousel"
      aria-label="Platformat sociale"
    >
      <div className="relative overflow-hidden" style={{ height: cardHeight }}>
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className="platform-scroll-snap flex h-full snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide sm:px-8"
        >
          {PLATFORMS.map((p, i) => (
            <motion.div
              key={p.id}
              className="flex-shrink-0 snap-start"
              style={{ width: cardWidth }}
              animate={{
                scale: i === index ? 1 : 0.97,
                opacity: i === index ? 1 : 0.88,
              }}
              transition={transition}
            >
              <PlatformCard platform={p} width={cardWidth} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-5 flex max-w-md items-center justify-between gap-3 px-4 sm:px-8">
        <button
          type="button"
          onClick={goPrev}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8ecf1] bg-white text-[#0a0f1a] shadow-sm transition hover:border-[#0a0f1a]/15 hover:shadow-md active:scale-95"
          aria-label="Platforma e mëparshme"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </button>

        <div className="flex min-w-0 flex-1 flex-col items-center gap-2">
          <div
            className="flex max-w-[220px] flex-wrap items-center justify-center gap-1.5"
            role="tablist"
            aria-label="Zgjidh platformën"
          >
            {PLATFORMS.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={p.name}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-6 bg-[#0a0f1a]"
                    : "w-1.5 bg-[#0a0f1a]/20"
                }`}
              />
            ))}
          </div>
          <p className="text-[11px] font-medium tracking-wide text-[#5c6578]">
            <span className="text-[#0a0f1a]">{platform.name}</span>
            <span className="mx-1.5 text-[#c8f031]">·</span>
            {index + 1} / {total}
          </p>
        </div>

        <button
          type="button"
          onClick={goNext}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e8ecf1] bg-white text-[#0a0f1a] shadow-sm transition hover:border-[#0a0f1a]/15 hover:shadow-md active:scale-95"
          aria-label="Platforma tjetër"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

/** Placeholder — tight row like desktop */
export function PlatformMobileSliderPlaceholder() {
  return (
    <div className="mt-8 px-4 sm:mt-10 sm:px-8">
      <div className="flex gap-3 overflow-hidden">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-[360px] w-[280px] shrink-0 animate-pulse rounded-[1.5rem] bg-[#e8ecf1]"
            style={{ opacity: 1 - i * 0.15 }}
          />
        ))}
      </div>
    </div>
  );
}
