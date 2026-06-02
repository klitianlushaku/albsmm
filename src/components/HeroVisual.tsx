"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

/** 3D-style accent — lime → teal gradient, Payop-inspired shape */
export function HeroVisual({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`relative mx-auto w-full max-w-[min(100%,520px)] shrink-0 select-none ${className}`}
      aria-hidden
      animate={
        reduceMotion ? undefined : { y: [0, -12, 0], rotate: [0, 1.5, 0] }
      }
      transition={
        reduceMotion
          ? undefined
          : { duration: 7, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <svg
        viewBox="0 0 520 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_32px_64px_rgba(10,15,26,0.12)]"
      >
        <defs>
          <linearGradient id="tubeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c8f031" />
            <stop offset="45%" stopColor="#9ed929" />
            <stop offset="100%" stopColor="#3d9b7a" />
          </linearGradient>
          <linearGradient id="tubeShade" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0a0f1a" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Shadow on floor */}
        <ellipse
          cx="280"
          cy="430"
          rx="160"
          ry="28"
          fill="#0a0f1a"
          opacity="0.06"
        />

        {/* Main C-shaped tube — thick stroke simulating 3D pipe */}
        <path
          d="M120 380 C 40 300, 40 180, 120 100 C 200 30, 340 30, 400 100 C 460 170, 460 280, 380 340"
          stroke="url(#tubeGrad)"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          filter="url(#softGlow)"
        />
        <path
          d="M120 380 C 40 300, 40 180, 120 100 C 200 30, 340 30, 400 100 C 460 170, 460 280, 380 340"
          stroke="url(#tubeShade)"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />

        {/* Inner highlight strip */}
        <path
          d="M135 365 C 70 295, 75 195, 135 125 C 205 65, 320 65, 375 120"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />

        {/* Front cap / button disc */}
        <circle cx="395" cy="118" r="58" fill="url(#tubeGrad)" />
        <circle cx="395" cy="118" r="48" fill="#0a0f1a" opacity="0.12" />
        <circle cx="395" cy="118" r="40" fill="#f4f6f9" opacity="0.95" />
        <circle cx="395" cy="118" r="32" fill="url(#tubeGrad)" />
      </svg>

      {/* Arrow button overlay */}
      <div className="absolute left-[66%] top-[18%] flex h-14 w-14 items-center justify-center rounded-full bg-[#0a0f1a] text-[#c8f031] shadow-lg sm:h-16 sm:w-16">
        <ArrowRight className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={2.5} />
      </div>
    </motion.div>
  );
}
