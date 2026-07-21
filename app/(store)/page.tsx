import Link from "next/link";
import { categories, products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight, CreditCard, RotateCcw, ShieldCheck, Truck } from "lucide-react";

export default function Home() {
 return <>
  <section className="container-page py-8">
   <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-brand-700 px-7 py-14 text-white md:px-14 md:py-20">
    <div className="max-w-2xl"><span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">NEW TECH. BETTER PRICES.</span>
    <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">Upgrade Your <span className="text-cyan-300">Everyday Tech.</span></h1>
    <p className="mt-5 max-w-xl text-lg text-slate-300">Discover smart gadgets, electronics and innovative products selected for everyday life.</p>
    <div className="mt-8 flex flex-wrap gap-3"><Link href="/shop" className="btn-primary">Shop Now <ArrowRight className="ml-2 h-4 w-4"/></Link><a href="#deals" className="btn-secondary">Explore Deals</a></div></div>
   </div>
  </section>
  <section className="container-page py-8"><div className="flex items-end justify-between"><div><p className="font-semibold text-brand-600">EXPLORE</p><h2 className="text-3xl font-black">Shop by Category</h2></div><Link href="/shop" className="font-semibold text-brand-600">View all →</Link></div>
   <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{categories.map(c=><Link href={`/category/${c.slug}`} key={c.slug} className="card p-5 transition hover:border-brand-500"><div className="text-3xl">{c.icon}</div><div className="mt-4 font-bold">{c.name}</div></Link>)}</div>
  </section>
  <section id="deals" className="container-page py-10"><p className="font-semibold text-brand-600">POPULAR NOW</p><h2 className="text-3xl font-black">Trending Products</h2>
   <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>
  </section>
  <section className="container-page py-10"><div className="grid gap-4 md:grid-cols-4">
   {[[ShieldCheck,"Secure Payments","Protected online checkout"],[Truck,"Fast Delivery","Reliable order delivery"],[RotateCcw,"Easy Returns","Simple return workflow"],[CreditCard,"Multiple Payments","UPI, cards & net banking"]].map(([Icon,t,d]:any)=><div className="card p-6" key={t}><Icon className="h-8 w-8 text-brand-500"/><h3 className="mt-4 font-bold">{t}</h3><p className="mt-1 text-sm text-slate-500">{d}</p></div>)}
  </div></section>
 </>;
}
