import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://yacelltech.com/la-romana' },
    { url: 'https://yacelltech.com/' },
    { url: 'https://yacelltech.com/cambiazos' },
  ];
}
