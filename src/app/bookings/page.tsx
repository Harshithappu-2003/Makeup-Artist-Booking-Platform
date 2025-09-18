"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("bookings");
    if (raw) setBookings(JSON.parse(raw));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">My Bookings</h1>
        <Link href="/" className="text-sm underline">Continue browsing</Link>
      </div>
      {bookings.length === 0 ? (
        <div className="rounded-xl border border-border p-6">
          <p className="text-muted-foreground">No bookings yet.</p>
          <Link href="/" className="mt-3 inline-block underline">Find artists</Link>
        </div>
      ) : (
        <ul className="grid gap-4">
          {bookings.map((b) => (
            <li key={b.id} className="rounded-xl border border-border p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-card">
              <div>
                <div className="font-medium">{b.artistName}</div>
                <div className="text-sm text-muted-foreground">{b.category}</div>
              </div>
              <div className="text-sm">{b.date} at {b.time}</div>
              <div className="text-sm">For: {b.name} ({b.contact})</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}