"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import Link from "next/link";
import type { Vehicle } from "@/lib/vehicle-data";

interface CarCardProps {
  car: Vehicle;
  index?: number;
}

export function CarCard({ car, index = 0 }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
    >
      <Link href={`/models/${car.id}`} className="block group">
        <Card className="bg-zinc-900 border-white/10 group-hover:border-mint transition-colors duration-500 rounded-none overflow-hidden h-full">
          <CardHeader className="p-0">
            <div className="relative h-56 overflow-hidden sm:h-64">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
              />
              <div className="absolute top-4 left-4 glass px-3 py-1">
                <span className="text-xs font-black uppercase text-mint tracking-tighter">
                  {car.type}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-5 sm:p-6">
            <CardTitle className="text-xl font-black italic uppercase text-white transition-colors group-hover:text-mint sm:text-2xl break-words">
              {car.name}
            </CardTitle>

            <p className="mt-2 break-words text-[11px] font-bold uppercase tracking-wide text-zinc-400 sm:text-xs sm:tracking-widest">
              {car.model} - {car.year} - {car.slug}
            </p>

            <p className="mt-4 text-[11px] font-bold uppercase tracking-wide text-zinc-500 leading-relaxed">
              {car.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {car.tech.slice(0, 2).map((tech) => (
                <span
                  key={tech}
                  className="bg-mint px-2 py-1 text-[10px] font-black uppercase tracking-wide text-black sm:tracking-wider"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-2">
              <div className="mb-2 flex items-end justify-between gap-4">
                <span className="text-[11px] font-bold uppercase tracking-wide text-zinc-500 sm:text-xs sm:tracking-widest">
                  Range Efficiency
                </span>
                <span className="text-sm font-black text-mint italic">
                  {car.range}km
                </span>
              </div>
              <Progress value={(car.range / 700) * 100} className="h-1 bg-white/5" />
            </div>
          </CardContent>
          <CardFooter className="flex items-center justify-between p-5 pt-0 sm:p-6 sm:pt-0">
            <div className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wide text-zinc-500 sm:text-xs sm:tracking-widest">
                Retail Price
              </span>
              <span className="text-lg font-black italic text-white sm:text-xl">{car.price}</span>
            </div>
            <Button
              size="icon"
              className="h-11 w-11 rounded-none bg-mint text-black hover:bg-emerald-400 sm:h-12 sm:w-12"
            >
              <Zap className="w-5 h-5 fill-current" />
            </Button>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
