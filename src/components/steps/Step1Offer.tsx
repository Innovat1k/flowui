"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom } from "jotai";
import { formDataAtom } from "@/lib/store";
import { step1Schema } from "@/lib/schemas";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { TFormData } from "@/types/tunnel";
import { ArrowRight } from "lucide-react";
import { useStepNavigation } from "@/hooks/useStepNavigation";

// Strict type isolation for step 1 validation
type Step1Data = Pick<TFormData, "email">;

export function Step1Offer() {
  const [formData, setFormData] = useAtom(formDataAtom);
  const { goNext } = useStepNavigation();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: { email: formData.email },
    mode: "onChange",
  });

  const onSubmit = (data: Step1Data) => {
    setFormData((prev) => ({ ...prev, email: data.email }));
    goNext(1);
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 px-4 sm:px-0">
      {/* Header section */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white dark:bg-clip-text dark:bg-linear-to-b dark:from-white dark:to-slate-300">
          Begin your journey
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Enter your professional email to configure your space.
        </p>
      </div>

      {/* Form Card wrapper */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 backdrop-blur-xs shadow-xl shadow-slate-200/50 dark:shadow-black/20">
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
              className="bg-slate-50 dark:bg-slate-950/60 border-slate-300 dark:border-slate-800 focus:border-indigo-600 dark:focus:border-indigo-500/80 focus:ring-indigo-500/20 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 rounded-xl"
              {...register("email")}
            />
          </div>

          {/* Action container with mobile-first layout rules */}
          <div className="flex flex-col sm:flex-row sm:justify-end pt-2">
            <Button
              type="submit"
              disabled={!isValid}
              className="w-full sm:w-auto text-sm px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-100 dark:disabled:bg-slate-800/50 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:border-slate-200 dark:disabled:border-slate-800/30 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer disabled:cursor-not-allowed"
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
