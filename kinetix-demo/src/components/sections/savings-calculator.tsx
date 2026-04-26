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
  const monthlyEvCost =
    evElectricityNeeded * SAVINGS_CONSTANTS.ELECTRICITY_COST_PER_KWH;
  const monthlySavings = monthlyPetrolCost - monthlyEvCost;

  return (
    <section className="bg-black px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white sm:text-4xl md:text-6xl">
              {title}
            </h2>
            <p className="mt-6 text-base font-bold uppercase leading-relaxed tracking-wide text-zinc-400 sm:text-xl sm:tracking-widest">
              {subtitle}
            </p>

            <div className="mt-12 space-y-8">
              <div>
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs font-black uppercase tracking-wide text-zinc-500 sm:text-sm sm:tracking-widest">
                    Current Monthly Fuel Cost (BDT)
                  </span>
                  <span className="text-2xl font-black italic text-mint">
                    BDT {monthlyPetrolCost.toLocaleString()}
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Card className="border-white/5 bg-zinc-900 p-5 sm:p-6">
                  <div className="mb-2 flex items-center space-x-3">
                    <Fuel className="h-5 w-5 text-zinc-500" />
                    <span className="text-xs font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                      Petrol Cost
                    </span>
                  </div>
                  <span className="text-2xl font-black italic text-white">
                    BDT {Math.round(monthlyPetrolCost).toLocaleString()}
                  </span>
                </Card>
                <Card className="border-2 border-mint/20 bg-zinc-900 p-5 sm:p-6">
                  <div className="mb-2 flex items-center space-x-3">
                    <Zap className="h-5 w-5 text-mint" />
                    <span className="text-xs font-bold uppercase tracking-wide text-mint sm:tracking-widest">
                      Kinetix Cost
                    </span>
                  </div>
                  <span className="text-2xl font-black italic text-mint">
                    BDT {Math.round(monthlyEvCost).toLocaleString()}
                  </span>
                </Card>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-mint/10 blur-3xl" />
            <div className="relative border-white/10 glass p-6 text-center sm:p-12">
              <span className="text-xs font-black uppercase tracking-wide text-zinc-500 sm:text-sm sm:tracking-widest">
                Estimated Monthly Savings
              </span>
              <div className="mt-6 break-words text-5xl font-black italic uppercase tracking-tighter text-white sm:text-7xl md:text-9xl">
                BDT {Math.round(monthlySavings).toLocaleString()}
              </div>
              <p className="mt-6 text-sm font-bold uppercase tracking-wide text-mint sm:text-lg sm:tracking-widest">
                That&apos;s BDT {Math.round(monthlySavings * 12).toLocaleString()} per
                year
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:mt-12 sm:grid-cols-3 sm:gap-8 sm:pt-12">
                <div>
                  <div className="text-2xl font-black italic text-white">0</div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                    CO2 Emission
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black italic text-white">1/5</div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                    Service Cost
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black italic text-white">100%</div>
                  <div className="text-[10px] font-bold uppercase tracking-wide text-zinc-500 sm:tracking-widest">
                    Renewable
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
