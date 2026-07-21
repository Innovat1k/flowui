// Centralized Framer Motion configs: durations, easings, and reusable variants for consisten
export const durations = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.5,
} as const;

// Reusable eases
export const easings = {
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
  spring: { type: "spring" as const, stiffness: 300, damping: 30 },
} as const;


// Variants for step transitions
export const stepVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
  }),
} as const;

// Variants for micro-interactions
export const buttonVariants = {
  hover: { scale: 1.02 },
  tap: { scale: 0.98 },
  disabled: { scale: 1 },
} as const;

export const inputVariants = {
  focus: {
    borderColor: "rgb(99, 102, 241)",
    boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)",
  },
  error: {
    borderColor: "rgb(244, 63, 94)",
    boxShadow: "0 0 0 3px rgba(244, 63, 94, 0.1)",
  },
} as const;