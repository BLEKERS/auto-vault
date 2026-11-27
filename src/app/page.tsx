import CarCard from "@/components/CarCard";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import TrustBadges from "@/components/TrustBadges";
import carsData from "@/data/cars.json";
import type { Car } from "@/lib/types";

const cars = carsData as Car[];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <HowItWorks />
        <section id="featured-cars" className="scroll-mt-20 bg-white py-[72px]">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.2em] text-[#8b6b2f] uppercase">Featured cars</p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy sm:text-4xl">
                  Verified picks, ready for a closer look.
                </h2>
              </div>
              <p className="text-sm text-slate-500">
                {cars.length} sample listings · Cebu area
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
