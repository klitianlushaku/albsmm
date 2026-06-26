"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Flame,
  Play,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const LIME = "#84ff00";
const LIME_SOFT = "#c8f031";

function MiniChart({
  coords,
  color = LIME,
  id,
}: {
  coords: readonly [number, number][];
  color?: string;
  id: string;
}) {
  const linePoints = coords.map(([x, y]) => `${x},${y}`).join(" ");
  const areaPath = `M0,38 ${coords.map(([x, y]) => `L${x},${y}`).join(" ")} L120,38 Z`;

  return (
    <svg viewBox="0 0 120 40" className="h-10 w-full" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${id})`} />
      <polyline
        points={linePoints}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[2.4rem] border border-white/20 bg-[#0a0f1a] p-[7px] shadow-[0_40px_80px_-20px_rgba(10,15,26,0.45),0_0_0_1px_rgba(255,255,255,0.06)_inset] ${className}`}
    >
      <div className="absolute left-1/2 top-[10px] z-20 h-[22px] w-[72px] -translate-x-1/2 rounded-full bg-[#0a0f1a]" />
      <div className="overflow-hidden rounded-[2rem] bg-[#111827]">{children}</div>
    </div>
  );
}

function FloatingBadge({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={`absolute z-30 flex items-center gap-1.5 rounded-full border border-white/40 bg-white/75 px-3 py-1.5 text-[11px] font-semibold text-[#0a0f1a] shadow-[0_8px_32px_rgba(10,15,26,0.12)] backdrop-blur-xl sm:text-xs ${className}`}
      animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
      transition={
        reduceMotion
          ? undefined
          : { duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay }
      }
    >
      {children}
    </motion.div>
  );
}

