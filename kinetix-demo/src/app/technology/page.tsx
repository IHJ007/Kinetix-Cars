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
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter mb-12">
          Beyond <span className="text-mint">Innovation</span>
        </h1>
        <p className="text-zinc-400 font-bold uppercase tracking-widest max-w-3xl mb-12">
          Live technology stack synced from Firestore vehicle data.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {technologyTags.map((tech) => (
            <div key={tech} className="bg-zinc-900 p-10 border border-white/5">
              <h2 className="text-2xl font-black italic text-white uppercase mb-4">
                {tech}
              </h2>
              <p className="text-zinc-400 font-bold uppercase tracking-widest leading-relaxed">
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

