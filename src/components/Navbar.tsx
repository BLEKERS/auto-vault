import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <header className="nav sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 text-navy">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy text-gold">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <span className="text-sm font-bold tracking-tight">
            <span className="hidden sm:inline">Cebu </span><span className="hidden text-[#8b6b2f] min-[360px]:inline">AutoVault</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex" aria-label="Main navigation">
          <a className="transition hover:text-navy" href="#trust">Why AutoVault</a>
          <a className="transition hover:text-navy" href="#how-it-works">How It Works</a>
          <a className="transition hover:text-navy" href="#featured-cars">Featured Cars</a>
        </nav>

        <a
          href="#contact"
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-gold px-3 text-xs font-bold text-navy shadow-sm transition hover:bg-[#d8b66f] sm:px-5 sm:text-sm"
        >
          List Your Car (₱0 Upfront)
        </a>
      </div>
    </header>
  );
}
