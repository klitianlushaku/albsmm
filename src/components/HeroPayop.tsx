"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { HeroVisual } from "@/components/HeroVisual";
import { useScrolled } from "@/hooks/use-scrolled";
import { fadeUpSm } from "@/lib/motion";

const heroContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

function HeroGrid({ heroWordmarkHidden }: { heroWordmarkHidden: boolean }) {
  return (
    <div className="hero-payop-grid mx-auto grid max-w-[90rem] gap-10 px-5 pb-12 pt-10 sm:px-8 sm:pt-12 lg:grid-cols-2 lg:items-stretch lg:gap-8 lg:px-12 lg:pb-20 lg:pt-16">
      {/* Left column */}
      <div className="flex flex-col justify-between gap-10 lg:min-h-[min(75vh,760px)]">
        <h2
          style={{ fontSize: 'clamp(4.25rem,15vw,8.5rem)' }}
          className={`hero-wordmark text-3xl sm:text-4xl font-bold lowercase tracking-tight text-[#0a0f1a] transition-opacity duration-300 ${
            heroWordmarkHidden ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
          aria-hidden={heroWordmarkHidden}
        >
          rrituSmm
        </h2>
        <p className="hero-subcopy max-w-md text-[#5c6578] lg:pb-4">
          Motor i fuqishëm për rritjen e audiencës — followers, likes dhe
          views për çdo platformë kryesore, me pagesë të sigurt dhe panel në
          shqip.
        </p>
      </div>

      {/* Right column */}
      <div className="flex flex-col gap-6 lg:relative lg:min-h-[min(75vh,760px)]">
        <h1 className="hero-headline w-full font-bold leading-[1.08] tracking-tight text-[#0a0f1a]">
          Platformë për rritjen e audiencës në rrjetet sociale
        </h1>

        <div className="hero-visual-wrap relative flex justify-center lg:absolute lg:right-0 lg:bottom-0 lg:justify-end lg:pt-8">
          <HeroVisual className="max-h-[min(52vw,320px)] w-auto sm:max-h-[360px] lg:max-h-none lg:max-w-[min(100%,480px)]" />
        </div>

        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-auto">
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full bg-[#0a0f1a] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1a2234]"
          >
            Shiko shërbimet
          </Link>
          <Link
            href="/orders"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#0a0f1a] bg-white px-7 py-3.5 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#f4f6f9]"
          >
            Porositë e mia
          </Link>
        </div>
      </div>
    </div>
  );
}

export function HeroPayop() {
  const reduceMotion = useReducedMotion();
  const scrolled = useScrolled(24);
  const grid = <HeroGrid heroWordmarkHidden={scrolled} />;

  return (
    <section className="border-b border-[#e8ecf1] bg-white">
      {reduceMotion ? (
        grid
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={heroContainer}
        >
          <motion.div variants={fadeUpSm}>{grid}</motion.div>
        </motion.div>
      )}
    </section>
  );
}
