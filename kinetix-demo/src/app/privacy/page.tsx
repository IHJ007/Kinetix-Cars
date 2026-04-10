"use client";

import { useSiteSettings } from "@/lib/site-settings";

export default function PrivacyPage() {
  const settings = useSiteSettings();

  const sections = [
    {
      title: settings.privacySection1Title,
      copy: settings.privacySection1Copy,
    },
    {
      title: settings.privacySection2Title,
      copy: settings.privacySection2Copy,
    },
    {
      title: settings.privacySection3Title,
      copy: settings.privacySection3Copy,
    },
  ];

  return (
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-4xl mx-auto prose prose-invert prose-zinc">
        <h1 className="text-5xl font-black italic text-white uppercase tracking-tighter mb-12">
          {settings.privacyTitle}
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
