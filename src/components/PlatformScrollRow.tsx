"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import {
  PlatformMobileSlider,
  PlatformMobileSliderPlaceholder,
} from "./PlatformMobileSlider";

const PlatformScrollRowMotion = dynamic(
  () =>
    import("./PlatformScrollRowMotion").then((m) => m.PlatformScrollRowMotion),
  { ssr: false, loading: () => <PlatformMobileSliderPlaceholder /> }
);

const MOBILE_MAX = 768;

export function PlatformScrollRow() {
  const reduceMotion = useReducedMotion();
  const [useMobileSlider, setUseMobileSlider] = useState(true);

  useEffect(() => {
    const pick = () => setUseMobileSlider(window.innerWidth < MOBILE_MAX);
    pick();
    window.addEventListener("resize", pick);
    return () => window.removeEventListener("resize", pick);
  }, []);

  if (useMobileSlider) {
    return <PlatformMobileSlider />;
  }

  if (reduceMotion) {
    return <PlatformMobileSlider />;
  }

  return <PlatformScrollRowMotion />;
}
