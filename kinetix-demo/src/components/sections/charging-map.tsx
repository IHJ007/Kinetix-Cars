"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Zap } from "lucide-react";

const STATIONS = [
  { name: "Kinetix Hub Gulshan", area: "Gulshan-2", status: "Operational", type: "Supercharger" },
  { name: "Dhanmondi Central", area: "Dhanmondi 27", status: "Operational", type: "Fast Charger" },
  { name: "Purbachal Express", area: "Sector 4", status: "Under Construction", type: "Supercharger" },
  { name: "Banani Sky", area: "Road 11", status: "Operational", type: "Fast Charger" },
];

type ChargingMapProps = {
  title: string;
  subtitle: string;
  dialogTitle: string;
  dialogStatus: string;
};

export function ChargingMap({ title, subtitle, dialogTitle, dialogStatus }: ChargingMapProps) {
  return (
    <section className="py-24 bg-zinc-950 px-4 border-y border-white/5">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-black italic text-white uppercase tracking-tighter">
          {title}
        </h2>
        <p className="mt-4 text-zinc-400 font-bold uppercase tracking-widest max-w-xl mx-auto">
          {subtitle}
        </p>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="mt-12 bg-transparent border-2 border-mint text-mint font-black uppercase tracking-tighter hover:bg-mint hover:text-black rounded-none px-12 py-8 text-xl">
              <MapPin className="mr-2 w-6 h-6" />
              Explore Charging Network
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-3xl font-black italic uppercase italic text-mint">
                {dialogTitle}
              </DialogTitle>
            </DialogHeader>
            <div className="mt-6 space-y-4">
              <div className="h-64 bg-zinc-800 rounded-lg flex items-center justify-center border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                  <div className="w-full h-full bg-[radial-gradient(#55e6c1_1px,transparent_1px)] [background-size:20px_20px]" />
                </div>
                <div className="relative z-10 text-center">
                  <MapPin className="w-12 h-12 text-mint mx-auto mb-2 animate-bounce" />
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-500">
                    {dialogStatus}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {STATIONS.map((station) => (
                  <div key={station.name} className="p-4 bg-black/50 border border-white/5 flex items-start space-x-4">
                    <div className="bg-mint/10 p-2">
                      <Zap className="w-4 h-4 text-mint" />
                    </div>
                    <div>
                      <h4 className="font-black uppercase text-sm italic">{station.name}</h4>
                      <p className="text-xs text-zinc-500 uppercase font-bold tracking-tighter">{station.area}</p>
                      <div className="mt-2 flex items-center space-x-2">
                        <span className={`w-2 h-2 rounded-full ${station.status === "Operational" ? "bg-emerald-500" : "bg-amber-500"}`} />
                        <span className="text-[10px] uppercase font-black tracking-widest text-zinc-400">{station.status}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
