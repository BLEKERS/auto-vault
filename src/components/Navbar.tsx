"use client";

import { ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  // shortcut: mid-page refresh paints transparent until the effect runs, upgrade with a pre-hydration script if that flash matters.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`nav fixed inset-x-0 top-0 z-50 border-b transition-all duration-200 ${
        scrolled
          ? "border-slate-200/80 bg-white/95 text-navy shadow-sm backdrop-blur"
          : "border-white/10 bg-transparent text-white"
      }`}
    >
      <div className="wrap flex h-18 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy text-gold">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </span>
          <span className="text-sm font-bold tracking-tight">
            <span className="hidden sm:inline">Cebu </span><span className={`hidden min-[360px]:inline ${scrolled ? "text-[#8b6b2f]" : "text-gold"}`}>AutoVault</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium opacity-80 transition hover:opacity-100 lg:flex" aria-label="Main navigation">
          <a className="transition hover:text-gold" href="#trust">Why AutoVault</a>
          <a className="transition hover:text-gold" href="#how-it-works">How It Works</a>
          <a className="transition hover:text-gold" href="#featured-cars">Featured Cars</a>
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
