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
    return <div className="pt-28 text-center text-white md:pt-32">Vehicle Not Found</div>;
  }

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-7xl mx-auto">
        <Link
          href="/models"
          className="mb-8 flex items-center text-xs font-bold uppercase tracking-wide text-zinc-500 transition-colors hover:text-mint sm:mb-12 sm:tracking-widest"
        >
          <ChevronLeft className="w-4 h-4 mr-2" /> Back to Lineup
        </Link>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative group">
            <div className="aspect-[16/9] overflow-hidden border border-white/10">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover grayscale-0"
              />
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-white/5 bg-zinc-900/50 p-4">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                  Unique ID
                </span>
                <span className="mt-1 block break-all font-black uppercase text-white">{car.id}</span>
              </div>
              <div className="border border-white/5 bg-zinc-900/50 p-4">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                  Slug
                </span>
                <span className="mt-1 block break-all font-black uppercase text-white">{car.slug}</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="border border-white/5 bg-zinc-900/50 p-5 text-center sm:p-6">
                <span className="block text-2xl font-black italic text-mint">
                  {car.range}km
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                  Range
                </span>
              </div>
              <div className="border border-white/5 bg-zinc-900/50 p-5 text-center sm:p-6">
                <span className="block text-2xl font-black italic text-white">
                  {car.acceleration}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                  0-100 km/h
                </span>
              </div>
              <div className="border border-white/5 bg-zinc-900/50 p-5 text-center sm:p-6">
                <span className="block text-2xl font-black italic text-white">
                  {car.topSpeed}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                  Top Speed
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <Badge className="bg-mint text-black self-start mb-4 rounded-none font-black uppercase tracking-tighter">
              {car.type}
            </Badge>
            <h1 className="mb-2 text-4xl font-black italic uppercase tracking-tighter text-white sm:text-5xl md:text-7xl">
              {car.name}
            </h1>
            <p className="mb-4 text-sm font-bold uppercase tracking-wide text-zinc-400 sm:tracking-widest">
              {car.model} - {car.year}
            </p>
            <p className="mb-8 text-2xl font-black italic text-mint sm:text-3xl">{car.price}</p>

            <p className="mb-8 text-sm font-bold uppercase leading-relaxed tracking-wide text-zinc-400 sm:tracking-widest">
              {car.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {car.tech.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-zinc-200 sm:tracking-widest"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              {car.specs.map((spec) => (
                <div key={spec.label} className="border-b border-white/5 pb-4">
                  <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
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
                className="h-14 w-full rounded-none bg-mint text-base font-black uppercase tracking-tighter text-black hover:bg-emerald-400 sm:h-16 sm:text-xl"
              >
                <Link href="/book-test-drive">Book a Test Drive</Link>
              </Button>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-none border-white/10 text-xs font-black uppercase tracking-tight text-white transition-colors hover:bg-white/5 hover:text-mint sm:text-sm"
                >
                  <Link href="/financing">
                    <CreditCard className="w-4 h-4 mr-2" /> Financing Options
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-none border-white/10 text-xs font-black uppercase tracking-tight text-white transition-colors hover:bg-white/5 hover:text-mint sm:text-sm"
                >
                  <Link href="/support">
                    <Shield className="w-4 h-4 mr-2" /> After-Sales Support
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16 border-t border-white/10 pt-12 sm:mt-20 sm:pt-16">
          <h2 className="mb-8 text-2xl font-black italic uppercase text-white sm:text-3xl">
            Key Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {car.highlights.map((item) => (
              <div key={item} className="border border-white/10 bg-zinc-900/50 p-5 sm:p-6">
                <p className="text-sm font-bold uppercase tracking-wide text-zinc-200 sm:tracking-wider">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-white/10 pt-16 sm:mt-20 sm:pt-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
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
