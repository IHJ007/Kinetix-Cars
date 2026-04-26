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
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16">
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white text-lift sm:text-5xl md:text-8xl">
            The{" "}
            <span className="border-2 border-mint px-3 text-mint text-glow sm:px-4">
              Lineup
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-sm font-bold uppercase tracking-wide text-zinc-300 text-lift sm:tracking-widest">
            Engineered for the roads of Bangladesh. Explore our Sedan,
            Hatchback, and SUV categories.
          </p>
        </div>

        <div className="space-y-12 md:space-y-16">
          {CATEGORY_ORDER.map((category) => {
            const categoryModels = vehicles.filter((car) => car.type === category);
            if (categoryModels.length === 0) return null;

            return (
              <section key={category}>
                <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                  <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white sm:text-3xl md:text-4xl">
                    {category}
                  </h2>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                    {categoryModels.length} Models Live
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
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
