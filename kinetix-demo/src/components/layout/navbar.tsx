"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-black tracking-tighter text-mint italic">
                KINETIX
              </span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/models" className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-mint transition-colors">
              Models
            </Link>
            <Link href="/technology" className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-mint transition-colors">
              Tech
            </Link>
            <Link href="/charging" className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-mint transition-colors">
              Charging
            </Link>
            <Link href="/store" className="text-sm font-bold uppercase tracking-widest text-zinc-400 hover:text-mint transition-colors">
              Store
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link href="/book-test-drive">
              <Button variant="default" className="bg-mint text-black font-black uppercase tracking-tighter hover:bg-emerald-400 rounded-none px-8">
                Book Test Drive
              </Button>
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-mint p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 right-0 glass border-b border-white/10 py-8 px-4 flex flex-col space-y-6"
          >
            <Link href="/models" className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-mint">
              Models
            </Link>
            <Link href="/technology" className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-mint">
              Tech
            </Link>
            <Link href="/charging" className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-mint">
              Charging
            </Link>
            <Link href="/book-test-drive">
              <Button className="bg-mint text-black font-black uppercase tracking-tighter hover:bg-emerald-400 rounded-none w-full py-6">
                Book Test Drive
              </Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
