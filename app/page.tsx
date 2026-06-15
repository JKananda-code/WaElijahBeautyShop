import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import ServiceGrid from "@/components/ServiceGrid";
import ProductGrid from "@/components/ProductGrid";
export default function Page() {
  return (
    <main>
      <Header />
      <CartDrawer />
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-rose uppercase tracking-widest text-xs mb-3">Nairobi, Kenya</p>
          <h1 className="font-display text-5xl md:text-6xl text-plum leading-tight">Elegant Hair,<br/>Radiant Beauty</h1>
          <p className="mt-4 text-neutral-700 max-w-md">WaElijah Beauty Shop – luxury braids, wigs & bridal styling, plus a curated cosmetics boutique. M-Pesa welcome.</p>
          <div className="mt-6 flex gap-3">
            <a href="#book" className="bg-plum text-white px-5 py-3 rounded-full">Book Appointment</a>
            <a href="#shop" className="border border-plum text-plum px-5 py-3 rounded-full">Shop Cosmetics</a>
          </div>
          <p className="text-xs text-neutral-500 mt-3">WhatsApp: +254 7XX XXX XXX · Mon–Sat 9am–7pm</p>
        </div>
        <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/5] bg-neutral-200">
          <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900" className="w-full h-full object-cover" alt="Elegant hair styling" />
        </div>
      </section>
      <ServiceGrid />
      <ProductGrid />
      <section id="gallery" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="font-display text-4xl text-plum mb-6">The WaElijah Look</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <img src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600" className="rounded-2xl aspect-[3/4] object-cover" alt="" />
          <img src="https://images.unsplash.com/photo-1531123414780-f74242c2b052?w=600" className="rounded-2xl aspect-[3/4] object-cover" alt="" />
          <img src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600" className="rounded-2xl aspect-[3/4] object-cover" alt="" />
          <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600" className="rounded-2xl aspect-[3/4] object-cover" alt="" />
        </div>
      </section>
      <section id="book" className="bg-white border-y border-black/5">
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-4xl text-plum">Book Your Seat</h2>
            <p className="text-neutral-600 mt-2">Pick a service and date. We will confirm on WhatsApp within 2 hours.</p>
            <ul className="mt-6 text-sm text-neutral-700 space-y-1">
              <li>• M-Pesa Till: 5XXXXX</li>
              <li>• 50% deposit to secure bridal</li>
              <li>• Westlands / CBD house calls available</li>
            </ul>
          </div>
          <form className="bg-cream rounded-2xl p-6 border border-black/5 space-y-3">
            <input required placeholder="Full name" className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white" />
            <input required placeholder="WhatsApp / Phone" className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white" />
            <select className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white">
              <option>Knotless Braids – KSh 3,500+</option>
              <option>Wig Installation – KSh 2,500+</option>
              <option>Silk Press – KSh 2,800+</option>
              <option>Bridal Styling – KSh 12,000+</option>
              <option>Natural Hair Care – KSh 2,500+</option>
              <option>Sew-in Weave – KSh 4,000+</option>
            </select>
            <input type="date" className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white" />
            <button className="w-full bg-plum text-white rounded-full py-3">Send via WhatsApp</button>
          </form>
        </div>
      </section>
      <footer id="contact" className="max-w-6xl mx-auto px-6 py-16 text-sm text-neutral-600">
        <div className="flex flex-wrap justify-between gap-8">
          <div><div className="font-display text-2xl text-plum mb-2">WaElijah Beauty Shop</div><p>Nairobi, Kenya<br/>Mon–Sat 9am–7pm</p></div>
          <div><div className="font-semibold mb-1">Book</div>WhatsApp +254 7XX XXX XXX<br/>info@waelijahbeautyshop.com</div>
          <div><div className="font-semibold mb-1">Pay</div>M-Pesa Till · Card · Cash<br/>Countrywide delivery</div>
        </div>
        <p className="mt-8 text-xs">© 2026 WaElijah Beauty Shop · WaElijahBeautyShop.com</p>
      </footer>
    </main>
  );
}
