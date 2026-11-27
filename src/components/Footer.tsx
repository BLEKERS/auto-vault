import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="closing bg-navy text-slate-300">
      <div className="wrap py-[72px]">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 text-white">
              <span className="grid size-9 place-items-center rounded-lg bg-white/10 text-gold">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <span className="font-bold">Cebu <span className="text-gold">AutoVault</span></span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              A safer way to buy and sell verified mid-to-luxury cars in Cebu.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-white">Explore</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a className="transition hover:text-gold" href="#featured-cars">Featured Cars</a></li>
              <li><a className="transition hover:text-gold" href="#how-it-works">How It Works</a></li>
              <li><a className="transition hover:text-gold" href="#trust">Why AutoVault</a></li>
            </ul>
          </div>

          <div id="contact" className="scroll-mt-20">
            <p className="text-sm font-bold text-white">Get started</p>
            <p className="mt-4 text-sm leading-relaxed">
              Ready to list or view a car? Send your details and the team will guide your next step.
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-gold px-5 text-xs font-bold text-navy transition hover:bg-[#d8b66f] sm:text-sm"
            >
              List Your Car (₱0 Upfront)
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-400">
          © 2026 Cebu AutoVault. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
