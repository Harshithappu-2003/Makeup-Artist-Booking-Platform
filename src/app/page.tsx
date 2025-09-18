"use client";

import Link from "next/link";
import CategoryCarousel from "@/components/CategoryCarousel";

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-8rem)]">
      {/* Hero */}
      <section id="hero" className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(0,0,0,.55), rgba(0,0,0,.25)), url(https://images.unsplash.com/photo-1522336572468-97b06e8ef143?q=80&w=2000&auto=format&fit=crop)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">
              Book Your Dream Glam
            </h1>
            <p className="mt-4 text-white/90 text-lg">
              Discover vetted makeup artists for bridal, party, fashion, and more.
              Browse looks, compare prices, and book in minutes.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/artists/bridal-makeup"
                className="inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-fuchsia-600 shadow hover:opacity-90"
              >
                Explore Bridal Artists
              </Link>
              <a
                href="#categories"
                className="inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium bg-white/90 text-foreground hover:bg-white"
              >
                Browse Categories
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Carousel */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CategoryCarousel />
      </section>

      {/* Value props */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Curated Artists",
              desc: "Top-rated professionals with portfolios you can trust.",
            },
            { title: "Transparent Pricing", desc: "Know your cost upfront. No surprises." },
            { title: "Instant Booking", desc: "Pick a slot and confirm in minutes." },
          ].map((v) => (
            <div key={v.title} className="rounded-xl border border-border p-6 bg-card/60">
              <h3 className="font-medium text-lg">{v.title}</h3>
              <p className="text-muted-foreground mt-1 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}