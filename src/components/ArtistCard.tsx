"use client";

import Image from "next/image";
import Link from "next/link";
import type { Artist } from "@/lib/data";

export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <div className="group rounded-xl border border-border overflow-hidden bg-card">
      <div className="relative h-52 w-full">
        <Image
          src={artist.image}
          alt={artist.name}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover"
          unoptimized
        />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 text-white text-xs px-2 py-1">
          <span>★</span>
          <span>{artist.rating.toFixed(1)}</span>
          <span className="opacity-80">({artist.reviews})</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{artist.name}</h3>
          <div className="text-sm text-muted-foreground">{artist.city}</div>
        </div>
        <div className="mt-1 text-sm">₹{artist.price} <span className="text-muted-foreground">/ session</span></div>
        <div className="mt-3 flex gap-2">
          <Link
            href={`/book/${artist.id}`}
            className="inline-flex items-center justify-center px-3 py-2 text-sm rounded-md text-white bg-gradient-to-r from-rose-500 to-fuchsia-600 hover:opacity-90"
          >
            Book
          </Link>
          <Link
            href={`/artists/${artist.categorySlug}`}
            className="inline-flex items-center justify-center px-3 py-2 text-sm rounded-md border border-border hover:bg-secondary"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
}