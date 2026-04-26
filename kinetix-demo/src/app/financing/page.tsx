"use client";

import { CreditCard, Percent, CheckCircle } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";

export default function FinancingPage() {
  const settings = useSiteSettings();

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-12 text-4xl font-black italic uppercase tracking-tighter text-white text-lift sm:text-5xl md:mb-16 md:text-8xl">
          {settings.financingTitle} <span className="text-mint text-glow">{settings.financingAccent}</span>
        </h1>

        <div className="mb-16 grid grid-cols-1 gap-6 md:mb-24 md:grid-cols-2 md:gap-12">
          <div className="border border-white/5 bg-zinc-900 p-6 sm:p-12">
            <CreditCard className="mb-6 h-10 w-10 text-mint sm:mb-8 sm:h-12 sm:w-12" />
            <h2 className="mb-6 text-2xl font-black italic uppercase text-white sm:text-3xl">Retailer Financing</h2>
            <p className="text-sm font-bold uppercase leading-relaxed tracking-wide text-zinc-400 sm:tracking-widest">
              {settings.financingCopy1}
            </p>
          </div>
          <div className="border border-white/5 bg-zinc-900 p-6 sm:p-12">
            <Percent className="mb-6 h-10 w-10 text-mint sm:mb-8 sm:h-12 sm:w-12" />
            <h2 className="mb-6 text-2xl font-black italic uppercase text-white sm:text-3xl">Green Car Loans</h2>
            <p className="text-sm font-bold uppercase leading-relaxed tracking-wide text-zinc-400 sm:tracking-widest">
              {settings.financingCopy2}
            </p>
          </div>
        </div>

        <div className="max-w-3xl">
          <h3 className="mb-8 text-2xl font-black italic uppercase text-white">Required Documentation</h3>
          <ul className="space-y-4">
            {settings.financingDocs.map((item) => (
              <li key={item} className="flex items-start text-xs font-bold uppercase tracking-wide text-zinc-300 sm:items-center sm:text-sm sm:tracking-widest">
                <CheckCircle className="mr-4 mt-0.5 h-5 w-5 shrink-0 text-mint sm:mt-0" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
