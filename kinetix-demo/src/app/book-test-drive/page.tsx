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
    <main className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter mb-8 text-lift">
          Experience <span className="text-mint text-glow">Electric</span>
        </h1>
        <p className="text-xl text-zinc-400 font-bold uppercase tracking-widest mb-16 max-w-2xl text-lift">
          Book your personalized test drive session at our Banani showroom. 
        </p>

        <form className="bg-zinc-900 p-8 md:p-12 border border-white/10 space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Irfan"
                  className="w-full bg-black border border-white/10 p-4 pl-12 text-white font-bold uppercase tracking-widest text-sm focus:border-mint focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="tel" 
                  placeholder="+880 1XXX-XXXXXX"
                  className="w-full bg-black border border-white/10 p-4 pl-12 text-white font-bold uppercase tracking-widest text-sm focus:border-mint focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Model Interest</label>
              <div className="relative">
                <Car className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <select className="w-full bg-black border border-white/10 p-4 pl-12 text-white font-bold uppercase tracking-widest text-sm focus:border-mint focus:outline-none transition-colors appearance-none">
                  {vehicleNames.map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">Preferred Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                  type="date" 
                  className="w-full bg-black border border-white/10 p-4 pl-12 text-white font-bold uppercase tracking-widest text-sm focus:border-mint focus:outline-none transition-colors invert"
                />
              </div>
            </div>
          </div>

          <Button className="w-full bg-mint text-black font-black uppercase tracking-tighter hover:bg-emerald-400 rounded-none h-16 text-xl">
            Confirm Booking <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
          
          <p className="text-center text-[10px] text-zinc-600 font-bold uppercase tracking-[0.2em]">
            Our Banani showroom team will contact you within 2 hours to confirm your slot.
          </p>
        </form>
      </div>
    </main>
  );
}
