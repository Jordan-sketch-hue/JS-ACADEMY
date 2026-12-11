import Link from "next/link";
import { ArrowUpRight, Leaf, ShieldCheck, Sprout } from "lucide-react";

export function PageIntro({eyebrow,title,description}:{eyebrow:string;title:string;description:string}) {
 return <section className="bg-[#eef4eb] py-16 md:py-20"><div className="container"><p className="eyebrow">{eyebrow}</p><h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.04] tracking-[-.045em] text-[#123d2b] md:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-base leading-7 text-[#596a5f]">{description}</p></div></section>;
}
export function CTA({title="Not sure which trap you need?",text="Tell us what pest you are seeing, what crop or space you want to protect, and where you are located. We'll help narrow down the right product to discuss.",button="Get product guidance"}){
 const msg = encodeURIComponent("Hi EcoPest Jamaica. I need help choosing a pest control product. Please advise.");
 return <section className="container"><div className="rounded-[28px] bg-[#123d2b] px-7 py-10 text-white md:px-12 md:py-12"><div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-center"><div><p className="eyebrow !text-[#f2bd59]">Talk to a product specialist</p><h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">{text}</p></div><a className="btn whitespace-nowrap bg-[#f2bd59] text-[#183a29]" href={`https://wa.me/18763904797?text=${msg}`} target="_blank" rel="noreferrer">{button} <ArrowUpRight size={16}/></a></div></div></section>;
}
export function TrustStrip(){return <div className="grid gap-4 border-y border-[#e7ece4] py-6 sm:grid-cols-3"><div className="flex items-center gap-3"><Leaf className="text-[#2b714b]"/><span className="text-sm font-semibold">Chemical-free options available</span></div><div className="flex items-center gap-3"><ShieldCheck className="text-[#2b714b]"/><span className="text-sm font-semibold">Product guidance before you buy</span></div><div className="flex items-center gap-3"><Sprout className="text-[#2b714b]"/><span className="text-sm font-semibold">Serving Jamaica&apos;s growers and homes</span></div></div>}
