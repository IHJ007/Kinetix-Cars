"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Calendar, User, Phone, Car } from "lucide-react";
import { subscribeVehicles } from "@/lib/db";
import { FALLBACK_VEHICLES } from "@/lib/vehicle-data";

export default function BookTestDrivePage() {
  const [vehicleNames, setVehicleNames] = useState<string[]>(
    FALLBACK_VEHICLES.map((vehicle) => vehicle.name)
  );

  useEffect(() => {
    const unsubscribe = subscribeVehicles((vehicles) => {
      if (vehicles.length > 0) {
        setVehicleNames(vehicles.map((vehicle) => `${vehicle.name} (${vehicle.model})`));
      }
    });
    return unsubscribe;
  }, []);

  return (
    <main className="min-h-screen bg-black px-4 pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="max-w-4xl mx-auto">
        <h1 className="mb-6 text-4xl font-black italic uppercase tracking-tighter text-white text-lift sm:text-5xl md:mb-8 md:text-8xl">
          Experience <span className="text-mint text-glow">Electric</span>
        </h1>
        <p className="mb-10 max-w-2xl text-base font-bold uppercase tracking-wide text-zinc-400 text-lift sm:text-xl sm:tracking-widest md:mb-16">
          Book your personalized test drive session at our Banani showroom. 
        </p>

        <form className="space-y-8 border border-white/10 bg-zinc-900 p-5 sm:p-8 md:p-12" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 sm:tracking-[0.3em]">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Irfan"
                  className="w-full border border-white/10 bg-black p-4 pl-12 text-sm font-bold uppercase tracking-wide text-white transition-colors focus:border-mint focus:outline-none sm:tracking-widest"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 sm:tracking-[0.3em]">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="tel" 
                  placeholder="+880 1XXX-XXXXXX"
                  className="w-full border border-white/10 bg-black p-4 pl-12 text-sm font-bold uppercase tracking-wide text-white transition-colors focus:border-mint focus:outline-none sm:tracking-widest"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 sm:tracking-[0.3em]">Model Interest</label>
              <div className="relative">
                <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <select className="w-full appearance-none border border-white/10 bg-black p-4 pl-12 text-sm font-bold uppercase tracking-wide text-white transition-colors focus:border-mint focus:outline-none sm:tracking-widest">
                  {vehicleNames.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 sm:tracking-[0.3em]">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="date" 
                  className="w-full border border-white/10 bg-black p-4 pl-12 text-sm font-bold uppercase tracking-wide text-white transition-colors focus:border-mint focus:outline-none sm:tracking-widest invert"
                />
              </div>
            </div>
          </div>

          <Button className="h-14 w-full rounded-none bg-mint text-base font-black uppercase tracking-tighter text-black hover:bg-emerald-400 sm:h-16 sm:text-xl">
            Confirm Booking <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
          
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-600 sm:tracking-[0.2em]">
            Our Banani showroom team will contact you within 2 hours to confirm your slot.
          </p>
        </form>
      </div>
    </main>
  );
}
