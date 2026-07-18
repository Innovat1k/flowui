"use client";

import React, { forwardRef } from "react";
import { twMerge } from "tailwind-merge";
import { Loader2 } from "lucide-react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "success";
  isLoading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", isLoading, children, disabled, ...props },
    ref,
  ) => {
    // Base interface setup across all button layout structures
    const baseStyles =
      "inline-flex items-center justify-center px-5 py-2.5 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] select-none";

    // Theme alignment dedicated to the "Neural-Dark" design system
    const variants = {
      primary:
        "bg-indigo-600 text-white hover:bg-indigo-500 focus:ring-indigo-500/20 focus:border-indigo-500/80 shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20 border border-indigo-500/40",
      secondary:
        "bg-slate-900 border border-slate-800 hover:bg-slate-800/80 hover:border-slate-700/80 text-slate-200 focus:ring-slate-500/20",
      ghost:
        "bg-transparent text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 focus:ring-slate-800",
      success:
        "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500 shadow-sm hover:shadow-md",
    };

    return (
      <button
        ref={ref}
        className={twMerge(baseStyles, variants[variant], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {/* Real-time loader logic leveraging Lucide React wrapper layout */}
        {isLoading ? (
          <Loader2 className="animate-spin mr-2 h-4 w-4 text-current shrink-0" />
        ) : null}

        <span className="inline-flex items-center gap-2">{children}</span>
      </button>
    );
  },
);

Button.displayName = "Button";
