"use client";

import { useRouter } from "next/navigation";

// Manages navigation between steps in a 3-step tunnel
export function useStepNavigation() {
  const router = useRouter();

  const goToStep = (step: number) => {
    if (step >= 1 && step <= 3) {
      router.push(`/tunnel/${step}`);
    }
  };

  const goNext = (currentStep: number) => {
    if (currentStep < 3) {
      router.push(`/tunnel/${currentStep + 1}`);
    }
  };

  const goPrevious = (currentStep: number) => {
    if (currentStep > 1) {
      router.push(`/tunnel/${currentStep - 1}`);
    }
  };

  return {
    goToStep,
    goNext,
    goPrevious,
  };
}