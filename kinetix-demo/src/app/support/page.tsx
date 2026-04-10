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
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter mb-16 text-lift">
          {settings.supportTitle} <span className="text-mint text-glow">{settings.supportAccent}</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {supportFeatures.map((feature) => {
            const FeatureIcon = feature.icon;
            return (
              <div key={feature.title} className="bg-zinc-900 p-8 border border-white/5">
                <FeatureIcon className="w-10 h-10 text-mint mb-6" />
                <h2 className="text-2xl font-black italic text-white uppercase mb-4 text-lift">{feature.title}</h2>
                <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs leading-relaxed">
                  {feature.copy}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-zinc-900/50 p-12 border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl font-black italic text-white uppercase mb-2">Visit Our Center</h3>
              <p className="text-zinc-400 font-bold uppercase tracking-widest text-sm flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-mint" /> {settings.supportAddress}
              </p>
            </div>
            <div className="text-center md:text-right">
              <span className="block text-zinc-500 font-bold uppercase tracking-[0.3em] text-[10px] mb-2">Service Hotline</span>
              <span className="text-4xl font-black italic text-mint">{settings.supportPhone}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
