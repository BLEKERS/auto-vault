import Image from "next/image";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import type { Car } from "@/lib/types";

export default function CarCard({ car }: { car: Car }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={car.image}
          alt={car.imageAlt}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="eager"
        />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-navy shadow-sm">
          <BadgeCheck className="size-4 text-[#8b6b2f]" aria-hidden="true" />
          OR/CR Verified
        </span>
      </div>

      <div className="p-4 lg:p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-3">
          <div>
            <h3 className="text-base font-bold text-navy lg:text-lg">{car.name}</h3>
            <p className="mt-1 text-xs text-slate-500 lg:text-sm">{car.year}</p>
          </div>
          <p className="shrink-0 text-base font-bold text-navy lg:text-lg">{car.price}</p>
        </div>

        <p className="mt-4 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="size-4" aria-hidden="true" />
          {car.location}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {car.specs.map((spec) => (
            <span key={spec} className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 lg:px-3 lg:text-xs">
              {spec}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-3 text-xs font-bold text-navy transition hover:bg-[#d8b66f] lg:px-5 lg:text-sm"
        >
          Book Verified Viewing
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
