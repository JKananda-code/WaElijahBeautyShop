"use client";
import { products } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useState } from "react";
import Link from "next/link";
const cats = ["all","haircare","makeup","bundles","tools"] as const;
export default function ProductGrid() {
  const [cat, setCat] = useState<typeof cats[number]>("all");
  const add = useCart(s => s.add);
  const list = cat === "all" ? products : products.filter(p => p.category === cat);
  return (
    <section id="shop" className="bg-white border-y border-black/5">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-wrap justify-between items-end mb-6 gap-4">
          <h2 className="font-display text-4xl text-plum">Beauty Shop</h2>
          <div className="flex gap-2 text-sm flex-wrap">
            {cats.map(c => (
              <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-full border ${cat===c ? 'bg-plum text-white border-plum':'border-black/15'}`}>{c}</button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map(p => (
            <div key={p.id} className="rounded-2xl overflow-hidden border border-black/5 bg-cream">
              <Link href={`/shop/${p.slug || p.id}`}><img src={p.image} alt={p.name} className="h-56 w-full object-cover" /></Link>
              <div className="p-4">
                <Link href={`/shop/${p.slug || p.id}`} className="font-medium hover:underline">{p.name}</Link>
                <div className="text-sm text-neutral-600">{p.description}</div>
                <div className="flex justify-between items-center mt-3">
                  <span className="font-semibold">KSh {p.price.toLocaleString()}</span>
                  <button onClick={() => add(p)} className="px-3 py-1.5 rounded-full bg-charcoal text-white text-sm">Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
