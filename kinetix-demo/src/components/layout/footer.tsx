import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-24 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2">
          <span className="text-3xl font-black italic tracking-tighter text-mint italic">KINETIX</span>
          <p className="mt-6 text-zinc-500 font-bold uppercase tracking-widest leading-relaxed max-w-sm">
            Accelerating the transition to sustainable energy in Bangladesh. Engineering the future of performance.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-black uppercase italic mb-6">Explore</h4>
          <ul className="space-y-4 text-zinc-500 font-bold uppercase tracking-widest text-sm">
            <li><Link href="/models" className="hover:text-mint transition-colors">All Models</Link></li>
            <li><Link href="/technology" className="hover:text-mint transition-colors">Battery Tech</Link></li>
            <li><Link href="/charging" className="hover:text-mint transition-colors">Charging Network</Link></li>
            <li><Link href="/store" className="hover:text-mint transition-colors">Kinetix Store</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase italic mb-6">Location</h4>
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm leading-loose">
            Kinetix Showroom<br />
            Lalbagh, Dhaka, Bangladesh<br />
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-600">
          © 2026 Kinetix EV Bangladesh. All Rights Reserved.
        </p>
        <div className="flex space-x-8 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
          <Link href="/privacy" className="hover:text-mint">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-mint">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
