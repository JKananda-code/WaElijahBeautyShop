import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "WaElijah Beauty Shop | Elegant Hair & Cosmetics - Nairobi, Kenya",
  description: "Elegant hair styling salon in Kenya. Braids, wigs, bridal hair, natural care. Plus premium cosmetics shop. M-Pesa accepted.",
  metadataBase: new URL("https://waelijahbeautyshop.com"),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
