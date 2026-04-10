"use client";

import { useSiteSettings } from "@/lib/site-settings";

export default function StorePage() {
  const settings = useSiteSettings();

  return (
    <main className="pt-32 pb-24 bg-black min-h-screen px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter mb-8">
          {settings.storeTitle}
        </h1>
        <p className="text-xl text-zinc-400 font-bold uppercase tracking-widest mb-12">
          {settings.storeSubtitle}
        </p>
        <div className="inline-block px-12 py-6 border-2 border-mint text-mint font-black italic text-2xl uppercase">
          {settings.storeStatus}
        </div>
      </div>
    </main>
  );
}
