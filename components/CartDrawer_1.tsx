"use client";
import { useCart } from "@/lib/cart";
export default function CartDrawer() {
  const { items, open, setOpen, total, remove } = useCart();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <aside className="absolute right-0 top-0 h-full w-[380px] max-w-[92vw] bg-white shadow-xl p-6 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-display text-2xl">Your Bag</h3>
          <button onClick={() => setOpen(false)}>✕</button>
        </div>
        <div className="flex-1 overflow-auto space-y-3">
          {items.length === 0 && <p className="text-sm text-neutral-500">Your cart is empty.</p>}
          {items.map(i => (
            <div key={i.id} className="flex justify-between text-sm border-b pb-3">
              <div><div className="font-medium">{i.name}</div><div className="text-neutral-500">Qty {i.qty}</div></div>
              <div className="text-right">KSh {i.price * i.qty}<br/>
                <button onClick={() => remove(i.id)} className="text-xs text-plum underline">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t pt-4">
          <div className="flex justify-between font-semibold mb-3"><span>Total</span><span>KSh {total().toLocaleString()}</span></div>
          <button className="w-full bg-plum text-white rounded-full py-3">Checkout – M-Pesa</button>
          <p className="text-[11px] text-neutral-500 mt-2 text-center">M-Pesa / Card on delivery. Countrywide shipping.</p>
        </div>
      </aside>
    </div>
  );
}
