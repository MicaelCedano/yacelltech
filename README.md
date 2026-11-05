# YacellTech.com

Primera versión local de la página comercial. Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000. El WhatsApp configurado por defecto es el número público compartido desde el perfil de Instagram. Para cambiarlo, crea `.env.local` con `NEXT_PUBLIC_WHATSAPP_NUMBER` en formato internacional, solo dígitos y sin signo +, y reinicia el servidor.

La dirección y el horario de La Romana provienen del perfil compartido. El enlace de Verón realiza una búsqueda por nombre y ciudad y debe verificarse. El catálogo no incluye modelos ni existencias sin confirmar. Las imágenes de teléfonos y servicio técnico son ilustraciones generadas. La fotografía de la tienda y el logo proceden de los archivos suministrados.

La imagen del iPhone 18 Pro Max procede de la ficha técnica de Apple: https://support.apple.com/es-la/148591. El modelo se muestra para consulta; sus colores, capacidades y disponibilidad en YacellTech deben confirmarse.

El catálogo contiene modelos de referencia, sin confirmar inventario. Imágenes oficiales consultadas en las fichas de Apple (iPhone 18/17/16/15 Pro Max, AirPods Pro 3 y 4, Apple Watch Series 11 y SE 3), Samsung (Galaxy S26 Ultra) y Motorola (Moto G 2026). Confirmar derechos de uso y disponibilidad antes de publicar.

La imagen de Verón procede del enlace de Google Maps compartido por el usuario. Verificar permiso de uso y atribución del autor antes de publicar. El enlace de Verón apunta a esa ubicación compartida; el horario de Verón se muestra igual al de La Romana por indicación del usuario.

## Cambiazos

La calculadora está en `/cambiazos`. Sus valores en pesos dominicanos proceden de la tabla de recibimiento de iPhone suministrada por YacellTech, fechada el 13 de julio de 2026. Son referencias sujetas a la revisión del equipo; no incluyen el precio de venta ni calculan la diferencia a pagar. Para actualizarlos, modifica `lib/trade-in-data.ts` a partir de una nueva tabla confirmada y actualiza la fecha mostrada en la página y en ese archivo. Conserva `null` en el precio mínimo cuando la tabla indique que no se recibe un equipo que requiere piezas.

