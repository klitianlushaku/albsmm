"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { staggerRight, staggerUp, viewportOnce } from "@/lib/motion";

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  direction?: "right" | "up";
}

export function Stagger({
  children,
  className,
  direction = "right",
}: StaggerProps) {
  const reduceMotion = useReducedMotion();
  const container: Variants = direction === "right" ? staggerRight : staggerUp;

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={container}
    >
      {children}
    </motion.div>
  );
}
