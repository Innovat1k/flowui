import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FlowUI | Tunnel de Conversion Premium",
  description:
    "Démonstration d'un tunnel d'onboarding en 3 étapes, ultra-fluide, accessible (WCAG AA) et optimisé pour la performance. Next.js, Jotai, Framer Motion.",
  keywords: [
    "Next.js",
    "React",
    "TypeScript",
    "Jotai",
    "Framer Motion",
    "Accessibilité",
    "UX",
    "Portfolio",
  ],
  authors: [
    { name: "Heïdi Al Ihmid Jeremia", url: "https://github.com/Innovat1k" },
  ],
  openGraph: {
    title: "FlowUI | Tunnel de Conversion Premium",
    description: "Un tunnel d'onboarding fluide, accessible et performant.",
    type: "website",
    locale: "fr_FR",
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
      <body className="min-h-screen bg-[#030712] text-slate-200 antialiased font-sans selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col overflow-x-hidden">
        {/* Subtil dégradé radial en arrière-plan pour donner de la profondeur */}
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-indigo-950/20 via-slate-950 to-[#030712] pointer-events-none" />

        <main className="flex-1 flex flex-col w-full data-[wrapper]:true">
          {children}
        </main>
      </body>
    </html>
  );
}
