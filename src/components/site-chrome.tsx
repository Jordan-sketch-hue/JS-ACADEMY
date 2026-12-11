import Link from "next/link";
import { MessageCircle, Leaf } from "lucide-react";
const wa = "https://wa.me/18763904797?text=" + encodeURIComponent("Hi EcoPest Jamaica, I'd like help choosing an ecological pest control product.");
export function SiteHeader() {
  return <header className="sticky top-0 z-40 border-b border-[#e8eee6] bg-[#fbfcf8]/95 backdrop-blur">
    <div className="container flex h-[76px] items-center justify-between gap-4">
      <Link href="/" className="flex items-center gap-2.5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#123d2b] text-[#f2bd59]"><Leaf size={22}/></span><span><strong className="block text-[17px] tracking-tight text-[#123d2b]">EcoPest <span className="text-[#d99a32]">Jamaica</span></strong><small className="block text-[9px] font-bold tracking-[.19em] text-[#718076]">ECOLOGICAL PEST SOLUTIONS</small></span></Link>
      <nav className="hidden items-center gap-7 text-[13px] font-semibold text-[#405147] md:flex">
        <Link href="/products">Products</Link><Link href="/how-it-works">How it works</Link><Link href="/why-eco">Why ecological?</Link><Link href="/who-its-for">Who it&apos;s for</Link><Link href="/contact">Contact</Link>
      </nav>
      <a className="btn btn-primary !px-4 !py-3" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={16}/> <span className="hidden sm:inline">WhatsApp us</span><span className="sm:hidden">Order</span></a>
    </div>
  </header>;
}
export function SiteFooter() {
  return <footer className="mt-24 bg-[#102f23] py-14 text-white"><div className="container grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
    <div><div className="text-xl font-extrabold">EcoPest Jamaica</div><p className="mt-3 max-w-sm text-sm leading-6 text-white/65">Practical, ecological pest monitoring and control options for Jamaican farms, homes and businesses.</p><p className="mt-5 text-xs text-white/45">Working name — final business name and brand assets to be confirmed.</p></div>
    <div><b className="text-sm">Explore</b><div className="mt-4 grid gap-3 text-sm text-white/65"><Link href="/products">Product catalogue</Link><Link href="/how-it-works">How it works</Link><Link href="/why-eco">Why ecological?</Link><Link href="/faq">FAQs</Link></div></div>
    <div><b className="text-sm">Get in touch</b><p className="mt-4 text-sm text-white/65">Jamaica</p><a className="mt-2 block text-sm text-white/85" href="tel:+18763904797">+1 (876) 390-4797</a><a className="mt-4 inline-block text-sm font-bold text-[#f2bd59]" href="https://wa.me/18763904797">Start a WhatsApp order ↗</a></div>
  </div><div className="container mt-12 border-t border-white/15 pt-5 text-xs text-white/45">© {new Date().getFullYear()} EcoPest Jamaica. Product availability, approved uses and specifications are confirmed per order.</div></footer>;
}
export function WhatsAppFloat() {
  return <a aria-label="Chat with EcoPest Jamaica on WhatsApp" href={wa} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#1d8d55] text-white shadow-xl shadow-green-900/20 transition hover:scale-105"><MessageCircle size={25}/></a>;
}
