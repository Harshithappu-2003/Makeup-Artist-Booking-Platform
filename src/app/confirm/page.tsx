"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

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

export default function ConfirmationPage() {
  const sp = useSearchParams();
  const bookingId = sp.get("bookingId");
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("bookings");
    if (!raw) return;
    const list: Booking[] = JSON.parse(raw);
    const found = list.find((b) => b.id === bookingId);
    if (found) setBooking(found);
  }, [bookingId]);

  const title = useMemo(() => (booking ? "Booking Confirmed" : "Booking"), [booking]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-xl border border-border p-6 bg-card">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <span className="inline-flex h-9 items-center justify-center rounded-full px-3 text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-500">
            Success
          </span>
        </div>

        {booking ? (
          <div className="mt-6 space-y-3 text-sm">
            <p>
              You have successfully booked <span className="font-medium">{booking.artistName}</span> for <span className="font-medium">{booking.date}</span> at <span className="font-medium">{booking.time}</span>.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border p-3">
                <div className="text-muted-foreground">Category</div>
                <div className="font-medium">{booking.category}</div>
              </div>
              <div className="rounded-lg border border-border p-3">
                <div className="text-muted-foreground">Contact</div>
                <div className="font-medium">{booking.name} ({booking.contact})</div>
              </div>
            </div>
            <div className="pt-2 text-muted-foreground">
              Confirmation ID: <span className="font-mono">{booking.id}</span>
            </div>
          </div>
        ) : (
          <p className="mt-6 text-muted-foreground">We couldn't find your booking details, but your action was recorded. You can view all bookings below.</p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link href="/bookings" className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium border border-border hover:bg-secondary">
            View My Bookings
          </Link>
          <Link href="/" className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-fuchsia-600">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}