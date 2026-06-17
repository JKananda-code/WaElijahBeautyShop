import { NextResponse } from "next/server";
// WhatsApp Cloud API – booking confirmation
// Set WHATSAPP_TOKEN and WHATSAPP_PHONE_ID in .env.local when ready
export async function POST(req: Request) {
  const booking = await req.json();
  console.log("[booking]", booking);
  // TODO: send confirmation via WhatsApp Cloud API
  // await fetch(`https://graph.facebook.com/v21.0/${process.env.WHATSAPP_PHONE_ID}/messages`, {...})
  return NextResponse.json({ ok: true, saved: true, whatsapp: "queued_stub" });
}
