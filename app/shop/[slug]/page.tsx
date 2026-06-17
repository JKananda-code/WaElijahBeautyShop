import { products, WHATSAPP_NUMBER } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find(x => x.slug === slug || x.id === slug);
  if (!p) return notFound();
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <Link href="/#shop" className="text-sm text-plum underline">← Back to shop</Link>
      <div className="grid md:grid-cols-2 gap-10 mt-6">
        <img src={p.image} alt={p.name} className="rounded-2xl w-full object-cover" />
        <div>
          <h1 className="font-display text-4xl text-plum">{p.name}</h1>
          <p className="text-neutral-600 mt-2">{p.description}</p>
          <div className="text-2xl font-semibold mt-4">KSh {p.price.toLocaleString()}</div>
          <div className="mt-4 flex gap-3">
            <button className="bg-plum text-white px-5 py-3 rounded-full">Add to cart</button>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, is " + p.name + " in stock?")}`} target="_blank" className="border border-plum text-plum px-5 py-3 rounded-full">Ask on WhatsApp</a>
          </div>
          <p className="text-xs text-neutral-500 mt-3">M-Pesa / Card · Countrywide delivery</p>
        </div>
      </div>
    </div>
  );
}
