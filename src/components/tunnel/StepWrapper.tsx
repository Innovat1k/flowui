'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { durations, easings, stepVariants } from '@/lib/animations';

interface StepWrapperProps {
  children: React.ReactNode;
  stepKey: string | number;
  direction: number;
}

export function StepWrapper({ children, stepKey, direction }: StepWrapperProps) {
  const prefersReducedMotion = useReducedMotion();

  const variants = prefersReducedMotion
    ? {
        enter: { x: 0, opacity: 1 },
        center: { x: 0, opacity: 1 },
        exit: { x: 0, opacity: 1 },
      }
    : stepVariants;

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : {
        x: {
          type: 'spring',
          stiffness: 300,
          damping: 30,
        },
        opacity: {
          duration: durations.normal,
          ease: easings.easeOut,
        },
      };

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={stepKey}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={transition}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}