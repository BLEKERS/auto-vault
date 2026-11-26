import Image from "next/image";
import { ArrowRight, BadgeCheck, Search } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative z-0 flex min-h-[calc(100svh-73px)] items-center overflow-hidden bg-navy text-white">
      <picture className="absolute inset-0 z-0 after:absolute after:inset-0 after:z-10 after:bg-gradient-to-r after:from-navy after:via-navy/95 after:to-navy/45 after:content-['']">
        <Image
          src="/cars/hero-mercedes.jpg"
          alt=""
          fill
          className="absolute inset-0 z-0 object-cover"
          sizes="(max-width: 768px) 200vw, 100vw"
          loading="eager"
          fetchPriority="high"
        />
      </picture>

      <div className="wrap relative z-20 grid gap-10 py-10 sm:py-16 lg:grid-cols-2 lg:items-start">
        <div className="hero-text max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-2 text-xs font-semibold tracking-wide text-gold uppercase">
            <BadgeCheck className="size-4" aria-hidden="true" />
            Verified cars, safer deals in Cebu
          </div>
          <h1 className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Buy &amp; Sell Verified Mid-to-Luxury Cars Safely
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Cebu AutoVault connects careful buyers and car owners with document checks, verified listings, and guided viewings—so every next step is made with confidence.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#featured-cars"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-xs font-bold text-navy shadow-lg transition hover:bg-[#d8b66f] sm:text-sm"
            >
              Browse Verified Cars
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-xs font-semibold text-white transition hover:border-gold hover:text-gold sm:text-sm"
            >
              <Search className="size-4" aria-hidden="true" />
              See How It Works
            </a>
          </div>
        </div>

        <div className="strip hidden justify-end lg:flex">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-widest text-gold uppercase">The AutoVault Standard</span>
              <BadgeCheck className="size-5 text-gold" aria-hidden="true" />
            </div>
            <p className="mt-5 text-2xl font-semibold">Verified before you visit.</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              OR/CR checked, details reviewed, and viewing arranged with the right people.
            </p>
            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Document check</span>
                <span className="font-semibold text-gold">Included</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Viewing support</span>
                <span className="font-semibold text-gold">Guided</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Listing fee</span>
                <span className="font-semibold text-gold">₱0 upfront</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
