import { services } from "@/lib/data";
import Link from "next/link";
export default function ServiceGrid() {
  return (
    <section id="services" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="font-display text-4xl text-plum mb-8">Salon Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map(s => (
          <div key={s.id} className="bg-white rounded-2xl p-6 shadow-sm border border-black/5">
            <div className="flex justify-between items-start">
              <h3 className="font-display text-xl"><Link href={`/services/${s.slug || s.id}`} className="hover:underline">{s.name}</Link></h3>
              <span className="text-rose text-sm">from KSh {s.priceFrom.toLocaleString()}</span>
            </div>
            <p className="text-sm text-neutral-600 mt-2">{s.description} · {s.duration}</p>
            <Link href={`/services/${s.slug || s.id}`} className="inline-block mt-4 text-sm underline text-plum">Book</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
