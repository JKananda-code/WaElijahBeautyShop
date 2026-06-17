"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
export default function Header() {
  const { items, setOpen } = useCart();
  const count = items.reduce((n, i) => n + i.qty, 0);
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-[22px] text-plum">Wa-Elijah Beauty Shop & Salon</Link>
        <nav className="hidden md:flex gap-8 text-sm text-charcoal/80">
          <a href="#services">Services</a>
          <a href="#shop">Shop</a>
          <a href="#gallery">Gallery</a>
          <a href="#book">Book</a>
          <a href="#contact">Contact</a>
        </nav>
        <button onClick={() => setOpen(true)} className="relative p-2">
          <ShoppingBag size={20} />
          {count > 0 && <span className="absolute -top-1 -right-1 bg-plum text-white text-[11px] rounded-full px-1.5">{count}</span>}
        </button>
      </div>
    </header>
  );
}
