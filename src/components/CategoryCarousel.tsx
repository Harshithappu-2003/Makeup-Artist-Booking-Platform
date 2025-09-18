"use client";

import Link from "next/link";
import { useRef } from "react";
import { categories } from "@/lib/data";

export default function CategoryCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="relative">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Explore Categories</h2>
        <div className="hidden sm:flex gap-2">
          <button onClick={() => scroll(-1)} className="h-9 w-9 rounded-full border border-border hover:bg-secondary" aria-label="Previous">‹</button>
          <button onClick={() => scroll(1)} className="h-9 w-9 rounded-full border border-border hover:bg-secondary" aria-label="Next">›</button>
        </div>
      </div>
      <div ref={ref} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 pr-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/artists/${c.slug}`}
            className="min-w-[85%] sm:min-w-[320px] snap-start rounded-xl overflow-hidden group relative"
          >
            <div className={`h-48 sm:h-56 bg-cover bg-center`} style={{backgroundImage:`linear-gradient(to top, rgba(0,0,0,.45), rgba(0,0,0,.1)), url(${c.image})`}} />
            <div className="absolute inset-0 p-4 flex flex-col justify-end">
              <span className={`inline-flex w-max text-xs px-2 py-1 rounded-full text-white bg-gradient-to-r ${c.gradient} shadow`}>Trending</span>
              <h3 className="mt-2 text-white text-lg font-semibold">{c.name}</h3>
              <p className="text-white/80 text-sm line-clamp-1">{c.description}</p>
              <div className="mt-3 inline-flex items-center text-white text-sm opacity-90 group-hover:opacity-100">Browse artists →</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}