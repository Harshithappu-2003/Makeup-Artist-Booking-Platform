"use client";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-semibold">About GlamBook</h1>
      <p className="mt-3 text-muted-foreground">
        GlamBook is a demo makeup artist booking experience built with Next.js 15
        and TypeScript. It showcases a modern, mobile‑first UI, category-driven
        discovery, and a simple booking flow using local browser storage.
      </p>
      <div className="mt-8 grid gap-4">
        <div className="rounded-xl border border-border p-4 bg-card">
          <h2 className="font-medium">Design Principles</h2>
          <ul className="list-disc pl-5 mt-2 text-sm text-muted-foreground space-y-1">
            <li>Clean, airy layout with strong visual hierarchy</li>
            <li>Makeup-industry cues: soft gradients, editorial imagery</li>
            <li>Mobile‑first responsive components</li>
          </ul>
        </div>
        <div className="rounded-xl border border-border p-4 bg-card">
          <h2 className="font-medium">Tech Stack</h2>
          <ul className="list-disc pl-5 mt-2 text-sm text-muted-foreground space-y-1">
            <li>Next.js App Router + TypeScript</li>
            <li>Tailwind CSS v4</li>
            <li>Client-side storage for demo bookings</li>
          </ul>
        </div>
      </div>
    </div>
  );
}