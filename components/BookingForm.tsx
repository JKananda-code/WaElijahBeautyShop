"use client";
import { useState } from "react";
import { services, WHATSAPP_NUMBER } from "@/lib/data";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(services[0].name);
  const [date, setDate] = useState("");

  const buildMessage = () => {
    return `Hi WaElijah Beauty! I'd like to book:
Name: ${name}
Service: ${service}
Date: ${date}
My WhatsApp: ${phone}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // 1. Log booking to our API (for WhatsApp Cloud API later)
    try {
      await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, service, date }),
      });
    } catch {}
    // 2. Open WhatsApp with prefilled message
    const msg = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-cream rounded-2xl p-6 border border-black/5 space-y-3">
      <input required placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white" />
      <input required placeholder="WhatsApp / Phone" value={phone} onChange={e=>setPhone(e.target.value)} className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white" />
      <select value={service} onChange={e=>setService(e.target.value)} className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white">
        {services.map(s => <option key={s.id}>{s.name} – KSh {s.priceFrom.toLocaleString()}+</option>)}
      </select>
      <input type="date" required value={date} onChange={e=>setDate(e.target.value)} className="w-full rounded-xl border border-black/10 px-3 py-2 bg-white" />
      <button className="w-full bg-plum text-white rounded-full py-3">Send via WhatsApp</button>
      <p className="text-[11px] text-neutral-500 text-center">Opens WhatsApp to +254 721 923 921</p>
    </form>
  );
}
