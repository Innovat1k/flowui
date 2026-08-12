"use client";

import { useRouter } from "next/navigation";
import { useAtomValue } from "jotai";
import { formDataAtom } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { SummaryCard } from "./SummaryCard";
import { useStepNavigation } from "@/hooks/useStepNavigation";
import { useDeployWorkspace } from "@/hooks/useDeployWorkspace";
import { ArrowLeft, Check, AlertCircle, ShoppingCart } from "lucide-react";

const FEATURE_LABELS: Record<string, string> = {
  analytics: "Advanced Analytics",
  support: "24/7 Priority Support",
  api: "Full API Access",
  sso: "SSO Authentication",
};

const PLAN_LABELS: Record<string, string> = {
  basic: "Basic (9€/mo)",
  pro: "Pro (29€/mo)",
  enterprise: "Enterprise (99€/mo)",
};

export function Step3Review() {
  const router = useRouter();
  const formData = useAtomValue(formDataAtom);
  const { goPrevious, goToStep } = useStepNavigation();

  const { status, errorMessage, deploy, userEmail } = useDeployWorkspace();

  const handleGoHome = () => {
    router.push("/");
  };

  // Success view
  if (status === "success") {
    return (
      <div className="max-w-md mx-auto text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
        {/* Success Icon Badge */}
        <div className="w-16 h-16 mx-auto bg-emerald-500/10 border border-emerald-500/20 dark:border-emerald-500/30 rounded-full flex items-center justify-center animate-in zoom-in duration-300 shadow-lg shadow-emerald-500/10 dark:shadow-emerald-500/5">
          <Check className="w-6 h-6 text-emerald-600 dark:text-emerald-400 stroke-3" />
        </div>

        {/* Text Content */}
        <div className="space-y-2">
          <h2
            tabIndex={-1}
            autoFocus
            className="text-2xl font-bold tracking-tight text-slate-900 dark:text-transparent dark:bg-clip-text dark:bg-linear-to-b dark:from-white dark:to-slate-200 focus:outline-none"
          >
            Setup Complete!
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Your workspace has been successfully initialized. We&apos;ve sent a
            confirmation email to{" "}
            <strong className="text-slate-900 dark:text-slate-200 font-semibold">
              {userEmail || formData.email || "your inbox"}
            </strong>
            .
          </p>
        </div>

        {/* Navigation Action */}
        <Button
          variant="primary"
          onClick={handleGoHome}
          className="mt-2 w-full sm:w-auto cursor-pointer"
        >
          Back to Homepage
        </Button>
      </div>
    );
  }

  // Summary view
  return (
    // <div className="w-full max-w-2xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    //   <div className="text-center space-y-2">
    //     <h2
    //       tabIndex={-1}
    //       autoFocus
    //       className="text-2xl sm:text-3xl font-bold tracking-tight text-white bg-clip-text bg-linear-to-b from-white to-slate-300"
    //     >
    //       Review your order
    //     </h2>
    //     <p className="text-sm sm:text-base text-slate-400">
    //       Double-check your information before deployment.
    //     </p>
    //   </div>

    //   {status === "error" && (
    //     <div
    //       className="p-4 rounded-xl bg-rose-500/2 border border-rose-500/30 text-rose-400 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300 shadow-lg shadow-rose-500/2"
    //       role="alert"
    //     >
    //       <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
    //       <div className="text-left">
    //         <p className="font-semibold text-sm tracking-wide">
    //           Confirmation Failed
    //         </p>
    //         <p className="text-xs text-rose-400/80 mt-0.5">{errorMessage}</p>
    //       </div>
    //     </div>
    //   )}

    //   <div className="space-y-3.5">
    //     <SummaryCard
    //       label="Account Email"
    //       value={formData.email}
    //       onEdit={() => goToStep(1)}
    //       editLabel="Modify email address"
    //     />
    //     <SummaryCard
    //       label="Selected Plan"
    //       value={PLAN_LABELS[formData.plan] || formData.plan}
    //       onEdit={() => goToStep(2)}
    //       editLabel="Modify plan tier"
    //     />

    //     <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/80 text-left transition-all hover:border-slate-800 flex items-start justify-between gap-4">
    //       <div className="flex-1 min-w-0">
    //         <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
    //           Features Include
    //         </p>
    //         {formData.features.length > 0 ? (
    //           <ul className="mt-2.5 space-y-2">
    //             {formData.features.map((featureId) => (
    //               <li
    //                 key={featureId}
    //                 className="text-xs sm:text-sm text-slate-300 flex items-center gap-2 font-medium"
    //               >
    //                 <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0 stroke-[2.5]" />
    //                 {FEATURE_LABELS[featureId] || featureId}
    //               </li>
    //             ))}
    //           </ul>
    //         ) : (
    //           <p className="text-xs sm:text-sm text-slate-600 italic mt-1.5">
    //             No additional features selected
    //           </p>
    //         )}
    //       </div>
    //       <button
    //         onClick={() => goToStep(2)}
    //         className="text-xs sm:text-sm text-indigo-400 hover:text-indigo-300 font-semibold transition-colors cursor-pointer select-none whitespace-nowrap min-h-11 flex items-center"
    //         aria-label="Modify feature choices"
    //       >
    //         Edit
    //       </button>
    //     </div>

    //     {formData.companyName && (
    //       <SummaryCard
    //         label="Company"
    //         value={formData.companyName}
    //         onEdit={() => goToStep(2)}
    //         editLabel="Modify company structure"
    //       />
    //     )}
    //   </div>

    //   <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-4 border-t border-slate-800/60">
    //     <Button
    //       type="button"
    //       variant="ghost"
    //       onClick={() => goPrevious(3)}
    //       disabled={status === "submitting"}
    //       className="w-full sm:w-auto text-slate-400 hover:text-white cursor-pointer"
    //     >
    //       <ArrowLeft className="w-4 h-4 mr-2" /> Previous
    //     </Button>
    //     <Button
    //       variant="primary"
    //       onClick={() => deploy(formData)}
    //       isLoading={status === "submitting"}
    //       disabled={status === "submitting"}
    //       className="w-full sm:w-auto font-bold cursor-pointer"
    //     >
    //       {status !== "submitting" && <ShoppingCart className="w-4 h-4 mr-2" />}
    //       {status === "submitting"
    //         ? "Deploying workspace..."
    //         : "Confirm & Deploy"}
    //     </Button>
    //   </div>
    // </div>

    <div className="w-full max-w-2xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="text-center space-y-2">
        <h2
          tabIndex={-1}
          autoFocus
          className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white dark:bg-clip-text dark:bg-linear-to-b dark:from-white dark:to-slate-300"
        >
          Review your order
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
          Double-check your information before deployment.
        </p>
      </div>

      {/* Error Alert Banner */}
      {status === "error" && (
        <div
          className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 dark:bg-rose-500/10 dark:border-rose-500/30 dark:text-rose-400 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300 shadow-sm dark:shadow-lg dark:shadow-rose-500/5"
          role="alert"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
          <div className="text-left">
            <p className="font-semibold text-sm tracking-wide">
              Confirmation Failed
            </p>
            <p className="text-xs text-rose-600/80 dark:text-rose-400/80 mt-0.5">
              {errorMessage}
            </p>
          </div>
        </div>
      )}

      {/* Summary Cards Section */}
      <div className="space-y-3.5">
        <SummaryCard
          label="Account Email"
          value={formData.email}
          onEdit={() => goToStep(1)}
          editLabel="Modify email address"
        />
        <SummaryCard
          label="Selected Plan"
          value={PLAN_LABELS[formData.plan] || formData.plan}
          onEdit={() => goToStep(2)}
          editLabel="Modify plan tier"
        />

        {/* Custom Features Summary Block */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 dark:bg-slate-900/30 dark:border-slate-800/80 dark:hover:border-slate-800 text-left transition-all flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Features Include
            </p>
            {formData.features.length > 0 ? (
              <ul className="mt-2.5 space-y-2">
                {formData.features.map((featureId) => (
                  <li
                    key={featureId}
                    className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2 font-medium"
                  >
                    <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 stroke-[2.5]" />
                    {FEATURE_LABELS[featureId] || featureId}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-600 italic mt-1.5">
                No additional features selected
              </p>
            )}
          </div>
          <button
            onClick={() => goToStep(2)}
            className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold transition-colors cursor-pointer select-none whitespace-nowrap min-h-11 flex items-center"
            aria-label="Modify feature choices"
          >
            Edit
          </button>
        </div>

        {formData.companyName && (
          <SummaryCard
            label="Company"
            value={formData.companyName}
            onEdit={() => goToStep(2)}
            editLabel="Modify company structure"
          />
        )}
      </div>

      {/* Actions Controls Layout */}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800/60">
        <Button
          type="button"
          variant="ghost"
          onClick={() => goPrevious(3)}
          disabled={status === "submitting"}
          className="w-full sm:w-auto text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Previous
        </Button>
        <Button
          variant="primary"
          onClick={() => deploy(formData)}
          isLoading={status === "submitting"}
          disabled={status === "submitting"}
          className="w-full sm:w-auto font-bold cursor-pointer"
        >
          {status !== "submitting" && <ShoppingCart className="w-4 h-4 mr-2" />}
          {status === "submitting"
            ? "Deploying workspace..."
            : "Confirm & Deploy"}
        </Button>
      </div>
    </div>
  );
}
