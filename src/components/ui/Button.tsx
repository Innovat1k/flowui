"use client";

import React, { forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { Loader2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { easings } from "@/lib/animations";

type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "success";
  isLoading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", isLoading, children, disabled, ...props },
    ref,
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const isButtonDisabled = disabled || isLoading;

    // Base interface setup across all button layout structures
    const baseStyles =
      "inline-flex items-center justify-center px-5 py-2.5 min-h-11 rounded-xl font-semibold text-sm tracking-wide transition-colors duration-200 focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed select-none";

    // Theme alignment dedicated to the "Neural-Dark" design system
    const variants = {
      primary:
        "bg-indigo-600 text-white hover:bg-indigo-500 focus:ring-indigo-500/20 focus:border-indigo-500/80 shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20 border border-indigo-500/40",
      secondary:
        "bg-slate-900 border border-slate-800 hover:bg-slate-800/80 hover:border-slate-700/80 text-slate-200 focus:ring-slate-500/20",
      ghost:
        "bg-transparent text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 focus:ring-slate-800",
      success:
        "bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 border border-emerald-500/30 focus:ring-emerald-500/20 shadow-sm",
    };

    const shouldAnimate = !prefersReducedMotion && !isButtonDisabled;
    const hoverAnimation = shouldAnimate ? { scale: 1.015 } : { scale: 1 };
    const tapAnimation = shouldAnimate ? { scale: 0.98 } : { scale: 1 };

    return (
      <motion.button
        ref={ref}
        className={twMerge(baseStyles, variants[variant], className)}
        disabled={isButtonDisabled}
        whileHover={hoverAnimation}
        whileTap={tapAnimation}
        transition={easings.spring}
        {...props}
      >
        {isLoading && (
          <motion.div
            animate={prefersReducedMotion ? {} : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 1.2, repeat: Infinity, ease: "linear" }
            }
            className="mr-2 shrink-0"
          >
            <Loader2 className="h-4 w-4 text-current" strokeWidth={2.5} />
          </motion.div>
        )}

        <span className="inline-flex items-center gap-2">{children}</span>
      </motion.button>
    );
  },
);

Button.displayName = "Button";
