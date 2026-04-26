import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4 md:gap-16">
        <div className="col-span-1 md:col-span-2">
          <span className="text-3xl font-black italic tracking-tighter text-mint">
            KINETIX
          </span>
          <p className="mt-6 max-w-sm text-sm font-bold uppercase leading-relaxed tracking-wide text-zinc-500 sm:tracking-widest">
            Accelerating the transition to sustainable energy in Bangladesh.
            Engineering the future of performance.
          </p>
        </div>

        <div>
          <h4 className="mb-6 font-black uppercase italic text-white">Explore</h4>
          <ul className="space-y-3 text-sm font-bold uppercase tracking-wide text-zinc-500 sm:space-y-4 sm:tracking-widest">
            <li>
              <Link href="/models" className="transition-colors hover:text-mint">
                All Models
              </Link>
            </li>
            <li>
              <Link href="/technology" className="transition-colors hover:text-mint">
                Battery Tech
              </Link>
            </li>
            <li>
              <Link href="/charging" className="transition-colors hover:text-mint">
                Charging Network
              </Link>
            </li>
            <li>
              <Link href="/store" className="transition-colors hover:text-mint">
                Kinetix Store
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-black uppercase italic text-white">Location</h4>
          <p className="text-sm font-bold uppercase leading-loose tracking-wide text-zinc-500 sm:tracking-widest">
            Kinetix Showroom
            <br />
            Lalbagh, Dhaka, Bangladesh
            <br />
          </p>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center md:mt-24 md:flex-row md:pt-12 md:text-left">
        <p className="text-[10px] font-bold uppercase tracking-wide text-zinc-600 sm:tracking-widest">
          (c) 2026 Kinetix EV Bangladesh. All rights reserved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-bold uppercase tracking-wide text-zinc-600 sm:tracking-widest md:justify-end">
          <Link href="/privacy" className="hover:text-mint">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-mint">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