function GlassWidget({
  title,
  value,
  trend,
  className = "",
}: {
  title: string;
  value: string;
  trend: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-white/30 bg-white/60 px-3 py-2 shadow-lg backdrop-blur-md ${className}`}
    >
      <p className="text-[9px] font-medium uppercase tracking-wide text-[#5c6578]">{title}</p>
      <div className="mt-0.5 flex items-center gap-1">
        <span className="text-sm font-bold text-[#0a0f1a]">{value}</span>
        <span className="flex items-center text-[10px] font-semibold text-emerald-600">
          <ArrowUpRight className="h-3 w-3" />
          {trend}
        </span>
      </div>
    </div>
  );
}

function InstagramScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-col bg-gradient-to-b from-[#1a1028] via-[#2d1b4e] to-[#111827] p-3 pt-7 text-white sm:p-4 sm:pt-8 ${
        compact ? "min-h-[380px]" : "min-h-[420px] sm:min-h-[460px]"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] p-[2px]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#1a1028] text-xs font-bold">
            AL
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">@rrituSmm.client</p>
          <p className="text-[10px] text-white/55">Creator · Verified</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1 text-center sm:mt-5 sm:gap-2">
        <div>
          <p className="text-sm font-bold sm:text-base">847</p>
          <p className="text-[8px] text-white/50 sm:text-[9px]">Posts</p>
        </div>
        <div>
          <motion.p
            className="text-sm font-bold text-[#84ff00] sm:text-base"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            50.2K
          </motion.p>
          <p className="text-[8px] text-white/50 sm:text-[9px]">Followers</p>
        </div>
        <div>
          <p className="text-sm font-bold sm:text-base">1.2K</p>
          <p className="text-[8px] text-white/50 sm:text-[9px]">Following</p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-medium text-white/70">Engagement</p>
          <span className="flex items-center gap-0.5 text-[10px] font-semibold text-[#84ff00]">
            <TrendingUp className="h-3 w-3" /> +18.4%
          </span>
        </div>
        <MiniChart
          id="ig-engagement"
          coords={[
            [0, 32],
            [20, 28],
            [40, 24],
            [60, 18],
            [80, 12],
            [100, 8],
            [120, 4],
          ]}
        />
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="text-[10px] text-white/60">Reels Views</p>
        <p className="mt-1 text-lg font-bold">2.4M</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#f58529] to-[#dd2a7b]"
            animate={{ width: ["45%", "92%"] }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          />
        </div>
      </div>

      {!compact && (
        <div className="mt-auto flex gap-1 pt-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="aspect-square flex-1 rounded-md bg-white/10" />
          ))}
        </div>
      )}
    </div>
  );
}

function TikTokScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative flex flex-col bg-[#0a0a0a] p-3 pt-7 text-white sm:p-4 sm:pt-8 ${
        compact ? "min-h-[380px]" : "min-h-[480px] sm:min-h-[520px]"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#84ff00]/15 to-transparent" />
      <p className="relative text-[10px] font-semibold uppercase tracking-widest text-[#84ff00]">
        Analytics
      </p>
      <motion.p
        className="relative mt-2 text-4xl font-bold tracking-tight sm:text-[2.75rem]"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        128.4K
      </motion.p>
      <p className="relative text-xs text-white/55">Followers · Live</p>

      <div className="relative mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <div className="flex items-start gap-3">
          <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-white/10">
            <Play className="absolute inset-0 m-auto h-5 w-5 text-white/80" fill="currentColor" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold">Viral Reel #47</p>
            <p className="mt-1 text-[10px] text-white/50">Last 7 days</p>
            <div className="mt-2 flex gap-3 text-[10px]">
              <span>
                <strong className="text-white">4.2M</strong> views
              </span>
              <span>
                <strong className="text-[#84ff00]">892K</strong> likes
              </span>
            </div>
          </div>
          <Flame className="h-4 w-4 shrink-0 text-orange-400" />
        </div>
      </div>

      <div className="relative mt-4 rounded-2xl border border-[#84ff00]/20 bg-[#84ff00]/[0.06] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-medium text-white/70">Growth Rate</p>
          <span className="rounded-full bg-[#84ff00]/20 px-2 py-0.5 text-[9px] font-bold text-[#84ff00]">
            Trending
          </span>
        </div>
        <MiniChart
          id="tiktok-growth"
          coords={[
            [0, 36],
            [15, 32],
            [30, 28],
            [45, 22],
            [60, 16],
            [75, 10],
            [90, 6],
            [105, 4],
            [120, 2],
          ]}
        />
        <div className="mt-2 flex justify-between text-[10px] text-white/45">
          <span>Mon</span>
          <span>Today</span>
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white/5 p-2.5">
          <p className="text-[9px] text-white/50">Avg. Watch</p>
          <p className="text-sm font-bold">94%</p>
        </div>
        <div className="rounded-xl bg-white/5 p-2.5">
          <p className="text-[9px] text-white/50">Shares</p>
          <p className="text-sm font-bold text-[#84ff00]">+12.8K</p>
        </div>
      </div>
    </div>
  );
}

function YouTubeScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-col bg-[#0f0f0f] p-3 pt-7 text-white sm:p-4 sm:pt-8 ${
        compact ? "min-h-[380px]" : "min-h-[420px] sm:min-h-[460px]"
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-xs font-bold">
          YT
        </div>
        <div>
          <p className="text-xs font-semibold">Channel Studio</p>
          <p className="text-[10px] text-white/45">Last 28 days</p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <p className="text-[10px] text-white/55">Subscribers</p>
        <motion.p
          className="text-2xl font-bold text-[#84ff00]"
          animate={{ opacity: [1, 0.85, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          24,850
        </motion.p>
        <p className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-emerald-400">
          <ArrowUpRight className="h-3 w-3" /> +850 this week
        </p>
      </div>

      <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <p className="text-[10px] text-white/55">Watch Time</p>
        <MiniChart
          id="yt-watch"
          color="#ff4444"
          coords={[
            [0, 34],
            [25, 30],
            [50, 26],
            [75, 18],
            [100, 14],
            [120, 8],
          ]}
        />
        <p className="mt-1 text-sm font-semibold">1,240 hrs</p>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-white/5 p-2.5">
          <p className="text-[9px] text-white/50">Views</p>
          <p className="text-sm font-bold">892K</p>
        </div>
        <div className="rounded-lg bg-white/5 p-2.5">
          <p className="text-[9px] text-white/50">Revenue</p>
          <p className="text-sm font-bold text-[#84ff00]">€1,420</p>
        </div>
      </div>

      <div className="mt-auto rounded-lg border border-[#84ff00]/15 bg-[#84ff00]/5 px-3 py-2">
        <p className="flex items-center gap-1.5 text-[10px] font-medium text-[#84ff00]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Monetization active
        </p>
      </div>
    </div>
  );
}

export function GrowthShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.6,
  });

  const leftX = useTransform(smoothProgress, [0, 0.5, 1], [0, -28, -72]);
  const leftY = useTransform(smoothProgress, [0, 0.5, 1], [0, -24, -56]);
  const leftRotate = useTransform(smoothProgress, [0, 1], [12, 22]);

  const centerY = useTransform(smoothProgress, [0, 0.5, 1], [0, -48, -120]);
  const centerScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.04, 1.08]);

  const rightX = useTransform(smoothProgress, [0, 0.5, 1], [0, 28, 72]);
  const rightY = useTransform(smoothProgress, [0, 0.5, 1], [0, -24, -56]);
  const rightRotate = useTransform(smoothProgress, [0, 1], [-12, -22]);

  const stageScale = useTransform(smoothProgress, [0, 0.5, 1], [0.96, 1, 1.02]);

  return (
    <section
      ref={sectionRef}
      id="sherbimet"
      className="relative overflow-hidden bg-[#f4f6f9] py-20 lg:py-28"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 40%, rgba(132,255,0,0.12), transparent 70%), radial-gradient(ellipse 40% 30% at 20% 80%, rgba(200,240,49,0.08), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 lg:px-6">
        <Reveal variant="fadeUp">
          <SectionLabel>Shërbimet tona</SectionLabel>
          <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-[#0a0f1a] sm:text-4xl">
            Rrit praninë tënde në Instagram, TikTok dhe YouTube — shpejt.
          </h2>
          <p className="mt-4 max-w-2xl text-[#5c6578]">
            Rezultate të matshme, panel profesional dhe dorëzim i besueshëm — pa
            kompromis në cilësi.
          </p>
        </Reveal>

        {/* Phone stage — mobile: swipe carousel */}
        <div className="relative mx-auto mt-10 max-w-5xl md:mt-14 md:hidden">
          <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(1rem,calc((100%-17.5rem)/2))] pb-4 scrollbar-hide">
            {[
              {
                key: "instagram",
                label: "Instagram",
                ring: false,
                screen: <InstagramScreen compact />,
              },
              {
                key: "tiktok",
                label: "TikTok",
                ring: true,
                screen: <TikTokScreen compact />,
              },
              {
                key: "youtube",
                label: "YouTube",
                ring: false,
                screen: <YouTubeScreen compact />,
              },
            ].map((item) => (
              <div
                key={item.key}
                className="w-[min(78vw,17.5rem)] shrink-0 snap-center"
              >
                <PhoneFrame
                  className={
                    item.ring ? "ring-2 ring-[#84ff00]/30" : undefined
                  }
                >
                  {item.screen}
                </PhoneFrame>
                <p
                  className={`mt-3 text-center text-xs font-semibold uppercase tracking-wider ${
                    item.ring ? "text-[#0a0f1a]" : "text-[#5c6578]"
                  }`}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-[#5c6578]">
            Rrëshqit për Instagram, TikTok dhe YouTube
          </p>
        </div>

        {/* Phone stage — desktop: parallax fan */}
        <div className="growth-phones-stage relative mx-auto mt-14 hidden max-w-5xl sm:mt-16 md:block">
          <motion.div
            className="relative flex min-h-[520px] items-end justify-center sm:min-h-[580px] lg:min-h-[620px]"
            style={reduceMotion ? undefined : { scale: stageScale }}
          >
            {/* Floating widgets — desktop */}
            <GlassWidget
              title="Followers"
              value="+2,500"
              trend="24h"
              className="absolute left-0 top-[12%] z-20 hidden sm:block lg:left-[2%]"
            />
            <GlassWidget
              title="Views"
              value="+120K"
              trend="7d"
              className="absolute right-0 top-[8%] z-20 hidden sm:block lg:right-[2%]"
            />
            <GlassWidget
              title="Subscribers"
              value="+850"
              trend="week"
              className="absolute bottom-[18%] left-[4%] z-20 hidden lg:block"
            />

            <FloatingBadge className="left-[8%] top-[38%] hidden md:flex" delay={0}>
              <span className="text-[#84ff00]">↗</span> +2,500 Followers
            </FloatingBadge>
            <FloatingBadge className="right-[6%] top-[32%] hidden md:flex" delay={0.6}>
              <span className="text-[#84ff00]">↗</span> +120K Views
            </FloatingBadge>
            <FloatingBadge className="bottom-[28%] right-[10%] hidden lg:flex" delay={1.2}>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#84ff00]" />
              Order Delivered
            </FloatingBadge>
            <FloatingBadge
              className="left-1/2 top-[6%] -translate-x-1/2 md:flex"
              delay={0.3}
            >
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              Trending
            </FloatingBadge>
            <FloatingBadge className="bottom-[8%] left-1/2 hidden -translate-x-1/2 sm:flex" delay={0.9}>
              <span className="text-[#84ff00]">↗</span> +850 Subscribers
            </FloatingBadge>

            {/* Left — Instagram */}
            <motion.div
              className="absolute bottom-0 left-[2%] z-10 w-[34%] max-w-[190px] origin-bottom sm:left-[8%] sm:max-w-[210px] lg:left-[10%] lg:max-w-[240px]"
              style={
                reduceMotion
                  ? { rotateY: 14, translateZ: -30 }
                  : {
                      x: leftX,
                      y: leftY,
                      rotateY: leftRotate,
                      translateZ: -30,
                    }
              }
            >
              <PhoneFrame>
                <InstagramScreen />
              </PhoneFrame>
              <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-wider text-[#5c6578] sm:text-xs">
                Instagram
              </p>
            </motion.div>

            {/* Center — TikTok (focal) */}
            <motion.div
              className="absolute bottom-4 left-1/2 z-20 w-[44%] max-w-[230px] -translate-x-1/2 origin-bottom sm:max-w-[260px] lg:bottom-8 lg:max-w-[280px]"
              style={
                reduceMotion
                  ? { translateZ: 50, scale: 1.06 }
                  : {
                      y: centerY,
                      scale: centerScale,
                      translateZ: 50,
                    }
              }
            >
              <PhoneFrame className="ring-2 ring-[#84ff00]/25">
                <TikTokScreen />
              </PhoneFrame>
              <p className="mt-3 text-center text-xs font-bold uppercase tracking-wider text-[#0a0f1a]">
                TikTok
              </p>
            </motion.div>

            {/* Right — YouTube */}
            <motion.div
              className="absolute bottom-0 right-[2%] z-10 w-[34%] max-w-[190px] origin-bottom sm:right-[8%] sm:max-w-[210px] lg:right-[10%] lg:max-w-[240px]"
              style={
                reduceMotion
                  ? { rotateY: -14, translateZ: -30 }
                  : {
                      x: rightX,
                      y: rightY,
                      rotateY: rightRotate,
                      translateZ: -30,
                    }
              }
            >
              <PhoneFrame>
                <YouTubeScreen />
              </PhoneFrame>
              <p className="mt-3 text-center text-[10px] font-semibold uppercase tracking-wider text-[#5c6578] sm:text-xs">
                YouTube
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Trust strip */}
        <Reveal variant="fadeUp" className="mt-12 lg:mt-16">
          <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#5c6578]">
            {[
              "Dorëzim i shpejtë 24/7",
              "Panel në kohë reale",
              "Pagesë e sigurt",
              "Mbështetje profesionale",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full text-[#0a0f1a]"
                  style={{ backgroundColor: `${LIME_SOFT}40` }}
                >
                  <CheckCircle2 className="h-3 w-3" strokeWidth={2.5} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
