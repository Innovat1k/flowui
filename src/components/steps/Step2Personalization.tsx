"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtomValue, useSetAtom } from "jotai";
import { formDataAtom } from "@/lib/store";
import { step2Schema } from "@/lib/schemas";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { TFormData, TPlan } from "@/types/tunnel";
import { useStepNavigation } from "@/hooks/useStepNavigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

type Step2Data = Pick<TFormData, "plan" | "features" | "companyName">;

const PLANS: { id: TPlan; name: string; price: string; description: string }[] =
  [
    { id: "basic", name: "Basic", price: "9€", description: "To get started" },
    {
      id: "pro",
      name: "Pro",
      price: "29€",
      description: "Most popular choice",
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "99€",
      description: "Built for teams",
    },
  ];

const FEATURES = [
  { id: "analytics", label: "Advanced Analytics" },
  { id: "support", label: "24/7 Priority Support" },
  { id: "api", label: "Full API Access" },
  { id: "sso", label: "SSO Authentication" },
];

export function Step2Personalization() {
  const formData = useAtomValue(formDataAtom);
  const setFormData = useSetAtom(formDataAtom);
  const { goNext, goPrevious } = useStepNavigation();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      plan: formData.plan,
      features: formData.features,
      companyName: formData.companyName ?? "",
    },
    mode: "onChange",
  });

  const onSubmit = (data: Step2Data) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));

    goNext(2);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Layout Section */}
      <div className="text-center space-y-2">
        <h2
          tabIndex={-1}
          autoFocus
          className="text-2xl sm:text-3xl font-bold tracking-tight text-white bg-clip-text bg-linear-to-b from-white to-slate-300"
        >
          Personalize your offer
        </h2>
        <p className="text-sm sm:text-base text-slate-400">
          Choose the ideal plan and advanced features tailored to your workflow.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-6 sm:gap-8"
        noValidate
      >
        {/* Plan Selection Grid Structure (Custom Radio Group) */}
        <fieldset className="border-none p-0 m-0 space-y-3">
          <legend className="text-xs sm:text-sm font-semibold tracking-wide text-slate-400">
            Select your plan <span className="text-rose-500">*</span>
          </legend>

          <Controller
            name="plan"
            control={control}
            render={({ field }) => (
              <div
                role="radiogroup"
                aria-label="Plan selection layout"
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {PLANS.map((plan) => {
                  const isSelected = field.value === plan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => field.onChange(plan.id)}
                      className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 cursor-pointer outline-none select-none flex flex-col justify-between h-32
                        ${
                          isSelected
                            ? "border-indigo-500 bg-indigo-950/30 shadow-lg shadow-indigo-500/5 text-white"
                            : "border-slate-800 bg-slate-900/20 hover:border-slate-700/60 hover:bg-slate-900/40 text-slate-300"
                        }
                      `}
                    >
                      <div className="flex items-start justify-between w-full gap-2">
                        <span className="font-bold text-sm sm:text-base tracking-wide">
                          {plan.name}
                        </span>
                        <span
                          className={`text-base sm:text-lg font-extrabold tracking-tight ${isSelected ? "text-indigo-400" : "text-slate-200"}`}
                        >
                          {plan.price}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed pr-4">
                        {plan.description}
                      </p>

                      {isSelected && (
                        <div className="absolute bottom-3 right-3 w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center shadow-md shadow-indigo-500/20 animate-in zoom-in-50 duration-200">
                          <Check className="w-2.5 h-2.5 text-white stroke-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          />
          {errors.plan && (
            <p
              className="text-xs sm:text-sm text-rose-400 font-medium mt-1.5"
              role="alert"
            >
              {errors.plan.message}
            </p>
          )}
        </fieldset>

        {/* Features List Structure (Custom Checkboxes) */}
        <fieldset className="border-none p-0 m-0 space-y-3">
          <legend className="text-xs sm:text-sm font-semibold tracking-wide text-slate-400">
            Desired features <span className="text-rose-500">*</span>
          </legend>

          <Controller
            name="features"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {FEATURES.map((feature) => {
                  const isChecked = field.value.includes(feature.id);
                  return (
                    <label
                      key={feature.id}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 select-none
                        ${
                          isChecked
                            ? "border-indigo-500 bg-indigo-950/30 shadow-md shadow-indigo-500/5"
                            : "border-slate-800 bg-slate-900/20 hover:border-slate-700/60 hover:bg-slate-900/40"
                        }
                      `}
                      htmlFor={`feature-${feature.id}`}
                    >
                      <div className="relative flex items-center justify-center">
                        <input
                          id={`feature-${feature.id}`}
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            const newValue = e.target.checked
                              ? [...field.value, feature.id]
                              : field.value.filter((id) => id !== feature.id);
                            field.onChange(newValue);
                          }}
                          className="sr-only" // Hidden native utility layout for clean customization
                        />
                        {/* Custom styled checkbox node alignment */}
                        <div
                          className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-all duration-150
                          ${isChecked ? "bg-indigo-500 border-indigo-400 text-white" : "border-slate-700 bg-slate-950"}
                        `}
                        >
                          {isChecked && (
                            <Check className="w-3 h-3 stroke-[3.5]" />
                          )}
                        </div>
                      </div>
                      <span
                        className={`text-xs sm:text-sm font-medium transition-colors ${isChecked ? "text-slate-200" : "text-slate-400"}`}
                      >
                        {feature.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}
          />
          {errors.features && (
            <p
              className="text-xs sm:text-sm text-rose-400 font-medium mt-1.5"
              role="alert"
            >
              {errors.features.message}
            </p>
          )}
        </fieldset>

        {/* Company Name Field (Optional Input Layout) */}
        <Input
          label="Company Name (optional)"
          placeholder="Acme Corp"
          {...register("companyName")}
        />

        {/* Action Controls Navigation Layout */}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-4 border-t border-slate-800/60">
          <Button
            type="button"
            variant="ghost"
            onClick={() => goPrevious(2)}
            className="w-full sm:w-auto text-slate-400 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <Button
            type="submit"
            disabled={!isValid}
            className="w-full sm:w-auto cursor-pointer"
          >
            Continue
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </form>
    </div>
  );
}
