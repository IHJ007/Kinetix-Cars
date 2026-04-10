"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Shield, Clock, CreditCard, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { subscribeVehicleById } from "@/lib/db";
import { getFallbackVehicleById, type Vehicle } from "@/lib/vehicle-data";

export default function CarDetailsPage() {
  const params = useParams();
  const vehicleId = useMemo(() => {
    const value = params?.id;
    return Array.isArray(value) ? value[0] : value;
  }, [params]);

  const [car, setCar] = useState<Vehicle | null>(
    vehicleId ? getFallbackVehicleById(vehicleId) : null
  );

  useEffect(() => {
    const id = vehicleId;
    if (!id) return;
    const unsubscribe = subscribeVehicleById(id, setCar);
    return unsubscribe;
  }, [vehicleId]);

  if (!car) {
    return <div className="pt-32 text-center text-white">Vehicle Not Found</div>;
  }

  return (
    <main className="bg-black min-h-screen pt-32 pb-24 px-4">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/models"
          className="flex items-center text-zinc-500 hover:text-mint mb-12 transition-colors uppercase font-bold tracking-widest text-xs"
        >
          <ChevronLeft className="w-4 h-4 mr-2" /> Back to Lineup
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="relative group">
            <div className="aspect-[16/9] overflow-hidden border border-white/10">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover grayscale-0"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-zinc-900/50 p-4 border border-white/5">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                  Unique ID
                </span>
                <span className="block text-white font-black uppercase mt-1">{car.id}</span>
              </div>
              <div className="bg-zinc-900/50 p-4 border border-white/5">
                <span className="block text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                  Slug
                </span>
                <span className="block text-white font-black uppercase mt-1">{car.slug}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-zinc-900/50 p-6 border border-white/5 text-center">
                <span className="block text-mint font-black text-2xl italic">
                  {car.range}km
                </span>
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                  Range
                </span>
              </div>
              <div className="bg-zinc-900/50 p-6 border border-white/5 text-center">
                <span className="block text-white font-black text-2xl italic">
                  {car.acceleration}
                </span>
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                  0-100 km/h
                </span>
              </div>
              <div className="bg-zinc-900/50 p-6 border border-white/5 text-center">
                <span className="block text-white font-black text-2xl italic">
                  {car.topSpeed}
                </span>
                <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
                  Top Speed
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <Badge className="bg-mint text-black self-start mb-4 rounded-none font-black uppercase tracking-tighter">
              {car.type}
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black italic text-white uppercase tracking-tighter mb-2">
              {car.name}
            </h1>
            <p className="text-zinc-400 font-bold uppercase tracking-widest mb-4">
              {car.model} - {car.year}
            </p>
            <p className="text-3xl font-black text-mint italic mb-8">{car.price}</p>

            <p className="text-zinc-400 font-bold uppercase tracking-widest leading-relaxed mb-8">
              {car.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {car.tech.map((tech) => (
                <span
                  key={tech}
                  className="bg-white/5 border border-white/10 px-3 py-1 text-[10px] text-zinc-200 font-black uppercase tracking-widest"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {car.specs.map((spec) => (
                <div key={spec.label} className="border-b border-white/5 pb-4">
                  <span className="block text-zinc-500 text-[10px] uppercase font-bold tracking-widest mb-1">
                    {spec.label}
                  </span>
                  <span className="block text-white font-bold uppercase tracking-wider">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <Button
                asChild
                size="lg"
                className="w-full bg-mint text-black font-black uppercase tracking-tighter hover:bg-emerald-400 rounded-none h-16 text-xl"
              >
                <Link href="/book-test-drive">Book a Test Drive</Link>
              </Button>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  asChild
                  variant="outline"
                  className="border-white/10 text-white font-black uppercase tracking-tighter rounded-none h-12 hover:bg-white/5 hover:text-mint transition-colors"
                >
                  <Link href="/financing">
                    <CreditCard className="w-4 h-4 mr-2" /> Financing Options
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/10 text-white font-black uppercase tracking-tighter rounded-none h-12 hover:bg-white/5 hover:text-mint transition-colors"
                >
                  <Link href="/support">
                    <Shield className="w-4 h-4 mr-2" /> After-Sales Support
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-20 pt-16 border-t border-white/10">
          <h2 className="text-3xl font-black italic text-white uppercase mb-8">
            Key Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {car.highlights.map((item) => (
              <div key={item} className="bg-zinc-900/50 p-6 border border-white/10">
                <p className="text-zinc-200 font-bold uppercase tracking-wider text-sm">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-20 pt-24 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-zinc-900 flex items-center justify-center mb-6">
                <Shield className="text-mint w-8 h-8" />
              </div>
              <h3 className="text-white font-black uppercase italic mb-4">
                Authorized Service
              </h3>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs leading-relaxed">
                Full factory-authorized service center in Banani with certified EV
                technicians.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-zinc-900 flex items-center justify-center mb-6">
                <Zap className="text-mint w-8 h-8" />
              </div>
              <h3 className="text-white font-black uppercase italic mb-4">
                Fast Charging
              </h3>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs leading-relaxed">
                Complimentary access to our exclusive fast-charging network across
                Dhaka.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-zinc-900 flex items-center justify-center mb-6">
                <Clock className="text-mint w-8 h-8" />
              </div>
              <h3 className="text-white font-black uppercase italic mb-4">
                Import Direct
              </h3>
              <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs leading-relaxed">
                We handle all LC and import logistics, delivering your vehicle ready
                for Bangladesh roads.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
