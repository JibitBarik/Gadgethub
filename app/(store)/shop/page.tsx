import { products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
export default function ShopPage(){
 return <div className="container-page py-10"><div><p className="font-semibold text-brand-600">GADGETHUB STORE</p><h1 className="text-4xl font-black">Shop All Products</h1><p className="mt-2 text-slate-500">Discover smart gadgets and useful everyday products.</p></div>
 <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div></div>
}
