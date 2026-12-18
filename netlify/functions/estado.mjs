/* =====================================================================
   PROGRESO COMPARTIDO · función de Netlify (/api/estado)
   Guarda en Netlify Blobs lo que se hace en la página (casillas abiertas,
   respuestas, pedidos, juegos…), así vale para TODOS los dispositivos:
   si un juego ya se terminó, queda terminado para cualquiera que entre.
   - GET  → devuelve todo el progreso guardado { clave: valor }.
   - POST → { cambios: { clave: valor } } guarda o reemplaza esas claves.
   No se puede borrar nada desde la página (para que nadie lo reinicie).
   Las claves de UNA_SOLA_VEZ (respuestas definitivas) se guardan solo la
   primera vez: si llega otra después (ej. desde un celular sin internet
   que no sabía que ya se respondió), se ignora y se queda la original.
   La cápsula del tiempo (día 20) además no se entrega hasta su fecha.
   Para reiniciarlo de verdad: Netlify → tu sitio → Blobs → "calendario".
   ===================================================================== */
import { getStore } from '@netlify/blobs';

const CLAVE_VALIDA = /^adviento-\d{4}-[a-z0-9-]+$/i;
const MAX_TEXTO = 20000;
const MAX_CLAVES = 50;
const UNA_SOLA_VEZ = /-dia-\d+-(propuesta|contrato|capsula)$/;
// Cápsula del tiempo: hasta el 20/12/2027 a las 7:00 a.m. (Perú = 12:00 UTC)
// solo se entrega {"sellada": …}, sin lo escrito. Así nadie la lee antes.
const CAPSULA = /-dia-\d+-capsula$/;
const ABRE_CAPSULA = Date.UTC(2027, 11, 20, 12, 0);
const ocultarCapsula = (k, v) => {
  if (!CAPSULA.test(k) || Date.now() >= ABRE_CAPSULA) return v;
  try {
    const { sellada } = JSON.parse(v);
    return JSON.stringify({ sellada });
  } catch (e) {
    return JSON.stringify({});
  }
};

const respuesta = (datos, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });

export default async (req) => {
  const store = getStore({ name: 'calendario', consistency: 'strong' });

  if (req.method === 'GET') {
    const { blobs } = await store.list();
    const pares = await Promise.all(blobs.map(async (b) => [b.key, await store.get(b.key)]));
    return respuesta(Object.fromEntries(pares
      .filter(([, v]) => typeof v === 'string')
      .map(([k, v]) => [k, ocultarCapsula(k, v)])));
  }

  if (req.method === 'POST') {
    let datos;
    try {
      datos = await req.json();
    } catch (e) {
      return respuesta({ error: 'JSON inválido' }, 400);
    }
    const cambios = datos && datos.cambios;
    if (!cambios || typeof cambios !== 'object') return respuesta({ error: 'Faltan los cambios' }, 400);

    const entradas = Object.entries(cambios)
      .filter(([k, v]) => CLAVE_VALIDA.test(k) && typeof v === 'string' && v.length <= MAX_TEXTO)
      .slice(0, MAX_CLAVES);
    const guardados = await Promise.all(entradas.map(async ([k, v]) => {
      if (UNA_SOLA_VEZ.test(k) && (await store.get(k)) !== null) return false; // ya respondido: se queda lo primero
      await store.set(k, v);
      return true;
    }));
    return respuesta({ ok: true, guardados: guardados.filter(Boolean).length });
  }

  return respuesta({ error: 'Método no permitido' }, 405);
};

export const config = { path: '/api/estado' };
