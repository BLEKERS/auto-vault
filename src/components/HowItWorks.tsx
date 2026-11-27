import { BadgeCheck, CalendarDays, ClipboardCheck } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Share your car details",
    description: "Send the basics—model, year, mileage, documents, and asking price. No upfront fee to list.",
  },
  {
    icon: BadgeCheck,
    title: "We verify the paperwork",
    description: "Our team reviews the OR/CR and listing details so buyers see a clearer, more trustworthy ad.",
  },
  {
    icon: CalendarDays,
    title: "Book a verified viewing",
    description: "Shortlist a car, arrange a guided viewing in Cebu, and inspect it with confidence.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-slate-50 py-20">
      <div className="wrap">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#8b6b2f] uppercase">How it works</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy sm:text-4xl">
            Three clear steps, from listing to viewing.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Built for people who value transparency as much as the car itself.
          </p>
        </div>

        <div data-ui className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <span className="absolute top-6 right-7 text-2xl font-bold text-slate-500">0{index + 1}</span>
              <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
