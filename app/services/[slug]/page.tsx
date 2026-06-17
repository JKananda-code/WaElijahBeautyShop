import { services, WHATSAPP_NUMBER } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug || x.id === slug);
  if (!s) return notFound();
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link href="/#services" className="text-sm text-plum underline">← All services</Link>
      <h1 className="font-display text-5xl text-plum mt-4">{s.name}</h1>
      <p className="text-neutral-600 mt-2">{s.description} · {s.duration}</p>
      <div className="text-xl mt-3">from KSh {s.priceFrom.toLocaleString()}</div>
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi WaElijah, I'd like to book " + s.name)}`} target="_blank" className="inline-block mt-6 bg-plum text-white px-5 py-3 rounded-full">Book on WhatsApp</a>
    </div>
  );
}
