"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Shield, Cpu } from "lucide-react";

export function TechSpecs() {
  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black italic text-white uppercase tracking-tighter">
            Pure <span className="text-mint">Performance</span>
          </h2>
          <p className="mt-4 text-zinc-500 font-bold uppercase tracking-widest">
            Engineering excellence in every module.
          </p>
        </div>

        <Tabs defaultValue="battery" className="max-w-4xl mx-auto">
          <TabsList className="w-full bg-zinc-900 border border-white/5 h-16 rounded-none p-1">
            <TabsTrigger value="battery" className="flex-1 h-full rounded-none data-[state=active]:bg-mint data-[state=active]:text-black font-black uppercase tracking-widest">
              <Zap className="mr-2 w-4 h-4" />
              Battery
            </TabsTrigger>
            <TabsTrigger value="motor" className="flex-1 h-full rounded-none data-[state=active]:bg-mint data-[state=active]:text-black font-black uppercase tracking-widest">
              <Cpu className="mr-2 w-4 h-4" />
              Motor
            </TabsTrigger>
            <TabsTrigger value="safety" className="flex-1 h-full rounded-none data-[state=active]:bg-mint data-[state=active]:text-black font-black uppercase tracking-widest">
              <Shield className="mr-2 w-4 h-4" />
              Safety
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="battery" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center glass p-8 border-white/5">
              <div className="space-y-6">
                <h3 className="text-3xl font-black italic text-white uppercase italic">Ultima LFP Technology</h3>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Our custom-engineered Lithium-Iron-Phosphate cells are designed to withstand Dhaka&apos;s humidity and heat, offering a lifespan of over 500,000 km.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-mint italic">100 kWh</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Capacity</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-mint italic">18 min</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">10-80% Charge</div>
                  </div>
                </div>
              </div>
              <div className="h-64 bg-zinc-800/50 rounded-lg flex items-center justify-center">
                <Zap className="w-24 h-24 text-mint opacity-20" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="motor" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center glass p-8 border-white/5">
              <div className="space-y-6">
                <h3 className="text-3xl font-black italic text-white uppercase italic">HyperDrive Dual-Motor</h3>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  Experience instant torque that redefines city driving. 0-100 km/h in under 3.2 seconds for the GT variant.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-mint italic">750 HP</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Peak Power</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-mint italic">1050 Nm</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Torque</div>
                  </div>
                </div>
              </div>
              <div className="h-64 bg-zinc-800/50 rounded-lg flex items-center justify-center">
                <Cpu className="w-24 h-24 text-mint opacity-20" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="safety" className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center glass p-8 border-white/5">
              <div className="space-y-6">
                <h3 className="text-3xl font-black italic text-white uppercase italic">Vision AI OS</h3>
                <p className="text-zinc-400 font-medium leading-relaxed">
                  360-degree LiDAR and ultrasonic sensors provide predictive hazard detection, specifically tuned for the complex traffic patterns of Dhaka.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-black text-mint italic">5-Star</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Euro NCAP</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-mint italic">8 Cameras</div>
                    <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Vision System</div>
                  </div>
                </div>
              </div>
              <div className="h-64 bg-zinc-800/50 rounded-lg flex items-center justify-center">
                <Shield className="w-24 h-24 text-mint opacity-20" />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
