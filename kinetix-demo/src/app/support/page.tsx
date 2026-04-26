"use client";

import { Shield, Settings, PhoneCall, MapPin } from "lucide-react";
import { useSiteSettings } from "@/lib/site-settings";

export default function SupportPage() {
  const settings = useSiteSettings();

  const supportFeatures = [
    {
      icon: Settings,
      title: settings.supportFeature1Title,
      copy: settings.supportFeature1Copy,
    },
    {
      icon: Shield,
      title: settings.supportFeature2Title,
      copy: settings.supportFeature2Copy,
    },
    {
      icon: PhoneCall,
      title: settings.supportFeature3Title,
      copy: settings.supportFeature3Copy,
    },
  ];

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-12 text-4xl font-black italic uppercase tracking-tighter text-white text-lift sm:text-5xl md:mb-16 md:text-8xl">
          {settings.supportTitle} <span className="text-mint text-glow">{settings.supportAccent}</span>
        </h1>

        <div className="mb-16 grid grid-cols-1 gap-6 md:mb-24 md:grid-cols-3 md:gap-8">
          {supportFeatures.map((feature) => {
            const FeatureIcon = feature.icon;
            return (
              <div key={feature.title} className="border border-white/5 bg-zinc-900 p-6 sm:p-8">
                <FeatureIcon className="mb-6 h-8 w-8 text-mint sm:h-10 sm:w-10" />
                <h2 className="mb-4 text-xl font-black italic uppercase text-white text-lift sm:text-2xl">{feature.title}</h2>
                <p className="text-xs font-bold uppercase leading-relaxed tracking-wide text-zinc-500 sm:tracking-widest">
                  {feature.copy}
                </p>
              </div>
            );
          })}
        </div>

        <div className="border border-white/10 bg-zinc-900/50 p-6 sm:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="mb-2 text-2xl font-black italic uppercase text-white sm:text-3xl">Visit Our Center</h3>
              <p className="flex items-start text-sm font-bold uppercase tracking-wide text-zinc-400 sm:items-center sm:tracking-widest">
                <MapPin className="w-4 h-4 mr-2 text-mint" /> {settings.supportAddress}
              </p>
            </div>
            <div className="text-center md:text-right">
              <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 sm:tracking-[0.3em]">Service Hotline</span>
              <span className="break-all text-2xl font-black italic text-mint sm:text-4xl">{settings.supportPhone}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
