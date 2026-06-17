import { NextResponse } from "next/server";
// M-Pesa Daraja STK Push – placeholder
// When your Till arrives, set MPESA_CONSUMER_KEY, MPESA_CONSUMER_SECRET, MPESA_SHORTCODE, MPESA_PASSKEY in .env.local
export async function POST(req: Request) {
  const { phone, amount, items } = await req.json();
  // TODO: Daraja auth -> stkpush
  // const token = await getDarajaToken()
  // await fetch("https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest", {...})
  console.log("[checkout stub]", { phone, amount, items });
  return NextResponse.json({
    ok: true,
    mode: "stub",
    message: "M-Pesa STK Push placeholder – Till pending",
    checkoutRequestID: "ws_CO_stub_" + Date.now(),
    next: "When MPESA_TILL is live, this route will trigger STK Push to the customer phone."
  });
}
