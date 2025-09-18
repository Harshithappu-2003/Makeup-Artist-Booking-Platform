"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/10 ${
        pathname === href ? "text-foreground" : "text-muted-foreground"
      }`}
      onClick={() => setOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 text-white">MA</span>
            <span>GlamBook</span>
          </Link>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <NavLink href="/" label="Home" />
          <NavLink href="/bookings" label="My Bookings" />
          <NavLink href="/artists/bridal-makeup" label="Categories" />
          <a
            href="#hero"
            className="px-3 py-2 rounded-md text-sm font-medium text-white bg-gradient-to-r from-rose-500 to-fuchsia-600 shadow hover:opacity-90"
          >
            Book Now
          </a>
        </div>
        <button
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-border"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M4.5 6.75A.75.75 0 015.25 6h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zm0 5.25a.75.75 0 01.75-.75h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zm0 5.25a.75.75 0 01.75-.75h13.5a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75z" clipRule="evenodd" />
          </svg>
        </button>
      </nav>
      {open && (
        <div className="md:hidden border-t border-border bg-background/80 backdrop-blur">
          <div className="px-4 py-3 flex flex-col">
            <NavLink href="/" label="Home" />
            <NavLink href="/artists/bridal-makeup" label="Categories" />
            <NavLink href="/bookings" label="My Bookings" />
          </div>
        </div>
      )}
    </header>
  );
}