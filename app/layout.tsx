import type { Metadata } from 'next';
import './globals.css';
const title = 'YacellTech | Celulares en La Romana y Verón';
const description = 'Encuentra iPhone, Samsung, Motorola y accesorios en La Romana y Verón. Consulta precios, financiamiento con KrediMax y servicio técnico en YacellTech.';
export const metadata: Metadata = { metadataBase: new URL('https://yacelltech.com'), title, description, alternates: { canonical: '/' }, openGraph: { title, description, url: '/', images: ['/tienda.png'], type: 'website' }, twitter: { card: 'summary_large_image', title, description, images: ['/tienda.png'] }, robots: { index: true, follow: true } };
const organization = { '@context': 'https://schema.org', '@type': 'Organization', name: 'YacellTech', url: 'https://yacelltech.com', logo: 'https://yacelltech.com/logo.png', telephone: '+1-829-266-0404', sameAs: ['https://www.instagram.com/yacelltech/'] };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="es"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(organization).replace(/</g, '\\u003c')}} />{children}</body></html>; }
