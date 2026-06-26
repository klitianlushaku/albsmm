"use client";

import { PLATFORMS } from "@/lib/platforms";
import { ServicePlatformCard } from "@/components/ServicePlatformCard";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function ServicesGrid() {
  return (
    <section className="bg-[#f4f6f9] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="text-center">
          <SectionLabel>Çmimore</SectionLabel>
          <h1 className="text-2xl font-bold tracking-tight text-[#0a0f1a] sm:text-3xl lg:text-4xl">
            Zgjidh platformën — shiko çmimet dhe porosit
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#5c6578] sm:text-base">
            Followers, likes, views, subscribers dhe më shumë — 12 platforma me
            çmime transparente në stilin rrituSmm.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PLATFORMS.map((platform) => (
            <ServicePlatformCard key={platform.id} platform={platform} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-[#5c6578]">
          Kliko një platformë për paketat e plota dhe checkout
        </p>
      </div>
    </section>
  );
}
