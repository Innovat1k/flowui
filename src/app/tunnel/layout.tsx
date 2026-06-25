import { StepIndicator } from "@/components/tunnel/StepIndicator";

export default function TunnelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Background ambient glow dedicated to the onboarding funnel container */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Main onboarding card container */}
      <div className="w-full max-w-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xs rounded-2xl shadow-2xl shadow-black/40 p-5 sm:p-10 relative">
        {/* Step progress component wrapper */}
        <StepIndicator />

        {/* Step content wrapper with standard responsive top spacing */}
        <div className="mt-6 sm:mt-10">{children}</div>
      </div>
    </main>
  );
}
