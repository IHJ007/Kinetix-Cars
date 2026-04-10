"use client";

import { useSiteSettings } from "@/lib/site-settings";

export default function ChargingPage() {
  const settings = useSiteSettings();

  return (
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter mb-16">
          {settings.chargingTitle}
        </h1>
        <p className="text-2xl text-zinc-400 font-bold uppercase tracking-widest mb-12 max-w-3xl">
          {settings.chargingSubtitle}
        </p>
        <div className="bg-zinc-900 h-[500px] w-full flex items-center justify-center border border-white/5">
          <span className="text-zinc-700 font-black italic text-4xl uppercase">
            {settings.chargingDialogStatus}
          </span>
        </div>
      </div>
    </main>
  );
}
