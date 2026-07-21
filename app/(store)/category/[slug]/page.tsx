import { categories, products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const c=categories.find(x=>x.slug===slug);
 return <div className="container-page py-10"><h1 className="text-4xl font-black">{c?.name || "Category"}</h1><p className="mt-2 text-slate-500">Browse products in this GadgetHub category.</p>
 <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></div>
}
