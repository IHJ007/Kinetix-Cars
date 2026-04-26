"use client";

import { useEffect, useMemo, useState } from "react";
import { subscribeVehicles } from "@/lib/db";
import { FALLBACK_VEHICLES, type Vehicle } from "@/lib/vehicle-data";

export default function TechPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES);

  useEffect(() => {
    const unsubscribe = subscribeVehicles((data) => {
      if (data.length > 0) setVehicles(data);
    });
    return unsubscribe;
  }, []);

  const technologyTags = useMemo(() => {
    const unique = new Set<string>();
    vehicles.forEach((vehicle) => vehicle.tech.forEach((tag) => unique.add(tag)));
    return Array.from(unique);
  }, [vehicles]);

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-10 text-4xl font-black italic uppercase tracking-tighter text-white sm:text-5xl md:mb-12 md:text-8xl">
          Beyond <span className="text-mint">Innovation</span>
        </h1>
        <p className="mb-10 max-w-3xl text-sm font-bold uppercase tracking-wide text-zinc-400 sm:tracking-widest md:mb-12">
          Live technology stack synced from Firestore vehicle data.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
          {technologyTags.map((tech) => (
            <div key={tech} className="border border-white/5 bg-zinc-900 p-6 sm:p-10">
              <h2 className="mb-4 break-words text-xl font-black italic uppercase text-white sm:text-2xl">
                {tech}
              </h2>
              <p className="text-sm font-bold uppercase leading-relaxed tracking-wide text-zinc-400 sm:tracking-widest">
                Used across our sedan, hatchback, and SUV lineup with realtime
                updates from the Firestore backend.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
