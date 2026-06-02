import type { Transition, Variants } from "framer-motion";

/** Payop-style smooth easing */
export const easeOutExpo: Transition["ease"] = [0.22, 1, 0.36, 1];

export const springSmooth: Transition = {
  type: "spring",
  stiffness: 70,
  damping: 22,
  mass: 0.9,
};

export const springSnappy: Transition = {
  type: "spring",
  stiffness: 90,
  damping: 18,
  mass: 0.75,
};

/** Slide in from right — main Payop card effect */
export const slideFromRight: Variants = {
  hidden: {
    opacity: 0,
    x: 120,
    scale: 0.88,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: springSmooth,
  },
};

/** Fade up for text / white cards */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOutExpo },
  },
};

/** Fade up subtle */
export const fadeUpSm: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOutExpo },
  },
};

/** Stagger parent — children slide from right one by one */
export const staggerRight: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

export const staggerUp: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.18 as const,
  margin: "0px 0px -60px 0px" as const,
};
