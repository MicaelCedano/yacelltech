import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { laRomanaAddress, whatsappUrl, whatsappNumber, instagramUrl } from '@/lib/site';

const title = 'Tienda de celulares en La Romana | YacellTech';
const description = 'Visítanos en la calle Duarte esquina Dr. Teófilo Ferry. Consulta precios de iPhone, Samsung y Motorola, financiamiento y reparación de celulares en La Romana.';
const url = 'https://yacelltech.com/la-romana';
const map = 'https://www.google.com/maps/search/?api=1&query=YacellTech%20La%20Romana&query_place_id=ChIJZSxk0vlVr44RgXp0qbwXo_0';
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: ['/tienda.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: ['/tienda.png'] },
};

const store = {
  '@context': 'https://schema.org', '@type': 'MobilePhoneStore',
  '@id': url + '#tienda', name: 'YacellTech', url, hasMap: map,
  image: 'https://yacelltech.com/tienda.png',
  address: {
    '@type': 'PostalAddress', streetAddress: laRomanaAddress.split(',')[0],
    addressLocality: 'La Romana', addressRegion: 'La Romana', postalCode: '22000', addressCountry: 'DO',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '08:00', closes: '19:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '08:00', closes: '15:00' },
  ],
};

export default function LaRomana() {
  const contact = whatsappUrl('Hola, ¿me ayudan a consultar precio y disponibilidad en La Romana?');
  return (
    <main className="mx-auto max-w-5xl px-6 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(store).replace(/</g, '\\u003c') }} />
      <nav className="flex items-center justify-between py-6">
        <Link href="/"><Image src="/logo.png" alt="YacellTech" width={145} height={51} /></Link>
        <Link href="/#sucursales">Sucursales</Link>
      </nav>
      <div className="grid items-start gap-8 border-t border-gray-200 py-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Tienda de celulares en La Romana</h1>
          <p className="my-6 text-lg leading-relaxed">En YacellTech puedes comparar iPhone, Samsung y Motorola. Para confirmar precio y disponibilidad antes de venir, indícanos el modelo, la capacidad y el color que buscas.</p>
          <a className="button red" href={contact || instagramUrl}>{whatsappNumber ? 'Consultar por WhatsApp' : 'Consultar por Instagram'}</a>
        </div>
        <section className="rounded-3xl bg-rose-50 p-7 leading-relaxed">
          <h2 className="text-2xl font-bold">Cómo llegar</h2>
          <p className="my-4">{laRomanaAddress}</p>
          <p>Lunes a sábado de 8:00 a. m. a 7:30 p. m.<br />Domingo de 8:00 a. m. a 3:00 p. m.</p>
          <a className="mt-5 inline-block font-bold underline" href={map}>Abrir en Google Maps ↗</a>
        </section>
      </div>
      <section className="grid gap-7 border-t border-gray-200 pt-8 leading-relaxed md:grid-cols-3">
        <div><h2 className="mb-3 text-xl font-bold">Celulares a cuotas</h2>Elige el equipo que te interesa y consulta la inicial, los plazos y los requisitos de <Link className="font-bold underline" href="/#financiamiento">KrediMax</Link>.</div>
        <div><h2 className="mb-3 text-xl font-bold">Cambia tu iPhone</h2>Si quieres entregar tu iPhone como parte de pago, usa <Link className="font-bold underline" href="/cambiazos">Cambiazos</Link> para estimar su valor antes de visitar la tienda.</div>
        <div><h2 className="mb-3 text-xl font-bold">Reparación de celulares</h2>Cuéntale al <Link className="font-bold underline" href="/#servicios">equipo técnico</Link> qué modelo tienes y cuándo comenzó la falla para consultar opciones de reparación.</div>
      </section>
    </main>
  );
}
