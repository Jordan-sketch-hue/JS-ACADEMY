'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { href: '/fleet', label: 'Fleet' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <Link href="/" className="font-bold text-xl tracking-tight text-[#0A0A0A]">
          C&amp;Z<span className="text-[#C9A84C]"> Car Rentals</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-gray-600 hover:text-[#0A0A0A] transition-colors">
              {l.label}
            </Link>
          ))}
          <a href="tel:+18764309094" className="flex items-center gap-1 text-sm text-gray-500">
            <Phone size={14} /> 1-876-430-9094
          </a>
          <Link href="/book" className="bg-[#C9A84C] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#b8963e] transition-colors">
            Book Now
          </Link>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pb-4 flex flex-col gap-3">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="text-sm font-medium py-1" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/book" className="bg-[#C9A84C] text-white text-sm font-semibold px-4 py-2 rounded-lg text-center" onClick={() => setOpen(false)}>
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
