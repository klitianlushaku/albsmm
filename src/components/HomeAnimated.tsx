"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { PlatformShowcase, PlatformSectionHeader } from "@/components/PlatformShowcase";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HeroPayop } from "@/components/HeroPayop";
import { Stagger } from "@/components/motion/Stagger";
import { Reveal } from "@/components/motion/Reveal";
import { fadeUp, fadeUpSm, slideFromRight, viewportOnce } from "@/lib/motion";
import {
  ArrowRight,
  BarChart3,
  Headphones,
  ShieldCheck,
  Zap,
  Users,
  Heart,
  Eye,
} from "lucide-react";

const TOOLKIT = [
  {
    tag: "FOLLOWERS",
    title: "Rritje followers për çdo platformë",
    description:
      "Followers për Instagram, Facebook, TikTok dhe më shumë — nga profile personale deri te bizneset.",
    icon: Users,
  },
  {
    tag: "LIKES",
    title: "Likes që rrisin besueshmërinë",
    description:
      "Likes për postime, Reels dhe video që japin jehonë sociale të menjëhershme.",
    icon: Heart,
  },
  {
    tag: "VIEWS",
    title: "Views për video dhe përmbajtje",
    description:
      "Views për YouTube, Reels dhe TikTok për të rritur arritjen organike.",
    icon: Eye,
  },
  {
    tag: "PANEL",
    title: "Menaxho porositë në një vend",
    description:
      "Gjurmo statusin, pagesën dhe dorëzimin me një panel të pastër në kohë reale.",
    icon: BarChart3,
  },
  {
    tag: "SIGURI",
    title: "Pagesë e sigurt, pa stres",
    description:
      "Porositë regjistrohen pas pagesës — transparencë e plotë për çdo klient.",
    icon: ShieldCheck,
  },
  {
    tag: "SHPEJTËSI",
    title: "Dorëzim i shpejtë 24/7",
    description:
      "Fillojmë përpunimin sapo konfirmohet pagesa — shumica e shërbimeve brenda 24 orëve.",
    icon: Zap,
  },
];

const PERKS = [
  {
    title: "Mbështetje që mund ta besosh",
    text: "Nëse diçka shkon keq, nuk zhdukim — shpjegojmë, ndihmojmë dhe e rregullojmë.",
  },
  {
    title: "Çmime transparente",
    text: "Sheh çmimin përpara porosisë — pa tarifa të fshehura.",
  },
  {
    title: "Konfigurim i shpejtë",
    text: "Hyr me Google, zgjidh shërbimin dhe paguaj — pa forma të gjata.",
  },
  {
    title: "Gjurmim në kohë reale",
    text: "Klientët ndjekin statusin e porosisë direkt nga paneli.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "Zgjidh platformën dhe shërbimin",
    text: "Instagram, YouTube, TikTok — followers, likes ose views.",
  },
  {
    n: "2",
    title: "Vendos linkun dhe paguaj",
    text: "Plotëso linkun e profilit ose postimit dhe vazhdo te pagesa.",
  },
  {
    n: "3",
    title: "Ne e përpunojmë porosinë",
    text: "Ekipi ynë fillon dorëzimin sapo pagesa konfirmohet.",
  },
  {
    n: "4",
    title: "Shiko rezultatin",
    text: "Statusi përditësohet te Porositë — nga e paguar deri te përfunduar.",
  },
];

export function HomeAnimated() {
  return (
    <div>
      <HeroPayop />

      {/* Platform cards — directly under hero */}
      <section id="platformat" className="border-b border-[#e8ecf1] pb-8 pt-8 lg:pt-12">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <PlatformSectionHeader>
            <SectionLabel>Platformat</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-[#0a0f1a] sm:text-4xl">
              Zgjidh shërbimin për rrjetin tënd social
            </h2>
            <p className="mt-4 max-w-xl text-[#5c6578]">
              12 platforma — scroll për të parë të gjitha. Ose shiko listën e
              plotë te{" "}
              <Link href="/services" className="font-medium text-[#0a0f1a] underline">
                Shërbimet
              </Link>
              .
            </p>
          </PlatformSectionHeader>
        </div>
        <PlatformShowcase />
      </section>

      {/* Toolkit */}
      <section className="overflow-hidden bg-[#f4f6f9] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <Reveal variant="fadeUp">
            <SectionLabel>Shërbimet tona</SectionLabel>
            <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-[#0a0f1a] sm:text-4xl">
              Toolkit SMM i ndërtuar për rrjetet tuaja sociale. Nga followers te
              views — të gjitha në një platformë.
            </h2>
          </Reveal>

          <Stagger
            direction="up"
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {TOOLKIT.map((item) => (
              <motion.article
                key={item.tag}
                variants={fadeUpSm}
                className="card-hover rounded-2xl border border-[#e8ecf1] bg-white p-6"
              >
                <span className="inline-block rounded-md bg-[#c8f031]/30 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#0a0f1a]">
                  {item.tag}
                </span>
                <item.icon className="mt-4 h-8 w-8 text-[#0a0f1a]" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-semibold text-[#0a0f1a]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c6578]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Perks — slide from right */}
      <section className="overflow-hidden border-y border-[#e8ecf1] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <Stagger direction="right" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((p) => (
              <motion.div key={p.title} variants={slideFromRight}>
                <Headphones className="mb-3 h-6 w-6 text-[#0a0f1a]" strokeWidth={1.5} />
                <h3 className="font-semibold text-[#0a0f1a]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c6578]">{p.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Steps */}
      <section id="si-funksionon" className="overflow-hidden bg-[#0a0f1a] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <Reveal variant="fadeUp">
            <SectionLabel>
              <span className="text-[#c8f031]">Konfigurim i shpejtë</span>
            </SectionLabel>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Fillo në 4 hapa të thjeshtë
            </h2>
            <p className="mt-4 max-w-lg text-white/70">
              Shumica e klientëve përfundojnë porosinë e parë brenda pak minutave.
            </p>
          </Reveal>

          <Stagger direction="right" className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <motion.li
                key={step.n}
                variants={slideFromRight}
                className="relative list-none"
              >
                <span className="text-5xl font-bold text-[#c8f031]/30">{step.n}</span>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{step.text}</p>
              </motion.li>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="overflow-hidden border-t border-[#e8ecf1] bg-[#f4f6f9] py-20">
        <Reveal variant="scaleIn" className="mx-auto max-w-3xl px-4 text-center lg:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-[#0a0f1a]">
            Gati për të rritur audiencën?
          </h2>
          <p className="mt-4 text-[#5c6578]">
            Zgjidh një platformë dhe bëj porosinë e parë sot.
          </p>
          <Link
            href="#platformat"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0a0f1a] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#1a2234]"
          >
            Fillo tani
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
