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
            <div className="relative h-64 overflow-hidden">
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
          <CardContent className="p-6">
            <CardTitle className="text-2xl font-black italic text-white uppercase group-hover:text-mint transition-colors">
              {car.name}
            </CardTitle>

            <p className="mt-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
              {car.model} - {car.year} - {car.slug}
            </p>

            <p className="mt-4 text-[11px] font-bold uppercase tracking-wide text-zinc-500 leading-relaxed">
              {car.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {car.tech.slice(0, 2).map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] font-black uppercase tracking-wider text-black bg-mint px-2 py-1"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-2">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                  Range Efficiency
                </span>
                <span className="text-sm font-black text-mint italic">
                  {car.range}km
                </span>
              </div>
              <Progress value={(car.range / 700) * 100} className="h-1 bg-white/5" />
            </div>
          </CardContent>
          <CardFooter className="p-6 pt-0 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
                Retail Price
              </span>
              <span className="text-xl font-black text-white italic">{car.price}</span>
            </div>
            <Button
              size="icon"
              className="bg-mint text-black hover:bg-emerald-400 rounded-none w-12 h-12"
            >
              <Zap className="w-5 h-5 fill-current" />
            </Button>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}
