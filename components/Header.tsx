import Link from "next/link";
import { Heart, Search, ShoppingCart, User } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="container-page flex h-20 items-center gap-5">
        <Link href="/" className="text-2xl font-black tracking-tight text-brand-600">Gadget<span className="text-slate-900">Hub</span></Link>
        <div className="hidden flex-1 items-center rounded-xl border bg-slate-50 px-4 md:flex">
          <Search className="h-5 w-5 text-slate-400"/>
          <input className="w-full bg-transparent px-3 py-3 outline-none" placeholder="Search gadgets, accessories, CCTV, lights..."/>
        </div>
        <nav className="ml-auto flex items-center gap-4">
          <Link href="/shop" className="hidden font-medium sm:block">Shop</Link>
          <button aria-label="Wishlist"><Heart className="h-5 w-5"/></button>
          <button aria-label="Account"><User className="h-5 w-5"/></button>
          <button aria-label="Cart" className="relative"><ShoppingCart className="h-5 w-5"/><span className="absolute -right-2 -top-2 rounded-full bg-brand-500 px-1.5 text-[10px] text-white">0</span></button>
        </nav>
      </div>
    </header>
  );
}
