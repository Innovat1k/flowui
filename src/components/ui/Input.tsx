"use client";

import React, { forwardRef, useState, useEffect } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { AlertCircle } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { easings } from "@/lib/animations";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, onFocus, onBlur, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion();
    const [isFocused, setIsFocused] = useState(false);
    const controls = useAnimationControls();

    // Generates a stable and unique ID
    const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, "-")}`;

    // We trigger the shake only when the error message changes/appears
    useEffect(() => {
      if (error && !prefersReducedMotion) {
        controls.start({
          x: [-4, 4, -4, 4, -2, 2, 0],
          transition: { duration: 0.4, ease: "easeInOut" },
        });
      }
    }, [error, controls, prefersReducedMotion]);

    return (
      <div className="flex flex-col gap-1.5 w-full text-left">
        <label
          htmlFor={inputId}
          className={twMerge(
            "text-xs sm:text-sm font-semibold tracking-wide select-none transition-colors duration-200",
            error
              ? "text-rose-600 dark:text-rose-400/80"
              : isFocused
                ? "text-indigo-600 dark:text-indigo-400"
                : "text-slate-600 dark:text-slate-400",
          )}
        >
          {label}
        </label>

        <motion.div className="w-full" animate={controls} initial={{ x: 0 }}>
          <input
            ref={ref}
            id={inputId}
            className={twMerge(
              "w-full px-3.5 py-2.5 min-h-11 rounded-xl border text-sm text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 bg-slate-50 dark:bg-slate-950/50 backdrop-blur-xs font-medium",
              "focus:outline-none focus:ring-2 transition-all duration-200 ease-in-out outline-none",
              "hover:border-slate-300 dark:hover:border-slate-700/80",
              error
                ? "border-rose-300 bg-rose-50/50 focus:ring-rose-500/20 focus:border-rose-500 shadow-sm shadow-rose-500/5 dark:border-rose-500/40 dark:bg-rose-500/2 dark:focus:ring-rose-500/10 dark:focus:border-rose-500 dark:shadow-rose-500/5"
                : "border-slate-300 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white dark:border-slate-800 dark:focus:ring-indigo-500/10 dark:focus:border-indigo-500/70 dark:focus:bg-slate-950/80",
              className,
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            {...props}
          />
        </motion.div>

        {error && (
          <motion.p
            id={`${inputId}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: easings.easeOut,
            }}
            className="text-xs sm:text-sm text-rose-600 dark:text-rose-400 font-medium flex items-center gap-1.5 mt-0.5"
            role="alert"
          >
            <AlertCircle
              className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400"
              strokeWidth={2.5}
            />
            {error}
          </motion.p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
