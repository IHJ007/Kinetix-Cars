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
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=2000"
          alt="Dark EV Aesthetic"
          className="w-full h-full object-cover opacity-50 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_90%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-[120px] font-black italic text-white uppercase tracking-tighter leading-[0.85] mb-8 text-lift">
            {title} <br />
            <span className="text-mint text-glow">{accent}</span> TODAY
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-100 font-bold uppercase tracking-widest mb-12 leading-relaxed text-lift">
            {description}
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Button asChild size="lg" className="bg-mint text-black font-black uppercase tracking-tighter hover:bg-emerald-400 rounded-none px-12 h-16 text-xl">
              <Link href="/models">
                Explore Lineup <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/20 text-white font-black uppercase tracking-tighter hover:bg-white/10 rounded-none px-12 h-16 text-xl">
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

      <div className="absolute bottom-8 left-1/2 z-20 w-full max-w-7xl -translate-x-1/2 px-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CATEGORY_CARDS.map((category) => (
            <div
              key={category.name}
              className="border border-white/10 bg-black/60 p-5 backdrop-blur-sm"
            >
              <h3 className="text-mint text-xl font-black uppercase tracking-tighter">
                {category.name}
              </h3>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-zinc-300">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
