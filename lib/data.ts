import { Product, Service } from "./types";
export const services: Service[] = [
  { id: "braids", slug: "knotless-braids", name: "Knotless Braids", priceFrom: 3500, duration: "3-4 hrs", description: "Neat, lightweight, long-lasting" },
  { id: "wig", slug: "wig-installation", name: "Wig Installation", priceFrom: 2500, duration: "1.5 hrs", description: "Glueless / frontal lay, flawless melt" },
  { id: "silk", slug: "silk-press", name: "Silk Press", priceFrom: 2800, duration: "2 hrs", description: "Silky straight, healthy shine" },
  { id: "bridal", slug: "bridal-styling", name: "Bridal Styling", priceFrom: 12000, duration: "Trial incl.", description: "Elegant bridal & bridal party" },
  { id: "natural", slug: "natural-hair-care", name: "Natural Hair Care", priceFrom: 2500, duration: "1.5 hrs", description: "Wash day, deep treatment, style" },
  { id: "weave", slug: "sew-in-weave", name: "Sew-in Weave", priceFrom: 4000, duration: "3 hrs", description: "Full / closure sew-in" },
];
export const products: Product[] = [
  { id: "p1", slug: "shea-moisture-leave-in", name: "Shea Moisture Leave-In Conditioner", price: 1850, category: "haircare", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600", description: "Hydrating curl leave-in" },
  { id: "p2", slug: "edge-control-strong", name: "Edge Control - Strong Hold", price: 950, category: "haircare", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600", description: "24hr sleek edges" },
  { id: "p3", slug: "human-hair-bundles-18in", name: "Human Hair Bundles 18in", price: 14500, category: "bundles", image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600", description: "Body wave, 100% virgin" },
  { id: "p4", slug: "velvet-matte-lip-set", name: "Velvet Matte Lip Set", price: 1650, category: "makeup", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600", description: "Nude essentials, 3pc" },
  { id: "p5", slug: "growth-oil-rosemary", name: "Growth Oil - Rosemary Mint", price: 1200, category: "haircare", image: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600", description: "Scalp nourishing" },
  { id: "p6", slug: "hot-comb-ceramic", name: "Hot Comb - Ceramic", price: 3200, category: "tools", image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600", description: "For sleek press" },
];
export const WHATSAPP_NUMBER = "254721923921";
export const MPESA_TILL = "5XXXXX"; // replace when your Till arrives
