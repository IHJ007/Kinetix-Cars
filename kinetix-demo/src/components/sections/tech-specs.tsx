"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Shield, Cpu } from "lucide-react";

export function TechSpecs() {
  return (
    <section className="bg-black px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center md:mb-16">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white sm:text-4xl md:text-6xl">
            Pure <span className="text-mint">Performance</span>
          </h2>
          <p className="mt-4 text-sm font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
            Engineering excellence in every module.
          </p>
        </div>

        <Tabs defaultValue="battery" className="max-w-4xl mx-auto">
          <TabsList className="h-auto w-full flex-col border border-white/5 bg-zinc-900 p-1 sm:h-16 sm:flex-row">
            <TabsTrigger value="battery" className="h-auto w-full rounded-none py-2 text-xs font-black uppercase tracking-wide data-[state=active]:bg-mint data-[state=active]:text-black sm:h-full sm:flex-1 sm:py-0 sm:text-sm sm:tracking-widest whitespace-normal">
              <Zap className="mr-2 w-4 h-4" />
              Battery
            </TabsTrigger>
            <TabsTrigger value="motor" className="h-auto w-full rounded-none py-2 text-xs font-black uppercase tracking-wide data-[state=active]:bg-mint data-[state=active]:text-black sm:h-full sm:flex-1 sm:py-0 sm:text-sm sm:tracking-widest whitespace-normal">
              <Cpu className="mr-2 w-4 h-4" />
              Motor
            </TabsTrigger>
            <TabsTrigger value="safety" className="h-auto w-full rounded-none py-2 text-xs font-black uppercase tracking-wide data-[state=active]:bg-mint data-[state=active]:text-black sm:h-full sm:flex-1 sm:py-0 sm:text-sm sm:tracking-widest whitespace-normal">
              <Shield className="mr-2 w-4 h-4" />
              Safety
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="battery" className="mt-8">
            <div className="grid grid-cols-1 items-center gap-6 border-white/5 glass p-5 sm:p-8 md:grid-cols-2 md:gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-black italic uppercase text-white sm:text-3xl">Ultima LFP Technology</h3>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Our custom-engineered Lithium-Iron-Phosphate cells are designed to withstand Dhaka&apos;s humidity and heat, offering a lifespan of over 500,000 km.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-mint italic">100 kWh</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-wide sm:tracking-widest">Capacity</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-mint italic">18 min</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-wide sm:tracking-widest">10-80% Charge</div>
                  </div>
                </div>
              </div>
              <div className="flex h-48 items-center justify-center rounded-lg bg-zinc-800/50 sm:h-64">
                <Zap className="h-20 w-20 text-mint opacity-20 sm:h-24 sm:w-24" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="motor" className="mt-8">
            <div className="grid grid-cols-1 items-center gap-6 border-white/5 glass p-5 sm:p-8 md:grid-cols-2 md:gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-black italic uppercase text-white sm:text-3xl">HyperDrive Dual-Motor</h3>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Experience instant torque that redefines city driving. 0-100 km/h in under 3.2 seconds for the GT variant.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-mint italic">750 HP</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-wide sm:tracking-widest">Peak Power</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-mint italic">1050 Nm</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-wide sm:tracking-widest">Torque</div>
                  </div>
                </div>
              </div>
              <div className="flex h-48 items-center justify-center rounded-lg bg-zinc-800/50 sm:h-64">
                <Cpu className="h-20 w-20 text-mint opacity-20 sm:h-24 sm:w-24" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="safety" className="mt-8">
            <div className="grid grid-cols-1 items-center gap-6 border-white/5 glass p-5 sm:p-8 md:grid-cols-2 md:gap-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-black italic uppercase text-white sm:text-3xl">Vision AI OS</h3>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  360-degree LiDAR and ultrasonic sensors provide predictive hazard detection, specifically tuned for the complex traffic patterns of Dhaka.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-mint italic">5-Star</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-wide sm:tracking-widest">Euro NCAP</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-mint italic">8 Cameras</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-wide sm:tracking-widest">Vision System</div>
                  </div>
                </div>
              </div>
              <div className="flex h-48 items-center justify-center rounded-lg bg-zinc-800/50 sm:h-64">
                <Shield className="h-20 w-20 text-mint opacity-20 sm:h-24 sm:w-24" />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
