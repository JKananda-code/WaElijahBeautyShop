# WaElijah Beauty Shop – v0.2

Next.js 15 + TypeScript + Tailwind CSS v4
https://wa-elijah-beauty-shop.vercel.app

WhatsApp: +254 721 923 921
M-Pesa Till: 5XXXXX (placeholder – Daraja stub ready)

## What's new in v0.2
1. WhatsApp number 254721923921 wired everywhere – BookingForm builds a proper wa.me link with name/service/date
2. /api/checkout – M-Pesa Daraja STK Push stub, ready for keys
3. /api/book – WhatsApp Cloud API booking logger, ready for token
4. /shop/[slug] – product detail pages
5. /services/[slug] – service detail pages
6. sanity/schema/ – Product & Service schemas to move off lib/data.ts

## Run
npm install
npm run dev

## Env
copy .env.example to .env.local and fill when your Till / WhatsApp Business API is approved.

## Next
- Connect Sanity: npm i next-sanity sanity, replace lib/data.ts with sanityFetch()
- NextAuth for customer accounts
- Real M-Pesa STK Push once Till arrives
