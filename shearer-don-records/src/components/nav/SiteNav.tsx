"use client";

import Link from "next/link";
import { useState } from "react";
import { X, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/music", label: "Music" },
  { href: "/artists", label: "Artists" },
  { href: "/productions", label: "Productions" },
  { href: "/videos", label: "Videos" },
  { href: "/label", label: "The Label" },
  { href: "/contact", label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: "linear-gradient(to bottom, rgba(9,9,9,0.95) 0%, rgba(9,9,9,0) 100%)" }}>
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="display text-2xl text-warm-ivory tracking-widest group-hover:text-record-gold transition-colors">
            SHEARER DON
          </span>
          <span className="text-[9px] tracking-[0.4em] text-muted uppercase font-body">
            R E C O R D S
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs tracking-[0.2em] text-muted hover:text-warm-ivory uppercase transition-colors font-body font-semibold"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/work-with-us"
            className="text-xs tracking-[0.15em] uppercase font-semibold font-body px-4 py-2 border border-record-gold text-record-gold hover:bg-record-gold hover:text-vinyl-black transition-all"
          >
            Work With Us
          </Link>
        </div>

        {/* Mobile hamburger — vinyl-inspired tricolour lines */}
        <button
          className="md:hidden p-2 flex flex-col gap-[6px]"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <span className="block w-6 h-[3px] bg-roots-red" />
          <span className="block w-6 h-[3px] bg-record-gold" />
          <span className="block w-6 h-[3px] bg-deep-green" />
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[100] flex flex-col bg-vinyl-black px-6 py-6">
          <div className="flex justify-between items-start mb-12">
            <Link href="/" onClick={() => setOpen(false)} className="flex flex-col leading-none">
              <span className="display text-2xl text-warm-ivory tracking-widest">SHEARER DON</span>
              <span className="text-[9px] tracking-[0.4em] text-muted uppercase font-body">R E C O R D S</span>
            </Link>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-muted hover:text-warm-ivory">
              <X size={24} />
            </button>
          </div>

          <div className="flex flex-col gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="display text-5xl text-warm-ivory hover:text-record-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-auto">
            <Link
              href="/work-with-us"
              onClick={() => setOpen(false)}
              className="inline-block text-sm tracking-[0.2em] uppercase font-semibold font-body px-6 py-3 border border-record-gold text-record-gold hover:bg-record-gold hover:text-vinyl-black transition-all"
            >
              Work With Us
            </Link>
          </div>

          <div className="tricolour-rule mt-8" aria-hidden>
            <span /><span /><span />
          </div>
        </div>
      )}
    </>
  );
}
