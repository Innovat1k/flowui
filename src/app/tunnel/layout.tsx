"use client";

import { StepIndicator } from "@/components/tunnel/StepIndicator";
import { usePathname } from "next/navigation";

const STEP_NAMES = {
  1: "Account",
  2: "Offer",
  3: "Payment",
};

export default function TunnelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const match = pathname.match(/\/tunnel\/(\d+)/);
  const currentStep = match ? Number(match[1]) : 1;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Background ambient glow dedicated to the onboarding funnel container */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Step {currentStep} of 3:{" "}
        {STEP_NAMES[currentStep as keyof typeof STEP_NAMES]}.
      </div>

      {/* Main onboarding card container */}
      <div className="w-full max-w-2xl bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 backdrop-blur-xs rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-2xl dark:shadow-black/40 p-5 sm:p-10 relative">
        {/* Step progress component wrapper */}
        <StepIndicator />

        {/* Step content wrapper with standard responsive top spacing */}
        <div className="mt-6 sm:mt-10">{children}</div>
      </div>
    </main>
  );
}
