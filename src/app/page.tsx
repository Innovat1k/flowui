import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Zap, Shield, Accessibility, ArrowRight } from "lucide-react";
import { LuGithub } from "react-icons/lu";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 md:p-12 relative overflow-hidden">
      <div className="max-w-4xl w-full text-center space-y-8 sm:space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
        {/* Technical Badge */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600 dark:bg-indigo-500/10 dark:border-indigo-500/20 dark:text-indigo-400 text-xs sm:text-sm font-medium backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 dark:bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600 dark:bg-indigo-500"></span>
            </span>
            Frontend Engineering Showcase
          </div>
        </div>

        {/* Hero Section */}
        <div className="space-y-4 sm:space-y-6">
          <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-indigo-600 dark:text-indigo-400/80">
            Premium Multi-Step Onboarding Experience
          </p>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white dark:bg-clip-text dark:bg-linear-to-b dark:from-white dark:via-slate-200 dark:to-slate-500">
            FlowUI
          </h1>

          <p className="text-base sm:text-xl text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed px-2">
            A production-ready onboarding funnel focused on accessibility,
            performance, and conversion-driven UX.
          </p>

          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed px-4">
            Built with scalable architecture, resilient state management, and
            polished interactions to simulate a real-world SaaS onboarding
            experience.
          </p>
        </div>

        {/* Technical Highlights (Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 px-2 py-4">
          {[
            {
              icon: Zap,
              color:
                "text-amber-600 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-500/10 dark:border-amber-500/20",
              title: "Performance",
              desc: "60 FPS animations, optimized rendering, and lightweight state management powered by Jotai.",
            },
            {
              icon: Accessibility,
              color:
                "text-sky-600 bg-sky-50 border-sky-200 dark:text-sky-400 dark:bg-sky-500/10 dark:border-sky-500/20",
              title: "Accessibility",
              desc: "WCAG AA compliance, keyboard navigation, focus management, and screen-reader support.",
            },
            {
              icon: Shield,
              color:
                "text-emerald-600 bg-emerald-50 border-emerald-200 dark:text-emerald-400 dark:bg-emerald-500/10 dark:border-emerald-500/20",
              title: "Reliability",
              desc: "Type-safe forms, schema validation with Zod, and session persistence to prevent data loss.",
            },
          ].map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="group relative p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md dark:bg-slate-900/40 dark:border-slate-800/60 dark:hover:border-slate-700/80 dark:shadow-none backdrop-blur-xs transition-all duration-300 text-left flex flex-col items-start"
              >
                {/* Icon Wrapper */}
                <div
                  className={`p-2.5 rounded-xl border ${item.color} mb-4 flex items-center justify-center transition-transform group-hover:scale-105 duration-300`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>

                <h3 className="font-semibold text-slate-900 dark:text-white mb-2 text-base sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 px-4 pt-2 w-full max-w-md mx-auto sm:max-w-none">
          <Link href="/tunnel/1" className="w-full sm:w-auto">
            <Button
              variant="primary"
              className="w-full sm:w-auto text-sm sm:text-base px-6 py-3 sm:py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-md shadow-indigo-600/10 hover:shadow-lg hover:shadow-indigo-600/20 flex items-center justify-center gap-2 group cursor-pointer"
            >
              Launch Demo
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 duration-200" />
            </Button>
          </Link>

          <a
            href="https://github.com/Innovat1k/flowui"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button
              variant="secondary"
              className="w-full sm:w-auto text-sm sm:text-base px-6 py-3 sm:py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 dark:bg-slate-900 dark:border-slate-800/80 dark:hover:bg-slate-800/60 dark:text-slate-200 font-medium rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              View Source
              <LuGithub className="w-4 h-4" />
            </Button>
          </a>
        </div>

        {/* Footer */}
        <div className="pt-4 space-y-2 px-4">
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-500 max-w-xl mx-auto">
            Built with Next.js, TypeScript, Tailwind CSS, Jotai, React Hook
            Form, Zod, and Framer Motion.
          </p>
          <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-600 max-w-md mx-auto">
            Designed to reduce friction, improve completion rates, and deliver a
            premium onboarding experience.
          </p>
        </div>
      </div>
    </main>
  );
}
