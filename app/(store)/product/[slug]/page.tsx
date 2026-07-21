import { products } from "@/lib/data";
import Image from "next/image";
import { notFound } from "next/navigation";
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=products.find(x=>x.slug===slug); if(!p) notFound();
 return <div className="container-page py-10"><div className="grid gap-10 lg:grid-cols-2">
  <div className="card relative aspect-square overflow-hidden"><Image src={p.image} alt={p.name} fill className="object-cover"/></div>
  <div><div className="font-semibold text-brand-600">{p.category}</div><h1 className="mt-2 text-4xl font-black">{p.name}</h1><div className="mt-4">⭐ {p.rating} / 5</div>
  <div className="mt-6 flex items-end gap-3"><span className="text-4xl font-black">₹{p.price}</span><span className="text-xl text-slate-400 line-through">₹{p.mrp}</span></div>
  <p className="mt-5 text-emerald-700">{p.stock>0 ? `In stock — ${p.stock} available` : "Out of stock"}</p>
  <p className="mt-6 leading-7 text-slate-600">A quality GadgetHub product selected for performance, value and everyday convenience. Full specifications and dynamic database content will be connected in the next implementation stage.</p>
  <div className="mt-8 flex gap-3"><button className="btn-primary flex-1">Add to Cart</button><button className="btn-secondary flex-1">Buy Now</button></div>
  </div></div></div>
}
