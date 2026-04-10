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
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-4xl mx-auto prose prose-invert prose-zinc">
        <h1 className="text-5xl font-black italic text-white uppercase tracking-tighter mb-12">
          {settings.termsTitle}
        </h1>

        <div className="space-y-12 text-zinc-400 font-bold uppercase tracking-widest text-sm leading-relaxed">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-black italic text-white uppercase mb-4">{section.title}</h2>
              <p>{section.copy}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
