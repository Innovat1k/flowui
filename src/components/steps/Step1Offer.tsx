"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom, useSetAtom } from "jotai";
import { useEffect } from "react";
import { formDataAtom, currentStepAtom, canProceedAtom } from "@/lib/store";
import { step1Schema } from "@/lib/schemas";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { TFormData } from "@/types/tunnel";
import { ArrowRight } from "lucide-react";

// Strict type isolation for step 1 validation
type Step1Data = Pick<TFormData, "email">;

export function Step1Offer() {
  const [formData, setFormData] = useAtom(formDataAtom);
  const setCurrentStep = useSetAtom(currentStepAtom);
  const [canProceed] = useAtom(canProceedAtom);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: { email: formData.email },
    mode: "onChange",
  });

  // Bidirectional synchronization:
  // Updates Jotai on every keystroke so `canProceedAtom` is re-evaluated immediately
  const watchedEmail = watch("email");
  useEffect(() => {
    setFormData((prev) => ({ ...prev, email: watchedEmail || "" }));
  }, [watchedEmail, setFormData]);

  const onSubmit = (data: Step1Data) => {
    setCurrentStep(2);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 px-4 sm:px-0">
      {/* Header section */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white bg-clip-text bg-linear-to-b from-white to-slate-300">
          Begin your journey
        </h2>
        <p className="text-sm sm:text-base text-slate-400">
          Enter your professional email to configure your space.
        </p>
      </div>

      {/* Form Card wrapper */}
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xs shadow-xl shadow-black/20">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 sm:space-y-6"
          noValidate
        >
          <div className="relative">
            <Input
              label="Professional Email Address"
              type="email"
              placeholder="you@company.com"
              error={errors.email?.message}
              autoFocus
              className="bg-slate-950/60 border-slate-800 focus:border-indigo-500/80 focus:ring-indigo-500/20 text-slate-200 placeholder:text-slate-600 rounded-xl"
              {...register("email")}
            />
          </div>

          {/* Action container with mobile-first layout rules */}
          <div className="flex flex-col sm:flex-row sm:justify-end pt-2">
            <Button
              type="submit"
              disabled={!canProceed}
              className="w-full sm:w-auto text-sm px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800/50 disabled:text-slate-500 disabled:border-slate-800/30 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:cursor-not-allowed"
            >
              Continue
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 duration-200" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
