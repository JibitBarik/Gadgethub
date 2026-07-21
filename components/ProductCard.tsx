import Link from "next/link";
import Image from "next/image";
import { Heart, Star } from "lucide-react";

export function ProductCard({ product }: { product:any }) {
 const discount = Math.round((1-product.price/product.mrp)*100);
 return <div className="card overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
  <div className="relative aspect-square bg-slate-100">
   <Image src={product.image} alt={product.name} fill className="object-cover"/>
   <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-2 py-1 text-xs font-bold text-white">{discount}% OFF</span>
   <button className="absolute right-3 top-3 rounded-full bg-white p-2 shadow"><Heart className="h-4 w-4"/></button>
  </div>
  <div className="p-4">
   <div className="text-xs font-medium text-brand-600">{product.category}</div>
   <Link href={`/product/${product.slug}`} className="mt-1 block min-h-12 font-bold hover:text-brand-600">{product.name}</Link>
   <div className="mt-2 flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-current text-amber-500"/>{product.rating}</div>
   <div className="mt-3 flex items-end gap-2"><span className="text-xl font-black">₹{product.price}</span><span className="text-sm text-slate-400 line-through">₹{product.mrp}</span></div>
   <button className="mt-4 w-full rounded-xl bg-slate-900 py-2.5 font-semibold text-white hover:bg-brand-600">Add to Cart</button>
  </div>
 </div>
}
