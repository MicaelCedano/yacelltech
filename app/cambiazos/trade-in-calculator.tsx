'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Info, MessageCircle, Smartphone } from 'lucide-react';
import { tradeInRows } from '@/lib/trade-in-data';
import { products } from '@/lib/catalog';
import { whatsappUrl } from '@/lib/site';

type Origin = '' | 'yacelltech' | 'otra';
type Condition = '' | 'perfecto' | 'piezas' | 'duda';
const models = [...new Set(tradeInRows.map(row => row.model))];
const desiredModels = products.filter(product => product.category === 'iPhone');
const formatMoney = (amount: number) => `RD$ ${new Intl.NumberFormat('es-DO').format(amount)}`;

export default function TradeInCalculator() {
 const [model,setModel] = useState(''); const [storage,setStorage] = useState('');
 const [origin,setOrigin] = useState<Origin>(''); const [condition,setCondition] = useState<Condition>('');
 const [desired,setDesired] = useState(''); const [calculated,setCalculated] = useState(false);
 const storageOptions = [...new Set(tradeInRows.filter(row => row.model === model).flatMap(row => row.storage.split('/')))];
 const row = tradeInRows.find(item => item.model === model && item.storage.split('/').includes(storage));
 const valid = Boolean(row && origin && condition);
 const amount = row && condition === 'perfecto' ? (origin === 'yacelltech' ? row.maximum : row.external) : row && condition === 'piezas' ? row.minimum : null;
 const notReceived = calculated && condition === 'piezas' && row?.minimum === null;
 const needsReview = calculated && condition === 'duda';
 const valueLabel = condition === 'piezas' ? 'Valor mínimo de referencia' : 'Valor estimado de recibimiento';
 const originLabel = origin === 'yacelltech' ? 'comprado en YacellTech' : 'comprado en otra tienda';
 const conditionLabel = condition === 'perfecto' ? 'en perfecto estado, sin fallas ni detalles visibles' : condition === 'piezas' ? 'necesita reemplazo de piezas' : 'estado por evaluar';
 const outcome = notReceived ? 'La tabla indica que no se recibe si necesita reemplazo de piezas.' : needsReview ? 'Quisiera que revisen su estado.' : amount !== null ? `Valor de referencia: ${formatMoney(amount)}; sujeto a evaluación.` : '';
 const message = `Hola, YacellTech. Quisiera consultar un Cambiazo: ${model}, ${storage}, ${originLabel}, ${conditionLabel}. ${outcome}${desired ? ` Me interesa consultar ${desired === 'otro' ? 'otro equipo' : desired}.` : ''}`;
 const whatsapp = whatsappUrl(message);
 const changed = () => setCalculated(false);
 return <div className="trade-page"><header className="trade-header"><div className="trade-header-inner"><Link href="/" aria-label="YacellTech, inicio"><Image src="/logo.png" width={180} height={63} alt="YacellTech" priority/></Link><Link href="/#cambiazos" className="trade-back"><ArrowLeft size={17}/> Volver a la página</Link></div></header>
 <main className="trade-main"><div className="trade-intro"><Link href="/#cambiazos" className="trade-back mobile-back"><ArrowLeft size={17}/> Volver</Link><h1>Tu iPhone tiene <span>valor.</span></h1><p>Entrégalo como parte de pago de tu próximo equipo. Conoce una referencia y conversemos sobre tu Cambiazo.</p></div>
 <div className="trade-layout"><section className="trade-card trade-form"><div className="trade-card-heading"><span className="trade-icon"><Smartphone size={23}/></span><div><h2>Cuéntanos de tu iPhone</h2><p>Selecciona los datos de tu equipo.</p></div></div><form onSubmit={event=>{event.preventDefault(); if(valid) setCalculated(true);}}>
 <div className="trade-fields"><label>Modelo de iPhone<select required value={model} onChange={event=>{setModel(event.target.value);setStorage('');changed();}}><option value="">Selecciona el modelo</option>{models.map(item=><option key={item} value={item}>{item}</option>)}</select></label><label>Capacidad<select required value={storage} disabled={!model} onChange={event=>{setStorage(event.target.value);changed();}}><option value="">Selecciona la capacidad</option>{storageOptions.map(item=><option key={item} value={item}>{item.replace(/(GB|TB)/,' $1')}</option>)}</select></label><label>¿Dónde compraste tu iPhone?<select required value={origin} onChange={event=>{setOrigin(event.target.value as Origin);changed();}}><option value="">Selecciona una opción</option><option value="yacelltech">En YacellTech</option><option value="otra">En otra tienda</option></select></label><label>Estado del equipo<select required value={condition} onChange={event=>{setCondition(event.target.value as Condition);changed();}}><option value="">Selecciona el estado</option><option value="perfecto">Perfecto, sin fallas ni detalles visibles</option><option value="piezas">Necesita reemplazo de piezas</option><option value="duda">No estoy seguro</option></select></label><label>¿Cuál equipo te interesa? <span className="optional">Opcional</span><select value={desired} onChange={event=>setDesired(event.target.value)}><option value="">Todavía no lo sé</option>{desiredModels.map(item=><option key={item.id} value={item.model}>{item.model}</option>)}<option value="otro">Otro equipo</option></select></label></div>
 <button className="trade-primary" type="submit">Calcular valor estimado <ArrowRight size={18}/></button></form></section>
 <div className="trade-results"><section className="trade-result" aria-live="polite" aria-atomic="true">{!calculated ? <><span className="result-icon"><Smartphone size={23}/></span><h2>Tu estimado aparecerá aquí.</h2><p>Completa los datos de tu iPhone para consultar la tabla de recibimiento.</p></> : <><span className="result-caption">{needsReview || notReceived ? 'Resultado de tu consulta' : valueLabel}</span>{amount !== null && !needsReview && !notReceived ? <div className="result-value">{formatMoney(amount)}</div> : <h2>{notReceived ? 'Requiere consulta' : 'Revisemos tu equipo'}</h2>}<div className="result-status"><Info size={16}/>{notReceived ? 'La tabla indica que este modelo no se recibe si requiere reemplazo de piezas.' : needsReview ? 'Nuestro equipo te ayudará a valorar su estado.' : 'Sujeto a evaluación en tienda'}</div><p>{notReceived || needsReview ? 'Consulta tu caso con YacellTech para recibir orientación.' : 'Este valor es orientativo. El precio final se confirma después de la revisión del equipo.'}</p>{whatsapp && <a className="trade-primary result-button" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19}/> Consultar por WhatsApp <ArrowRight size={17}/></a>}</>}</section>
 <section className="trade-card trade-details"><div className="trade-card-heading"><span className="trade-icon"><ClipboardCheck size={23}/></span><h2>Antes de tu Cambiazo</h2></div><ul><li><CheckCircle2 size={18}/><span>El valor máximo y el de equipos comprados en otra tienda aplican a equipos en perfecto estado, sin fallas ni detalles visibles.</span></li><li><CheckCircle2 size={18}/><span>La revisión incluye abrir el equipo para verificar cambios de piezas o reparaciones anteriores antes de confirmar el precio final.</span></li><li><CheckCircle2 size={18}/><span>El equipo que deseas llevarte y la diferencia a pagar se consultan con nuestro equipo.</span></li></ul></section></div></div><div className="trade-note"><Info size={18}/><p>Valores de referencia según la tabla del <strong>13 de julio de 2026</strong>. La disponibilidad y el valor final se confirman con YacellTech.</p></div></main><footer className="trade-footer"><span>© {new Date().getFullYear()} YacellTech</span><Link href="/">Volver a YacellTech <ArrowRight size={15}/></Link></footer></div>;
}
