// Mapa vectorial propio de Europa, el Mediterráneo y el mar Caspio (pieza reutilizable del canal).
// Contornos simplificados a mano a partir de coordenadas aproximadas (lon, lat): sirve para rutas,
// zonas y ciudades a escala continental. Las fronteras antiguas se dibujan aparte con <Zona>.
// Coordenadas de mundo: proy(lon, lat) → [x, y] en píxeles (equirectangular con cos 45°).
import React from "react";
import { useCurrentFrame } from "remotion";
import { FUENTE_TITULO } from "../../marca/fuentes";

export const MAPA_K = 40; // px por grado de latitud
export const MAPA_LON0 = -12;
export const MAPA_LAT0 = 60;
export const MAPA_W = Math.round((58 - MAPA_LON0) * MAPA_K * 0.71);
export const MAPA_H = Math.round((MAPA_LAT0 - 27) * MAPA_K);
export const proy = (lon: number, lat: number): [number, number] => [(lon - MAPA_LON0) * MAPA_K * 0.71, (MAPA_LAT0 - lat) * MAPA_K];

type LL = [number, number];
const camino = (pts: LL[], cerrar = true) => {
  const p = pts.map((q) => proy(q[0], q[1]));
  // curva suave (Catmull-Rom → Bézier) para que la costa no se vea poligonal
  let d = `M ${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  const n = p.length;
  for (let i = 0; i < (cerrar ? n : n - 1); i++) {
    const p0 = p[(i - 1 + n) % n];
    const p1 = p[i];
    const p2 = p[(i + 1) % n];
    const p3 = p[(i + 2) % n];
    const a = !cerrar && i === 0 ? p1 : p0;
    const b = !cerrar && i + 2 >= n ? p2 : p3;
    const c1 = [p1[0] + (p2[0] - a[0]) / 6, p1[1] + (p2[1] - a[1]) / 6];
    const c2 = [p2[0] - (b[0] - p1[0]) / 6, p2[1] - (b[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + (cerrar ? " Z" : "");
};
export const caminoLL = camino;

// ---- agua ----
const MEDITERRANEO: LL[] = [
  [-5.6, 36.0], [-4.4, 36.7], [-2.4, 36.8], [-1.0, 37.6], [0.2, 38.7], [-0.3, 39.5], [0.9, 40.7], [2.2, 41.4], [3.3, 42.3], [3.9, 43.5], [5.4, 43.3], [7.3, 43.7], [8.9, 44.4],
  [9.8, 44.1], [10.3, 43.5], [10.5, 42.9], [12.3, 41.7], [13.6, 41.2], [14.3, 40.8], [15.6, 40.0], [15.6, 38.2], [16.1, 37.9], [17.1, 39.1], [16.6, 40.0], [17.2, 40.5],
  [18.4, 39.8], [18.5, 40.15], [17.9, 40.6], [16.9, 41.1], [16.2, 41.9], [14.2, 42.5], [13.5, 43.6], [12.6, 44.1], [12.4, 44.9], [12.3, 45.4], [13.7, 45.6], [13.9, 44.8],
  [14.4, 45.3], [15.2, 44.1], [16.4, 43.5], [18.1, 42.6], [19.4, 41.3], [19.5, 40.4], [20.0, 39.7], [20.7, 39.0], [21.6, 38.3], [21.3, 37.6], [22.5, 36.4], [23.2, 36.4],
  [22.9, 37.5], [23.7, 37.9], [24.0, 37.65], [24.5, 38.2], [23.2, 39.0], [22.9, 39.3], [22.9, 40.6], [23.9, 40.3], [24.4, 40.9], [25.9, 40.85], [26.4, 40.1], [26.2, 39.5],
  [27.1, 38.4], [27.3, 37.8], [27.4, 37.0], [28.3, 36.8], [30.7, 36.9], [32.0, 36.5], [34.0, 36.3], [36.2, 36.6], [35.8, 35.5], [35.5, 33.9], [35.0, 32.8], [34.4, 31.5],
  [32.3, 31.3], [29.9, 31.2], [25.2, 31.6], [24.0, 32.1], [20.1, 32.1], [19.0, 30.5], [15.2, 32.4], [13.2, 32.9], [10.1, 33.9], [10.8, 34.7], [11.0, 37.1], [10.2, 36.8],
  [9.9, 37.3], [7.8, 36.9], [3.0, 36.8], [-0.6, 35.7], [-2.9, 35.3], [-5.3, 35.9],
];
const MARMARA: LL[] = [[26.6, 40.35], [27.5, 40.95], [29.0, 41.05], [29.9, 40.7], [28.5, 40.35], [27.3, 40.3]];
const MAR_NEGRO: LL[] = [
  [29.1, 41.2], [27.5, 42.5], [27.9, 43.2], [28.6, 44.2], [29.7, 45.2], [30.7, 46.5], [31.8, 46.6], [32.6, 46.0], [33.4, 45.2], [32.5, 45.4], [33.6, 44.5], [35.4, 45.0],
  [35.0, 46.2], [36.5, 46.8], [39.2, 47.2], [38.2, 46.1], [37.6, 45.3], [37.8, 44.7], [39.7, 43.6], [41.6, 41.6], [39.7, 41.0], [36.3, 41.3], [35.1, 42.0], [33.3, 42.0], [31.4, 41.3],
];
const CASPIO: LL[] = [
  [47.4, 45.6], [48.0, 46.3], [49.6, 46.6], [51.9, 47.1], [53.0, 46.5], [53.2, 45.3], [51.3, 44.5], [52.8, 41.8], [53.0, 40.0], [53.9, 38.0], [53.9, 37.2], [51.0, 36.7],
  [49.5, 37.5], [48.9, 38.5], [49.9, 40.4], [49.0, 41.5], [47.5, 43.0], [47.0, 44.4],
];
// Atlántico, mar del Norte y Báltico (polígono que llega a los bordes del mapa)
const ATLANTICO: LL[] = [
  [-14, 27], [-9.8, 30.0], [-9.0, 32.5], [-6.8, 34.0], [-5.9, 35.8], [-5.6, 36.0], [-6.3, 36.5], [-7.4, 37.2], [-9.0, 37.0], [-9.4, 38.7], [-8.7, 41.2], [-9.3, 42.9],
  [-8.4, 43.4], [-5.0, 43.6], [-1.8, 43.4], [-1.2, 44.6], [-1.5, 46.2], [-2.2, 47.2], [-4.7, 48.0], [-4.0, 48.7], [-1.6, 48.7], [-1.9, 49.7], [-1.2, 49.4], [0.1, 49.5],
  [1.6, 50.4], [1.9, 51.0], [3.2, 51.3], [4.2, 52.0], [4.7, 53.0], [6.0, 53.5], [7.0, 53.6], [8.5, 53.6], [8.9, 54.0], [8.6, 55.5], [8.2, 56.7], [10.5, 57.7],
  [10.5, 56.5], [10.0, 55.5], [9.9, 54.8], [10.9, 53.95], [12.1, 54.2], [14.2, 53.9], [18.6, 54.4], [19.9, 54.6], [21.1, 55.7], [21.0, 56.8], [24.1, 57.0], [23.6, 58.3],
  [24.5, 59.4], [29.0, 60.0], [30, 61.5], [-14, 61.5],
];
// ---- tierra sobre el agua ----
const ESCANDINAVIA: LL[] = [[5.0, 61.5], [5.2, 59.0], [7.0, 58.0], [8.5, 58.2], [10.5, 59.2], [11.2, 58.9], [11.8, 58.0], [12.6, 56.5], [12.9, 55.4], [14.2, 55.4], [14.6, 56.1], [16.4, 56.6], [16.6, 57.8], [18.0, 59.0], [18.5, 61.5]];
const BRITANIA: LL[] = [
  [-5.7, 50.1], [-3.5, 50.3], [-1.0, 50.8], [1.4, 51.2], [1.7, 52.6], [0.2, 53.5], [-0.5, 54.5], [-1.6, 55.6], [-2.6, 56.3], [-1.8, 57.6], [-3.5, 57.7], [-5.0, 58.6],
  [-6.2, 57.0], [-5.6, 56.0], [-4.9, 55.0], [-3.0, 54.9], [-3.4, 54.4], [-3.0, 53.4], [-4.6, 53.3], [-4.1, 52.4], [-5.2, 51.8], [-3.2, 51.4], [-4.2, 51.1],
];
const IRLANDA: LL[] = [[-6.0, 52.2], [-6.2, 53.3], [-5.5, 54.5], [-7.3, 55.3], [-8.5, 54.6], [-10.0, 53.5], [-9.5, 52.0], [-10.0, 51.6], [-8.4, 51.7]];
const ISLAS: LL[][] = [
  [[12.4, 37.8], [13.3, 38.2], [15.6, 38.3], [15.1, 37.0], [14.3, 37.0], [12.6, 37.6]], // Sicilia
  [[8.4, 39.0], [8.2, 40.9], [9.2, 41.2], [9.8, 40.5], [9.6, 39.1], [8.9, 38.9]], // Cerdeña
  [[8.6, 41.4], [8.6, 42.6], [9.4, 43.0], [9.5, 42.0], [9.2, 41.4]], // Córcega
  [[23.5, 35.3], [26.3, 35.3], [25.8, 35.0], [24.0, 35.1]], // Creta
  [[32.3, 35.1], [34.6, 35.7], [33.9, 34.6], [32.5, 34.7]], // Chipre
];
// ---- ríos (abiertos) ----
export const RIOS: Record<string, LL[]> = {
  danubio: [[8.2, 48.0], [10.0, 48.5], [12.1, 48.9], [14.3, 48.3], [16.4, 48.2], [18.0, 47.8], [19.05, 47.5], [18.9, 46.0], [19.5, 45.2], [20.5, 44.8], [22.5, 44.6], [24.0, 43.7], [26.0, 43.9], [27.9, 44.1], [28.2, 45.4], [29.6, 45.2]],
  rin: [[9.5, 47.6], [7.6, 47.6], [8.4, 49.0], [8.3, 50.0], [7.0, 50.9], [6.2, 51.8], [4.1, 51.9]],
  tisza: [[24.3, 48.0], [22.4, 48.1], [21.4, 48.1], [20.4, 47.4], [20.2, 46.6], [20.15, 46.25], [20.3, 45.2]],
  po: [[7.6, 45.0], [9.2, 45.1], [10.8, 45.0], [12.4, 44.95]],
  volga: [[43.5, 50.5], [44.5, 48.7], [46.3, 47.2], [48.0, 46.3]],
  don: [[42.0, 51.5], [41.0, 49.5], [42.5, 48.5], [40.0, 47.4], [39.3, 47.2]],
  rodano: [[6.2, 46.2], [4.8, 45.8], [4.8, 44.4], [4.7, 43.5]],
  loira: [[4.0, 46.0], [3.0, 47.0], [1.9, 47.9], [0.0, 47.3], [-2.1, 47.3]],
  sena: [[4.5, 48.4], [2.3, 48.85], [1.0, 49.2], [0.2, 49.45]],
  marne: [[5.3, 47.9], [4.4, 48.9], [3.0, 48.95], [2.4, 48.8]],
};
// montañas como trazos de tinta (Alpes, Cárpatos, Balcanes, Cáucaso, Pirineos, Apeninos)
const MONTES: LL[] = [
  [6.8, 45.9], [8.0, 46.3], [9.5, 46.5], [11.0, 46.8], [12.5, 46.7], [14.0, 46.6], [-0.5, 42.8], [1.5, 42.6], [11.5, 44.0], [13.5, 42.3], [15.5, 41.0],
  [22.5, 47.8], [24.5, 47.5], [25.6, 46.0], [23.5, 45.5], [22.0, 42.7], [24.5, 42.6], [41.0, 43.2], [43.5, 42.8], [46.0, 42.0], [20.5, 41.5], [19.5, 43.0],
];

export const CIUDADES: Record<string, LL> = {
  constantinopla: [28.98, 41.01],
  roma: [12.5, 41.9],
  ravena: [12.2, 44.42],
  aquilea: [13.37, 45.77],
  venecia: [12.33, 45.44],
  naiso: [21.9, 43.32],
  margo: [21.2, 44.6],
  sirmio: [19.6, 45.0],
  serdica: [23.32, 42.7],
  filipopolis: [24.75, 42.15],
  arcadiopolis: [27.35, 41.4],
  ratiaria: [22.9, 43.8],
  catalaunicos: [4.4, 48.95],
  orleans: [1.9, 47.9],
  mincio: [10.75, 45.1],
  cortehuna: [20.2, 47.1],
  milan: [9.19, 45.46],
  pavia: [9.16, 45.19],
};

// Mapa completo en coordenadas de mundo (0..MAPA_W × 0..MAPA_H). Estilo pergamino con mar azul acero tenue.
export const MapaEuropa: React.FC<{
  id: string;
  rios?: string[];
  rioResaltado?: string; // dibuja ese río más marcado
  montes?: boolean;
  tono?: "pergamino" | "noche";
  children?: React.ReactNode; // capas SVG extra en coordenadas de mundo
}> = ({ id, rios = ["danubio", "rin"], rioResaltado, montes = true, tono = "pergamino", children }) => {
  const noche = tono === "noche";
  const tierra = noche ? "#2A3346" : "#E8DCC4";
  const tierra2 = noche ? "#1E2738" : "#D6C39E";
  const mar = noche ? "#0D1B2A" : "#9FB2B8";
  const costa = noche ? "#6E7A90" : "#6E4F32";
  return (
    <svg width={MAPA_W} height={MAPA_H} viewBox={`0 0 ${MAPA_W} ${MAPA_H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id={`${id}-t`} cx="55%" cy="40%" r="70%">
          <stop offset="0%" stopColor={tierra} />
          <stop offset="100%" stopColor={tierra2} />
        </radialGradient>
        <filter id={`${id}-g`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={7} />
          <feColorMatrix values="0 0 0 0 0.43  0 0 0 0 0.31  0 0 0 0 0.2  0 0 0 0.22 0" />
        </filter>
      </defs>
      <rect x={-2000} y={-2000} width={MAPA_W + 4000} height={MAPA_H + 4000} fill={`url(#${id}-t)`} />
      <rect x={-2000} y={-2000} width={MAPA_W + 4000} height={MAPA_H + 4000} filter={`url(#${id}-g)`} opacity={noche ? 0.3 : 0.9} />
      {[ATLANTICO, MEDITERRANEO, MARMARA, MAR_NEGRO, CASPIO].map((a, i) => (
        <path key={i} d={camino(a)} fill={mar} stroke={costa} strokeWidth={3} strokeOpacity={0.75} />
      ))}
      {[ESCANDINAVIA, BRITANIA, IRLANDA, ...ISLAS].map((a, i) => (
        <path key={i} d={camino(a)} fill={`url(#${id}-t)`} stroke={costa} strokeWidth={3} strokeOpacity={0.75} />
      ))}
      {montes
        ? MONTES.map(([lo, la], i) => {
            const [x, y] = proy(lo, la);
            return <path key={i} d={`M ${x - 22} ${y + 10} L ${x} ${y - 16} L ${x + 22} ${y + 10} M ${x - 5} ${y - 8} L ${x + 4} ${y + 4}`} stroke={costa} strokeOpacity={0.45} strokeWidth={3} fill="none" strokeLinejoin="round" />;
          })
        : null}
      {rios.map((r) => (
        <path key={r} d={camino(RIOS[r], false)} fill="none" stroke={noche ? "#4E6A8E" : "#5E7F96"} strokeWidth={r === rioResaltado ? 9 : 4} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
      ))}
      {children}
    </svg>
  );
};

// Zona (territorio) en lon/lat, con relleno que aparece (`op`) y borde punteado.
export const Zona: React.FC<{ pts: LL[]; color: string; op: number; borde?: string; rayado?: boolean }> = ({ pts, color, op, borde, rayado }) =>
  op <= 0 ? null : (
    <g opacity={op}>
      <path d={camino(pts)} fill={color} fillOpacity={0.42} stroke={borde ?? color} strokeWidth={5} strokeDasharray={rayado ? "16 10" : undefined} strokeLinejoin="round" />
    </g>
  );

// Imperio huno hacia 445–450 (fronteras aproximadas: del Rin al Caspio, al norte del Danubio).
export const ZONA_HUNA: LL[] = [
  [8.8, 49.5], [11, 51.3], [15, 52.8], [20, 53.8], [26, 54.2], [32, 54.0], [39, 53.2], [45, 51.8], [50, 50.0], [52.5, 48.2], [50.5, 46.8], [47.8, 45.8], [46.5, 44.5],
  [43, 44.6], [39.5, 45.6], [36, 46.0], [33, 46.6], [30.5, 46.6], [29.2, 45.5], [27.5, 44.3], [25, 43.9], [22.5, 44.7], [19.8, 45.1], [18, 46.0], [16.2, 47.4], [13.5, 48.4], [10.5, 48.6],
];
// Imperio de Occidente hacia 450 (aproximado y simplificado: Italia, Galia, Hispania, Panonia occidental).
export const ZONA_OCCIDENTE: LL[] = [
  [-9.0, 43.0], [-1.8, 43.4], [-1.3, 46.2], [-4.4, 48.3], [-1.0, 49.6], [1.9, 51.0], [4.2, 51.7], [6.2, 51.0], [7.8, 49.0], [8.0, 47.6], [10.5, 47.4], [13.5, 47.0], [16.3, 46.6],
  [18.8, 45.1], [17.8, 43.0], [18.4, 42.4], [15.6, 41.2], [18.4, 40.0], [16.0, 37.9], [15.5, 39.0], [12.3, 41.7], [10.3, 43.5], [8.9, 44.4], [5.4, 43.3], [3.2, 42.4], [0.9, 40.7],
  [-0.2, 38.8], [-2.0, 36.8], [-5.6, 36.0], [-6.5, 36.8], [-8.9, 37.0], [-9.4, 38.8], [-8.7, 41.2],
];

// Nombre de lugar sobre el mapa (tinta).
export const NombreMapa: React.FC<{ lon: number; lat: number; texto: string; op: number; tam?: number; color?: string; dx?: number; dy?: number; ancla?: "start" | "middle" | "end"; espacio?: number }> = ({
  lon,
  lat,
  texto,
  op,
  tam = 30,
  color = "#3B2A1A",
  dx = 0,
  dy = 0,
  ancla = "middle",
  espacio = 3,
}) => {
  if (op <= 0) return null;
  const [x, y] = proy(lon, lat);
  return (
    <text x={x + dx} y={y + dy} textAnchor={ancla} fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={tam} letterSpacing={espacio} fill={color} opacity={op} stroke="#E8DCC4" strokeWidth={tam * 0.18} paintOrder="stroke">
      {texto}
    </text>
  );
};

// Punto de ciudad con pulso.
export const PuntoCiudad: React.FC<{ lon: number; lat: number; op: number; color?: string; r?: number; pulso?: boolean }> = ({ lon, lat, op, color = "#8F241E", r = 11, pulso = true }) => {
  const f = useCurrentFrame();
  if (op <= 0) return null;
  const [x, y] = proy(lon, lat);
  const k = (f % 40) / 40;
  return (
    <g opacity={op}>
      {pulso ? <circle cx={x} cy={y} r={r + 26 * k} fill="none" stroke={color} strokeWidth={4} opacity={0.7 * (1 - k)} /> : null}
      <circle cx={x} cy={y} r={r} fill={color} stroke="#2A1A10" strokeWidth={4} />
    </g>
  );
};
