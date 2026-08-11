import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FlowUI | Premium Conversion Funnel",
  description:
    "A 3-step onboarding funnel demo: ultra-smooth, WCAG AA accessible, and performance-optimized. Built with Next.js, Jotai, and Framer Motion.",
  keywords: [
    "Next.js",
    "React",
    "TypeScript",
    "Jotai",
    "Framer Motion",
    "Accessibility",
    "UX Design",
    "Portfolio",
    "Conversion Funnel",
  ],
  authors: [
    { name: "Heïdi Al Ihmid Jeremia", url: "https://github.com/Innovat1k" },
  ],
  openGraph: {
    title: "FlowUI | Premium Conversion Funnel",
    description:
      "A smooth, accessible, and high-performance onboarding funnel.",
    type: "website",
    locale: "en_US",
    siteName: "FlowUI",
  },
  twitter: {
    card: "summary_large_image",
    title: "FlowUI | Premium Conversion Funnel",
    description:
      "A smooth, accessible, and high-performance onboarding funnel.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-slate-50 dark:bg-[#030712] text-slate-800 dark:text-slate-200 antialiased font-sans selection:bg-indigo-500/20 selection:text-indigo-900 dark:selection:bg-indigo-500/30 dark:selection:text-indigo-200 flex flex-col overflow-x-hidden transition-colors duration-300">
        {/* Ambient Background Gradient */}
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-indigo-100/60 via-slate-50 to-slate-100 dark:from-indigo-950/20 dark:via-slate-950 dark:to-[#030712] pointer-events-none" />

        <main className="flex-1 flex flex-col w-full data-[wrapper]:true">
          {children}
        </main>
      </body>
    </html>
  );
}
