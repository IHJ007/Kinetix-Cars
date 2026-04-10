"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CarCard } from "@/components/ui/car-card";
import Link from "next/link";
import { subscribeVehicles } from "@/lib/db";
import { FALLBACK_VEHICLES, type Vehicle } from "@/lib/vehicle-data";

type InventoryGridProps = {
  heading: string;
  caption: string;
};

export function InventoryGrid({ heading, caption }: InventoryGridProps) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES.slice(0, 3));

  useEffect(() => {
    const unsubscribe = subscribeVehicles((allVehicles) => {
      if (allVehicles.length > 0) {
        setVehicles(allVehicles.slice(0, 3));
      }
    });
    return unsubscribe;
  }, []);

  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-black italic text-white uppercase tracking-tighter text-lift">
              {heading}
            </h2>
            <p className="mt-4 text-zinc-300 font-bold uppercase tracking-widest">
              {caption}
            </p>
          </div>
          <Button
            asChild
            variant="link"
            className="text-mint font-black uppercase p-0 mt-4 md:mt-0"
          >
            <Link href="/models">View Full Inventory {"->"}</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
