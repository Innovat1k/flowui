'use client';

import React, { forwardRef } from 'react';
import { twMerge } from 'tailwind-merge';
import { AlertCircle } from 'lucide-react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    // Generates a stable ID to link label, input and error message layout structures
    const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;

    return (
      <div className="flex flex-col gap-1.5 w-full text-left">
        
        {/* Label layout with polished subtle typography */}
        <label htmlFor={inputId} className="text-xs sm:text-sm font-semibold tracking-wide text-slate-400 select-none">
          {label}
        </label>
        
        <input
          ref={ref}
          id={inputId}
          className={twMerge(
            'w-full px-3.5 py-2.5 rounded-xl border text-sm text-slate-200 placeholder-slate-600 bg-slate-950/50 backdrop-blur-xs font-medium',
            'focus:outline-none focus:ring-2 transition-all duration-200 ease-in-out outline-none',
            error 
              ? 'border-rose-500/50 bg-rose-500/2 focus:ring-rose-500/10 focus:border-rose-500' 
              : 'border-slate-800 focus:ring-indigo-500/20 focus:border-indigo-500/80 hover:border-slate-700/80',
            className
          )}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        
        {/* Real-time error rendering backed by Lucide validation layout */}
        {error && (
          <p 
            id={`${inputId}-error`} 
            className="text-xs sm:text-sm text-rose-400 font-medium flex items-center gap-1.5 mt-0.5 animate-in fade-in slide-in-from-top-1 duration-200" 
            role="alert"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';