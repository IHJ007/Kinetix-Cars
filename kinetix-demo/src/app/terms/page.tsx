"use client";

import { useSiteSettings } from "@/lib/site-settings";

export default function TermsPage() {
  const settings = useSiteSettings();

  const sections = [
    {
      title: settings.termsSection1Title,
      copy: settings.termsSection1Copy,
    },
    {
      title: settings.termsSection2Title,
      copy: settings.termsSection2Copy,
    },
    {
      title: settings.termsSection3Title,
      copy: settings.termsSection3Copy,
    },
  ];

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-4xl mx-auto prose prose-invert prose-zinc">
        <h1 className="mb-10 text-4xl font-black italic uppercase tracking-tighter text-white sm:text-5xl md:mb-12">
          {settings.termsTitle}
        </h1>

        <div className="space-y-10 text-xs font-bold uppercase leading-relaxed tracking-wide text-zinc-400 sm:space-y-12 sm:text-sm sm:tracking-widest">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-4 text-xl font-black italic uppercase text-white sm:text-2xl">{section.title}</h2>
              <p>{section.copy}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
