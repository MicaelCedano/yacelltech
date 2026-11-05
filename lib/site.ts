// Datos públicos compartidos por YacellTech; se pueden actualizar desde un solo lugar.
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '18292660404').replace(/\D/g, '');
export const whatsappUrl = (message: string) => whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : null;
export const veronAddress = 'Al lado de CEPM, Plaza Velero, Punta Cana 23000';
export const instagramUrl = 'https://www.instagram.com/yacelltech/';
export const laRomanaAddress = 'Calle Duarte esquina Dr. Teofilo Ferry #54, La Romana, República Dominicana 22000';
export const categories = ['iPhone', 'Samsung', 'Motorola', 'Accesorios', 'Wearables', 'Servicio técnico'];


export const veronMapsUrl = 'https://www.google.com/maps/place/Yacelltech/@18.5997271,-68.4197403,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICftsnuigE!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9R2DtiJVUTQ689Xa0YrDi_XnikiONKIy_pXH6yw-_UUA-DvTMLtBY8I_7hVrVU2-acZ1aFCOI7dKKxYDBzLmcUqRQM5BW3A0EZwIAq7HLyFpBvT61DJgYl2hqkzrd1JuzmWjhdVPw%3Dw203-h152-k-no!7i4000!8i3000!4m7!3m6!1s0x8ea89300041e32cd:0x3a0c8bbc239baa3e!8m2!3d18.5996961!4d-68.4199914!10e5!16s%2Fg%2F11wmvc34gf?entry=ttu';


