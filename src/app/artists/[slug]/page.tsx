"use client";

import { useMemo, useState } from "react";
import { categories, artists, getCategoryBySlug } from "@/lib/data";
import ArtistCard from "@/components/ArtistCard";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function ArtistListingPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const category = getCategoryBySlug(slug);

  const [q, setQ] = useState("");
  const [sub, setSub] = useState<string>("all");
  const [city, setCity] = useState<string>("all");

  const filtered = useMemo(() => {
    const list = artists.filter((a) => a.categorySlug === slug);
    const bySub = sub === "all" ? list : list.filter((a) => a.subcategoryId === sub);
    const byCity = city === "all" ? bySub : bySub.filter((a) => a.city.toLowerCase() === city);
    const byQuery = q
      ? byCity.filter(
          (a) => a.name.toLowerCase().includes(q) || a.city.toLowerCase().includes(q)
        )
      : byCity;
    return byQuery;
  }, [slug, q, sub, city]);

  const uniqueCities = useMemo(() => {
    return Array.from(new Set(artists.filter((a) => a.categorySlug === slug).map((a) => a.city.toLowerCase())));
  }, [slug]);

  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p className="text-muted-foreground">Category not found.</p>
        <Link href="/" className="underline">Go back</Link>
      </div>
    );
  }

  return (
    <div>
      <section className="relative">
        <div
          className="h-48 sm:h-64 w-full bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,.55), rgba(0,0,0,.25)), url(${category.image})`,
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative">
          <div className="rounded-xl bg-card border border-border p-5 shadow">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold">{category.name}</h1>
                <p className="text-muted-foreground">{category.description}</p>
              </div>
              <Link
                href="#list"
                className={`inline-flex w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium text-white bg-gradient-to-r ${category.gradient} shadow`}
              >
                Browse Artists
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="grid gap-3 md:grid-cols-4 mb-6">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value.toLowerCase())}
            placeholder="Search by name or city..."
            className="h-10 rounded-md border border-border px-3 bg-background"
          />
          <select
            value={sub}
            onChange={(e) => setSub(e.target.value)}
            className="h-10 rounded-md border border-border px-3 bg-background"
          >
            <option value="all">All subcategories</option>
            {category.subcategories.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="h-10 rounded-md border border-border px-3 bg-background"
          >
            <option value="all">All cities</option>
            {uniqueCities.map((c) => (
              <option key={c} value={c}>{c[0].toUpperCase() + c.slice(1)}</option>
            ))}
          </select>
          <Link
            href={`/bookings`}
            className="h-10 inline-flex items-center justify-center rounded-md border border-border hover:bg-secondary px-3"
          >
            My Bookings
          </Link>
        </div>

        {/* List */}
        <div id="list" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a) => (
            <ArtistCard key={a.id} artist={a} />)
          )}
          {filtered.length === 0 && (
            <div className="text-muted-foreground">No artists found.</div>
          )}
        </div>
      </section>
    </div>
  );
}