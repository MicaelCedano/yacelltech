export type Category = 'iPhone' | 'Samsung' | 'Motorola' | 'Accesorios' | 'Wearables';
export type Product = { id: string; category: Category; model: string; image: string; storage?: string; color?: string; condition?: string };
// Modelos de referencia: precio, estado y disponibilidad deben confirmarse con la tienda.
export const products: Product[] = [
 { id: 'iphone-18-pro-max', category: 'iPhone', model: 'iPhone 18 Pro Max', image: '/iphone-18-pro-max.png' },
 { id: 'iphone-17-pro-max', category: 'iPhone', model: 'iPhone 17 Pro Max', image: '/iphone-17-pro-max.png' },
 { id: 'iphone-16-pro-max', category: 'iPhone', model: 'iPhone 16 Pro Max', image: '/iphone-16-pro-max.png' },
 { id: 'iphone-15-pro-max', category: 'iPhone', model: 'iPhone 15 Pro Max', image: '/iphone-15-pro-max.png' },
 { id: 'galaxy-s26-ultra', category: 'Samsung', model: 'Samsung Galaxy S26 Ultra', image: '/galaxy-s26-ultra-press.jpg' },
 { id: 'galaxy-s25-ultra', category: 'Samsung', model: 'Samsung Galaxy S25 Ultra', image: '/galaxy-s25-ultra.jpg' },
 { id: 'galaxy-s25-fe', category: 'Samsung', model: 'Samsung Galaxy S25 FE', image: '/galaxy-s25-fe.jpg' },
 { id: 'moto-g-power-2026', category: 'Motorola', model: 'Moto G Power (2026)', image: '/moto-power-view2.png' },
 { id: 'motorola-edge-2025', category: 'Motorola', model: 'Motorola Edge (2025)', image: '/motorola-edge-2025.png' },
 { id: 'moto-g-2026', category: 'Motorola', model: 'Moto G (2026)', image: '/moto-g-2026.png' },
 { id: 'airpods-pro-3', category: 'Accesorios', model: 'AirPods Pro 3', image: '/airpods-pro-3.png' },
 { id: 'airpods-4', category: 'Accesorios', model: 'AirPods 4', image: '/airpods-4.png' },
 { id: 'watch-se-3', category: 'Wearables', model: 'Apple Watch SE 3', image: '/apple-watch-se-3.png' },
 { id: 'watch-series-11', category: 'Wearables', model: 'Apple Watch Series 11', image: '/apple-watch-series-11.png' },
];
export function productMessage(product: Product) {
 const details = [product.model, product.storage, product.color].filter(Boolean).join(', ');
 return `Hola, YacellTech. Quisiera saber el precio y disponibilidad de ${details}.`;
}



