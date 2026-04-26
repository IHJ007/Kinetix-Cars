"use client";

import { useSiteSettings } from "@/lib/site-settings";

export default function StorePage() {
  const settings = useSiteSettings();

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 text-center md:pb-24 md:pt-32">
      <div className="max-w-3xl mx-auto">
        <h1 className="mb-6 text-4xl font-black italic uppercase tracking-tighter text-white sm:text-5xl md:mb-8 md:text-8xl">
          {settings.storeTitle}
        </h1>
        <p className="mb-10 text-base font-bold uppercase tracking-wide text-zinc-400 sm:text-xl sm:tracking-widest md:mb-12">
          {settings.storeSubtitle}
        </p>
        <div className="mx-auto block w-full max-w-md border-2 border-mint px-6 py-4 text-xl font-black italic uppercase text-mint sm:inline-block sm:w-auto sm:px-12 sm:py-6 sm:text-2xl">
          {settings.storeStatus}
        </div>
      </div>
    </main>
  );
}
