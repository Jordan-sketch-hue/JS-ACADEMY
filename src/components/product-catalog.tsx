"use client";
import { useMemo, useState } from "react";
import { MessageCircle, SlidersHorizontal } from "lucide-react";
import { categories, products } from "@/lib/products";

export function ProductCatalog() {
 const [filter,setFilter] = useState("all");
 const [search,setSearch] = useState("");
 const shown = useMemo(()=>products.filter(p=>(filter==="all"||p.category===filter) && `${p.name} ${p.target} ${p.description}`.toLowerCase().includes(search.toLowerCase())),[filter,search]);
 return <div>
  <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
   <div className="flex flex-wrap gap-2">{categories.map(c=><button key={c.value} onClick={()=>setFilter(c.value)} className={`rounded-full border px-4 py-2 text-xs font-bold transition ${filter===c.value?"border-[#123d2b] bg-[#123d2b] text-white":"border-[#dce5da] bg-white text-[#516156] hover:border-[#78917d]"}`}>{c.label}</button>)}</div>
   <input className="field max-w-xs" placeholder="Search products or pests..." value={search} onChange={e=>setSearch(e.target.value)}/>
  </div>
  <p className="mb-4 text-xs text-[#758278]">{shown.length} product options · Pricing confirmed by WhatsApp quote</p>
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p)=>{
   const msg=encodeURIComponent(`Hi EcoPest Jamaica, I'm interested in ${p.name}. Please share availability, price and product details.`);
   return <article key={p.id} className="card flex flex-col overflow-hidden">
    <div className="relative flex h-44 items-end overflow-hidden bg-[linear-gradient(135deg,#e4eee0,#c5d9c1)] p-5"><div className="absolute -right-5 -top-10 h-44 w-44 rounded-full border-[24px] border-white/30"/><div className="absolute right-12 top-10 h-20 w-20 rounded-full bg-[#f2bd59]/50 blur-xl"/><div className="relative rounded-xl bg-white/75 p-3 text-[#24613f]"><SlidersHorizontal size={27}/></div><span className="relative ml-3 rounded-full bg-white/80 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#2a6344]">{p.category.replace("-"," ")}</span></div>
    <div className="flex flex-1 flex-col p-6"><p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-[#9b762f]">Targets: {p.target}</p><h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#173d2b]">{p.name}</h3><p className="mt-3 flex-1 text-sm leading-6 text-[#647268]">{p.description}</p><p className="mt-4 text-xs text-[#748177]">{p.format}</p>{p.note&&<p className="mt-2 rounded-lg bg-[#fff7e8] p-3 text-xs leading-5 text-[#87642b]">{p.note}</p>}<div className="mt-5 flex items-center justify-between border-t border-[#edf0eb] pt-4"><b className="text-sm text-[#173d2b]">{p.price}</b><a className="btn btn-primary !px-3 !py-2.5 !text-xs" href={`https://wa.me/18763904797?text=${msg}`} target="_blank" rel="noreferrer"><MessageCircle size={14}/> Order</a></div></div>
   </article>;
  })}</div>
  {shown.length===0&&<div className="rounded-2xl border border-dashed border-[#cbd8c9] p-12 text-center text-sm text-[#657369]">No matching product. Try another search or contact us for a custom inquiry.</div>}
 </div>;
}
