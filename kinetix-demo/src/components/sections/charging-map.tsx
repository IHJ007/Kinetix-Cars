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
    <section className="border-y border-white/5 bg-zinc-950 px-4 py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm font-bold uppercase tracking-wide text-zinc-400 sm:tracking-widest">
          {subtitle}
        </p>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="mt-12 w-full max-w-sm border-2 border-mint bg-transparent px-6 py-6 text-base font-black uppercase tracking-tight text-mint hover:bg-mint hover:text-black rounded-none sm:w-auto sm:max-w-none sm:px-12 sm:py-8 sm:text-xl sm:tracking-tighter">
              <MapPin className="mr-2 h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
              Explore Charging Network
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto border-white/10 bg-zinc-900 text-white">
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
