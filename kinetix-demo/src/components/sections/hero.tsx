"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import Link from "next/link";

const CATEGORY_CARDS = [
  {
    name: "Sedan",
    description: "Premium comfort for everyday and executive travel.",
  },
  {
    name: "Hatchback",
    description: "Compact and efficient for city life in Bangladesh.",
  },
  {
    name: "SUV",
    description: "Spacious and confident for family and long routes.",
  },
];

type HeroProps = {
  title: string;
  accent: string;
  description: string;
};

export function Hero({ title, accent, description }: HeroProps) {
  return (
    <section className="relative min-h-screen w-full bg-black">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=2000"
          alt="Dark EV Aesthetic"
          className="w-full h-full object-cover opacity-50 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_90%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 pb-12 pt-24 text-center lg:pb-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <h1 className="mb-6 text-5xl font-black italic uppercase tracking-tighter leading-[0.85] text-white text-lift sm:text-6xl md:text-8xl lg:mb-8 lg:text-[120px]">
            {title} <br />
            <span className="text-mint text-glow">{accent}</span> TODAY
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-base font-bold uppercase leading-relaxed tracking-wide text-zinc-100 text-lift sm:text-lg md:mb-12 md:text-xl md:tracking-widest">
            {description}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:gap-6 md:flex-row">
            <Button asChild size="lg" className="h-14 w-full max-w-xs rounded-none bg-mint px-8 text-lg font-black uppercase tracking-tighter text-black hover:bg-emerald-400 sm:h-16 sm:px-12 sm:text-xl md:w-auto">
              <Link href="/models">
                Explore Lineup <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 w-full max-w-xs rounded-none border-white/20 px-8 text-lg font-black uppercase tracking-tighter text-white hover:bg-white/10 sm:h-16 sm:px-12 sm:text-xl md:w-auto">
              <Link href="/charging">
                <Zap className="mr-2 w-5 h-5 text-mint" /> Charging Network
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>

      <div className="absolute right-8 bottom-24 hidden lg:block rotate-90 origin-right">
        <span className="text-zinc-800 text-8xl font-black italic uppercase tracking-tighter opacity-30 select-none">
          KINETIX RETAIL
        </span>
      </div>

      <div className="relative z-20 mx-auto mt-2 w-full max-w-7xl px-4 pb-8 lg:absolute lg:bottom-8 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 lg:pb-0">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CATEGORY_CARDS.map((category) => (
            <div
              key={category.name}
              className="border border-white/10 bg-black/60 p-4 backdrop-blur-sm sm:p-5"
            >
              <h3 className="text-mint text-lg font-black uppercase tracking-tighter sm:text-xl">
                {category.name}
              </h3>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-wide text-zinc-300 sm:tracking-widest">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
