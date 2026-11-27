import { BadgeCheck, ClipboardCheck, MapPin, ShieldCheck } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "OR/CR verified",
    description: "Papers checked before a listing goes live.",
  },
  {
    icon: ShieldCheck,
    title: "Safer transactions",
    description: "Guided steps, no guesswork on ownership.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear car details",
    description: "Specs and history shared up front.",
  },
  {
    icon: MapPin,
    title: "Cebu-based",
    description: "Local support for local buyers and sellers.",
  },
];

export default function TrustBadges() {
  return (
    <section id="trust" className="scroll-mt-20 border-b border-slate-200 bg-white">
      <div className="wrap py-16">
        <div data-ui className="grid min-h-32 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold/15">
                <Icon className="size-5 text-[#8b6b2f]" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-bold text-navy">{title}</p>
                <p className="mt-1 text-sm leading-snug text-slate-500">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
