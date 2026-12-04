/* =====================================================================
   PROGRESO COMPARTIDO · función de Netlify (/api/estado)
   Guarda en Netlify Blobs lo que se hace en la página (casillas abiertas,
   respuestas, pedidos, juegos…), así vale para TODOS los dispositivos:
   si un juego ya se terminó, queda terminado para cualquiera que entre.
   - GET  → devuelve todo el progreso guardado { clave: valor }.
   - POST → { cambios: { clave: valor } } guarda o reemplaza esas claves.
   No se puede borrar nada desde la página (para que nadie lo reinicie).
   Para reiniciarlo de verdad: Netlify → tu sitio → Blobs → "calendario".
   ===================================================================== */
import { getStore } from '@netlify/blobs';

const CLAVE_VALIDA = /^adviento-\d{4}-[a-z0-9-]+$/i;
const MAX_TEXTO = 20000;
const MAX_CLAVES = 50;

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
    return respuesta(Object.fromEntries(pares.filter(([, v]) => typeof v === 'string')));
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
    await Promise.all(entradas.map(([k, v]) => store.set(k, v)));
    return respuesta({ ok: true, guardados: entradas.length });
  }

  return respuesta({ error: 'Método no permitido' }, 405);
};

export const config = { path: '/api/estado' };
