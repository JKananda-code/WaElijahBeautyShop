export type Product = { id: string; slug?: string; name: string; price: number; category: 'haircare' | 'makeup' | 'bundles' | 'tools'; image: string; description: string; };
export type Service = { id: string; slug?: string; name: string; priceFrom: number; duration: string; description: string; };
