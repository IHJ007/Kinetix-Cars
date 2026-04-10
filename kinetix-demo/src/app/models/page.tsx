"use client";

import { useEffect, useState } from "react";
import { CarCard } from "@/components/ui/car-card";
import { subscribeVehicles } from "@/lib/db";
import {
  CATEGORY_ORDER,
  FALLBACK_VEHICLES,
  type Vehicle,
} from "@/lib/vehicle-data";

export default function ModelsPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES);

  useEffect(() => {
    const unsubscribe = subscribeVehicles((data) => {
      if (data.length > 0) {
        setVehicles(data);
      }
    });
    return unsubscribe;
  }, []);

  return (
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter text-lift">
            The{" "}
            <span className="text-mint border-2 border-mint px-4 text-glow">
              Lineup
            </span>
          </h1>
          <p className="mt-6 text-zinc-300 font-bold uppercase tracking-widest max-w-2xl text-lift">
            Engineered for the roads of Bangladesh. Explore our Sedan,
            Hatchback, and SUV categories.
          </p>
        </div>

        <div className="space-y-16">
          {CATEGORY_ORDER.map((category) => {
            const categoryModels = vehicles.filter((car) => car.type === category);
            if (categoryModels.length === 0) return null;

            return (
              <section key={category}>
                <div className="mb-8 flex items-end justify-between gap-6">
                  <h2 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-white">
                    {category}
                  </h2>
                  <p className="text-[11px] text-zinc-500 font-bold uppercase tracking-widest">
                    {categoryModels.length} Models Live
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryModels.map((car, index) => (
                    <CarCard key={car.id} car={car} index={index} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
