// Momentos de la voz con respaldo proporcional: si no hay tiempos reales, estima el frame por la
// posición de la palabra dentro de la narración de la escena (sirve para revisar sin voz).
import { useMomento } from "../comun";
import type { EscenaAnimada } from "../../video/tipos";
import type { Toma } from "../jesus-12-30/escenarios";

const palabras = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ ]/g, " ").split(/\s+/).filter(Boolean);

export const fraccionDe = (texto: string, clave: string) => {
  const w = palabras(texto);
  const c = palabras(clave);
  for (let i = 0; i + c.length <= w.length; i++) {
    if (c.every((x, j) => w[i + j] === x || (w[i + j].startsWith(x) && w[i + j].length - x.length <= 3))) return i / Math.max(1, w.length);
  }
  return 0.5;
};

export const useM = (escena: EscenaAnimada, clave: string) => useMomento(clave, fraccionDe(escena.narracion ?? "", clave));

// Tomas de cámara con frames estrictamente crecientes (por si dos momentos de la voz quedan muy juntos).
export const tomasSeguras = (t: Toma[]): Toma[] => {
  const out: Toma[] = [];
  for (const x of t) {
    const f = out.length ? Math.max(Math.round(x.f), out[out.length - 1].f + 2) : Math.round(x.f);
    out.push({ ...x, f });
  }
  return out;
};
