"use client";

import { useSiteSettings } from "@/lib/site-settings";

export default function ChargingPage() {
  const settings = useSiteSettings();

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-10 text-4xl font-black italic uppercase tracking-tighter text-white sm:text-5xl md:mb-16 md:text-8xl">
          {settings.chargingTitle}
        </h1>
        <p className="mb-10 max-w-3xl text-base font-bold uppercase tracking-wide text-zinc-400 sm:text-2xl sm:tracking-widest md:mb-12">
          {settings.chargingSubtitle}
        </p>
        <div className="flex h-72 w-full items-center justify-center border border-white/5 bg-zinc-900 sm:h-[420px] md:h-[500px]">
          <span className="text-2xl font-black italic uppercase text-zinc-700 sm:text-4xl">
            {settings.chargingDialogStatus}
          </span>
        </div>
      </div>
    </main>
  );
}
