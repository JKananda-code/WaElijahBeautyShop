import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import ServiceGrid from "@/components/ServiceGrid";
import ProductGrid from "@/components/ProductGrid";
import BookingForm from "@/components/BookingForm";
import Image from "next/image";
export default function Page() {
  return (
    <main>
      <Header />
      <CartDrawer />
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-rose uppercase tracking-widest text-xs mb-3">Nairobi, Kenya</p>
          <h1 className="font-display text-5xl md:text-6xl text-plum leading-tight">Elegant Hair,<br/>Radiant Beauty</h1>
          <p className="mt-4 text-neutral-700 max-w-md">Wa-Elijah Beauty Shop & Saloon – luxury braids, wigs & bridal styling, plus a curated cosmetics boutique. M-Pesa welcome.</p>
          <div className="mt-6 flex gap-3">
            <a href="#book" className="bg-plum text-white px-5 py-3 rounded-full">Book Appointment</a>
            <a href="#shop" className="border border-plum text-plum px-5 py-3 rounded-full">Shop Cosmetics</a>
          </div>
          <p className="text-xs text-neutral-500 mt-3">WhatsApp: +254 721 923 921 · Mon–Sat 9am–7pm</p>
        </div>
        <div className="rounded-4x1 overflow-hidden shadow-xl aspect-4/5 bg-neutral-200">
          <Image src="/images/WANJIKU-1.jpeg" className="w-full h-full object-cover" alt="Elegant hair s Imagetyling" width={600} height={700}    />
        </div>
      </section>
      <ServiceGrid />
      <ProductGrid />
      <section id="gallery" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="font-display text-4xl text-plum mb-6">The Wa-Elijah Look</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Image src="/images/WANJIKU-1.jpeg" alt="Image 1" width={600} height={700} />
          <Image src="/images/WANJIKU-2.jpeg" alt="Image 2" width={600} height={700} />
          <Image src="/images/WANJIKU-3.jpeg" alt="Image 3" width={600} height={700} />
          <Image src="/images/WANJIKU-4.jpeg" alt="Image 4" width={600} height={700} />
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
              <li>• House calls available</li>
            </ul>
          </div>
          <BookingForm />
        </div>
      </section>
      <footer id="contact" className="max-w-6xl mx-auto px-6 py-16 text-sm text-neutral-600">
        <div className="flex flex-wrap justify-between gap-8">
          <div><div className="font-display text-2xl text-plum mb-2">WaElijah Beauty Shop</div><p>Nairobi, Kenya<br/>Mon–Sat 9am–7pm</p></div>
          <div><div className="font-semibold mb-1">Book</div>WhatsApp +254 721 923 921<br/>info@waelijahbeautyshop.com</div>
          <div><div className="font-semibold mb-1">Pay</div>M-Pesa Till · Card · Cash<br/>Countrywide delivery</div>
        </div>
        <p className="mt-8 text-xs">© 2026 WaElijah Beauty Shop · WaElijahBeautyShop.com</p>
      </footer>
    </main>
  );
}
