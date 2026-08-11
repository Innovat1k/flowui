"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { durations, easings } from "@/lib/animations";
import React from "react";

export function StepIndicator() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const match = pathname.match(/\/tunnel\/(\d+)/);
  const currentStep = match ? Number(match[1]) : 1;

  const steps = [
    { id: 1, label: "Account" },
    { id: 2, label: "Offer" },
    { id: 3, label: "Payment" },
  ];

  const transition = prefersReducedMotion ? { duration: 0 } : easings.spring;

  return (
    <div className="w-full max-w-md mx-auto mb-4 sm:mb-6 select-none">
      <div className="flex items-center justify-between w-full relative">
        {steps.map((step, index) => {
          const isActive = currentStep >= step.id;
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          const hasNextLine = index < steps.length - 1;
          const isLineActive = currentStep > step.id;

          const isLastStep = step.id === steps.length;
          const showCheckmark = isCompleted || (isCurrent && isLastStep);

          return (
            <React.Fragment key={step.id}>
              {/* Step Circle Node */}
              <div className="flex flex-col items-center gap-2.5 relative shrink-0">
                <motion.div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 relative z-10
                ${
                  isCompleted
                    ? "bg-indigo-600 border-indigo-600 dark:border-indigo-500 text-white shadow-md shadow-indigo-600/20"
                    : ""
                }
                ${
                  isCurrent
                    ? "bg-indigo-50 border-indigo-600 text-indigo-600 shadow-sm dark:bg-indigo-950/40 dark:border-indigo-500 dark:text-indigo-400 dark:shadow-lg dark:shadow-indigo-500/10"
                    : ""
                }
                ${
                  !isActive && !isCurrent
                    ? "bg-slate-100 border-slate-300 text-slate-400 dark:bg-[#0b0f19] dark:border-slate-800 dark:text-slate-500"
                    : ""
                }
              `}
                  aria-current={isCurrent ? "step" : undefined}
                  animate={
                    prefersReducedMotion
                      ? {}
                      : {
                          scale: isCurrent ? 1.05 : 1,
                        }
                  }
                  transition={transition}
                >
                  {isCurrent && !prefersReducedMotion && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-indigo-500/40 dark:border-indigo-400/40"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  <motion.div
                    key={showCheckmark ? "check" : "number"}
                    className="relative w-full h-full flex items-center justify-center overflow-hidden"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={transition}
                  >
                    {showCheckmark ? (
                      <Check className="w-4 h-4 stroke-3" />
                    ) : (
                      <span>{step.id}</span>
                    )}
                  </motion.div>
                </motion.div>

                {/* Step Label */}
                <span
                  className={`text-[11px] sm:text-xs font-semibold tracking-wide transition-colors duration-300 absolute top-10 whitespace-nowrap
                ${
                  isCurrent
                    ? "text-indigo-600 dark:text-indigo-400"
                    : isActive
                      ? "text-slate-700 dark:text-slate-300"
                      : "text-slate-400 dark:text-slate-600"
                }
              `}
                >
                  {step.label}
                </span>
              </div>

              {/* Connecting Line Segment */}
              {hasNextLine && (
                <div className="flex-1 h-0.75 mx-2 bg-slate-200 dark:bg-slate-800/80 rounded-full relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-indigo-600 to-indigo-500 dark:from-indigo-500 dark:to-indigo-400 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.2)] dark:shadow-[0_0_10px_rgba(99,102,241,0.4)]"
                    initial={{ scaleX: isLineActive ? 1 : 0 }}
                    animate={{ scaleX: isLineActive ? 1 : 0 }}
                    transition={{
                      duration: durations.normal,
                      ease: easings.easeOut,
                    }}
                    style={{ transformOrigin: "left" }}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="h-5" />
    </div>
  );
}
