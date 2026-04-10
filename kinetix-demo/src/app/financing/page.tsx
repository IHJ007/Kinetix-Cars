"use client";

import { CreditCard, Percent, CheckCircle } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";

export default function FinancingPage() {
  const settings = useSiteSettings();

  return (
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter mb-16 text-lift">
          {settings.financingTitle} <span className="text-mint text-glow">{settings.financingAccent}</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="bg-zinc-900 p-12 border border-white/5">
            <CreditCard className="w-12 h-12 text-mint mb-8" />
            <h2 className="text-3xl font-black italic text-white uppercase mb-6">Retailer Financing</h2>
            <p className="text-zinc-400 font-bold uppercase tracking-widest leading-relaxed">
              {settings.financingCopy1}
            </p>
          </div>
          <div className="bg-zinc-900 p-12 border border-white/5">
            <Percent className="w-12 h-12 text-mint mb-8" />
            <h2 className="text-3xl font-black italic text-white uppercase mb-6">Green Car Loans</h2>
            <p className="text-zinc-400 font-bold uppercase tracking-widest leading-relaxed">
              {settings.financingCopy2}
            </p>
          </div>
        </div>

        <div className="max-w-3xl">
          <h3 className="text-2xl font-black italic text-white uppercase mb-8">Required Documentation</h3>
          <ul className="space-y-4">
            {settings.financingDocs.map((item) => (
              <li key={item} className="flex items-center text-zinc-300 font-bold uppercase tracking-widest text-sm">
                <CheckCircle className="w-5 h-5 text-mint mr-4" /> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
