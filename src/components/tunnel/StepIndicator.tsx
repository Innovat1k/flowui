"use client";

import { Check } from "lucide-react";
import React from "react";
import { usePathname } from "next/navigation";

export function StepIndicator() {
  const pathname = usePathname();

  const match = pathname.match(/\/tunnel\/(\d+)/);
  const currentStep = match ? Number(match[1]) : 1;

  // English labels for showcase standards
  const steps = [
    { id: 1, label: "Account" },
    { id: 2, label: "Offer" },
    { id: 3, label: "Payment" },
  ];

  return (
    <div className="w-full max-w-md mx-auto mb-4 sm:mb-6 select-none">
      <div className="flex items-center w-full">
        {steps.map((step, index) => {
          const isActive = currentStep >= step.id;
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;

          // Checks if a connecting line should follow this step
          const hasNextLine = index < steps.length - 1;
          const isLineActive = currentStep > step.id;

          return (
            <React.Fragment key={step.id}>
              {/* Step Node */}
              <div className="flex flex-col items-center gap-2.5 relative shrink-0">
                {/* Step Circle Indicator Container */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border-2 relative z-10
                    ${
                      isCompleted
                        ? "bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/20"
                        : isCurrent
                          ? "bg-indigo-950/40 border-indigo-500 text-indigo-400 shadow-lg shadow-indigo-500/10"
                          : "bg-[#0b0f19] border-slate-800 text-slate-500"
                    }
                    ${isCurrent ? "ring-4 ring-indigo-500/10 scale-105" : ""}
                  `}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isCurrent && (
                    <span className="absolute inset-0 rounded-full border border-indigo-400/40 animate-pulse" />
                  )}

                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                    {isCompleted ? (
                      <Check className="w-4 h-4 stroke-3 animate-in zoom-in-75 duration-200" />
                    ) : (
                      <span className="animate-in fade-in duration-300">
                        {step.id}
                      </span>
                    )}
                  </div>
                </div>

                {/* Step Label layout centered underneath the node */}
                <span
                  className={`text-[11px] sm:text-xs font-semibold tracking-wide transition-colors duration-300 absolute top-10 whitespace-nowrap
                    ${isCurrent ? "text-indigo-400" : isActive ? "text-slate-300" : "text-slate-600"}
                  `}
                >
                  {step.label}
                </span>
              </div>

              {/* Connecting Line Segment - Spans perfectly between nodes */}
              {hasNextLine && (
                <div className="flex-1 h-0.75 mx-2 bg-slate-800/80 rounded-full relative overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-linear-to-r from-indigo-500 to-indigo-400 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(99,102,241,0.4)]
                      ${isLineActive ? "translate-x-0" : "-translate-x-full"}
                    `}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Spacer to give room for the absolute labels */}
      <div className="h-5" />
    </div>
  );
}
