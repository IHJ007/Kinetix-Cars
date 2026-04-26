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
    <section className="bg-black px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col justify-between md:mb-16 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white text-lift sm:text-4xl md:text-6xl">
              {heading}
            </h2>
            <p className="mt-4 text-sm font-bold uppercase tracking-wide text-zinc-300 sm:tracking-widest">
              {caption}
            </p>
          </div>
          <Button
            asChild
            variant="link"
            className="mt-3 self-start p-0 text-sm font-black uppercase tracking-tight text-mint md:mt-0"
          >
            <Link href="/models">View Full Inventory {"->"}</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {vehicles.map((car, index) => (
            <CarCard key={car.id} car={car} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
