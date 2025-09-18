"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getArtistById, getCategoryBySlug } from "@/lib/data";

export type Booking = {
  id: string;
  name: string;
  contact: string;
  category: string;
  artistId: string;
  artistName: string;
  date: string;
  time: string;
};

export default function BookPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const sp = useSearchParams();

  const artist = useMemo(() => getArtistById(params.id), [params.id]);
  const category = useMemo(
    () => (artist ? getCategoryBySlug(artist.categorySlug) : undefined),
    [artist]
  );

  const [name, setName] = useState(sp.get("name") || "");
  const [contact, setContact] = useState(sp.get("contact") || "");
  const [date, setDate] = useState(sp.get("date") || "");
  const [time, setTime] = useState(sp.get("time") || "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    // If artist not found, redirect to home after a slight delay
    if (!artist) {
      const t = setTimeout(() => router.replace("/"), 1500);
      return () => clearTimeout(t);
    }
  }, [artist, router]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artist || !category) return;
    if (!name || !contact || !date || !time) return;
    setSaving(true);

    const booking: Booking = {
      id: `${Date.now()}`,
      name,
      contact,
      category: `${category.name}`,
      artistId: artist.id,
      artistName: artist.name,
      date,
      time,
    };

    try {
      const existing = JSON.parse(localStorage.getItem("bookings") || "[]");
      const list = Array.isArray(existing) ? existing : [];
      list.push(booking);
      localStorage.setItem("bookings", JSON.stringify(list));
      router.push(`/confirm?bookingId=${booking.id}`);
    } finally {
      setSaving(false);
    }
  };

  if (!artist || !category) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="rounded-xl border border-border p-6">
          <p className="text-muted-foreground">Artist not found. Redirecting…</p>
          <Link href="/" className="underline">Go home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Book {artist.name}</h1>
        <p className="text-muted-foreground">Category: {category.name}</p>
      </div>

      <form onSubmit={onSubmit} className="rounded-xl border border-border p-6 bg-card space-y-4">
        <div className="grid gap-2">
          <label className="text-sm font-medium">Your Name</label>
          <input
            className="h-10 rounded-md border border-border px-3 bg-background"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium">Email or Phone</label>
          <input
            className="h-10 rounded-md border border-border px-3 bg-background"
            placeholder="you@example.com / +91-XXXXXXXXXX"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <label className="text-sm font-medium">Date</label>
            <input
              type="date"
              className="h-10 rounded-md border border-border px-3 bg-background"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Time</label>
            <input
              type="time"
              className="h-10 rounded-md border border-border px-3 bg-background"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium">Selected Artist</label>
          <input
            className="h-10 rounded-md border border-border px-3 bg-muted"
            value={`${artist.name} — ${category.name}`}
            readOnly
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-fuchsia-600 shadow hover:opacity-90 disabled:opacity-60"
            disabled={saving}
          >
            {saving ? "Booking…" : "Confirm Booking"}
          </button>
          <Link href={`/artists/${artist.categorySlug}`} className="text-sm underline">
            Back to artists
          </Link>
        </div>
      </form>

      <div className="mt-6 text-sm text-muted-foreground">
        Safe & private: your info is only stored in your browser for this demo.
      </div>
    </div>
  );
}