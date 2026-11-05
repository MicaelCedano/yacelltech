import type { Metadata } from 'next';
import TradeInCalculator from './trade-in-calculator';
import './trade-in.css';
export const metadata: Metadata = { title: 'Cambiazos | YacellTech', description: 'Consulta un valor estimado para entregar tu iPhone como parte de pago en YacellTech.', alternates: { canonical: '/cambiazos' }, openGraph: { title: 'Cambiazos | YacellTech', description: 'Conoce el valor estimado de recibimiento de tu iPhone.' } };
export default function CambiazosPage() { return <TradeInCalculator />; }
