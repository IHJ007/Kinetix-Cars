"use client";

import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { SAVINGS_CONSTANTS } from "@/lib/constants";
import { Fuel, Zap } from "lucide-react";

type SavingsCalculatorProps = {
  title: string;
  subtitle: string;
};

export function SavingsCalculator({ title, subtitle }: SavingsCalculatorProps) {
  const [fuelCost, setFuelCost] = useState([15000]); // Monthly fuel cost in BDT

  const monthlyPetrolCost = fuelCost[0];
  const distanceMonthly =
    (monthlyPetrolCost / SAVINGS_CONSTANTS.AVERAGE_PETROL_PRICE_PER_LITER) *
    SAVINGS_CONSTANTS.AVERAGE_MILEAGE_PER_LITER;
  const evElectricityNeeded =
    (distanceMonthly / 100) * SAVINGS_CONSTANTS.EV_EFFICIENCY_KWH_PER_100KM;
  const monthlyEvCost = evElectricityNeeded * SAVINGS_CONSTANTS.ELECTRICITY_COST_PER_KWH;
  const monthlySavings = monthlyPetrolCost - monthlyEvCost;

  return (
    <section className="py-24 bg-black px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black italic text-white uppercase tracking-tighter">
              {title}
            </h2>
            <p className="mt-6 text-xl text-zinc-400 font-bold uppercase tracking-widest leading-relaxed">
              {subtitle}
            </p>

            <div className="mt-12 space-y-8">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-black uppercase text-zinc-500 tracking-widest">
                    Current Monthly Fuel Cost (BDT)
                  </span>
                  <span className="text-2xl font-black italic text-mint italic">
                    ৳ {monthlyPetrolCost.toLocaleString()}
                  </span>
                </div>
                <Slider
                  defaultValue={[15000]}
                  max={50000}
                  step={1000}
                  onValueChange={setFuelCost}
                  className="py-4"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-zinc-900 border-white/5 p-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <Fuel className="w-5 h-5 text-zinc-500" />
                    <span className="text-xs font-bold uppercase text-zinc-500 tracking-widest">Petrol Cost</span>
                  </div>
                  <span className="text-2xl font-black italic text-white italic">
                    ৳ {Math.round(monthlyPetrolCost).toLocaleString()}
                  </span>
                </Card>
                <Card className="bg-zinc-900 border-mint/20 border-2 p-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <Zap className="w-5 h-5 text-mint" />
                    <span className="text-xs font-bold uppercase text-mint tracking-widest">Kinetix Cost</span>
                  </div>
                  <span className="text-2xl font-black italic text-mint italic">
                    ৳ {Math.round(monthlyEvCost).toLocaleString()}
                  </span>
                </Card>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-mint/10 blur-3xl rounded-full" />
            <div className="relative glass p-12 text-center border-white/10">
              <span className="text-sm font-black uppercase text-zinc-500 tracking-widest">
                Estimated Monthly Savings
              </span>
              <div className="mt-6 text-7xl md:text-9xl font-black italic tracking-tighter text-white uppercase italic">
                ৳{Math.round(monthlySavings).toLocaleString()}
              </div>
              <p className="mt-6 text-lg font-bold uppercase tracking-widest text-mint">
                That&apos;s ৳ {Math.round(monthlySavings * 12).toLocaleString()} per year
              </p>

              <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-2xl font-black text-white italic">0</div>
                  <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">CO2 Emission</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white italic">1/5</div>
                  <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Service Cost</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white italic">100%</div>
                  <div className="text-[10px] font-bold uppercase text-zinc-500 tracking-widest">Renewable</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
