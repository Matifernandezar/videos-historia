// Mapa del Mediterráneo en pergamino iluminado (contornos de Natural Earth, dominio público).
// La cámara se mueve en coordenadas del mapa (3000 × 2086); rótulos, puntos y rutas se dibujan en pantalla
// para que se lean igual con cualquier zoom.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { useToma, type Toma } from "../jesus-12-30/escenarios";
import { FUENTE_SERIFA, FUENTE_TEXTO } from "../../marca/fuentes";
import { MED, proy, TIERRA_MED, RIOS_MED, IMPERIO_305, ZONAS_TETRARQUIA } from "./geo-mediterraneo";
import { HIS, cl } from "./piezas";

export type Camara2D = { x: number; y: number; z: number };
export type AProyectar = (lon: number, lat: number) => [number, number];

// Punto del mapa (lon, lat) → toma de cámara centrada ahí con zoom z.
export const tomaEn = (f: number, lon: number, lat: number, z: number): Toma => {
  const [x, y] = proy(lon, lat);
  return { f, x, y, z };
};

// Camino suave (Catmull-Rom) por puntos de pantalla.
export const caminoSuave = (pts: [number, number][]) => {
  if (pts.length < 2) return "";
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
};

export const COLORES_TETRARQUIA = [HIS.purpura, HIS.carmesi, HIS.acero, "#A87A26"];
const DESPLAZA = [
  [-60, -50],
  [-40, 50],
  [20, -60],
  [70, 30],
];

export const MapaRomano: React.FC<{
  tomas: Toma[];
  imperio?: number; // 0..1 tinte del imperio
  colorImperio?: string;
  zonas?: number[]; // opacidad de cada zona de la tetrarquía
  coloresZonas?: string[];
  fractura?: number; // 0..1 las zonas se separan
  rios?: { nombre: string; o: number; color?: string }[];
  tono?: number; // 0 pergamino cálido, 1 nocturno
  encima?: (P: AProyectar, t: Camara2D) => React.ReactNode;
}> = ({ tomas, imperio = 0, colorImperio = HIS.dorado, zonas = [], coloresZonas = COLORES_TETRARQUIA, fractura = 0, rios = [], tono = 0, encima }) => {
  const frame = useCurrentFrame();
  const t = useToma(tomas);
  const dx = Math.sin(frame / 53) * 3;
  const dy = Math.cos(frame / 67) * 2;
  const P: AProyectar = (lon, lat) => {
    const [wx, wy] = proy(lon, lat);
    return [540 + (wx - t.x) * t.z + dx, 960 + (wy - t.y) * t.z + dy];
  };
  const k = 1 / t.z;
  const mar = tono > 0.5 ? "#1E3346" : "#4A6676";
  const tierra = tono > 0.5 ? "#C9B58E" : "#E6D7B5";
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, #2A2418 0%, #120E08 100%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${540 - t.x * t.z + dx}px, ${960 - t.y * t.z + dy}px) scale(${t.z})` }}>
        <svg width={MED.ancho} height={MED.alto} viewBox={`0 0 ${MED.ancho} ${MED.alto}`} style={{ overflow: "visible", display: "block" }}>
          <defs>
            <radialGradient id="mapa-mar" cx="50%" cy="45%" r="70%">
              <stop offset="0" stopColor={mar} />
              <stop offset="1" stopColor={tono > 0.5 ? "#0F1E2C" : "#2C4452"} />
            </radialGradient>
            <pattern id="mapa-olas" width="60" height="34" patternUnits="userSpaceOnUse">
              <path d="M 0 20 Q 15 10 30 20 T 60 20" stroke="#E8DCC4" strokeWidth={1.6} fill="none" opacity={0.12} />
            </pattern>
            <clipPath id="mapa-hoja">
              <rect x={0} y={0} width={MED.ancho} height={MED.alto} />
            </clipPath>
            <radialGradient id="mapa-borde" cx="50%" cy="50%" r="72%">
              <stop offset="0.72" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#1A1208" stopOpacity={0.75} />
            </radialGradient>
          </defs>
          {/* La hoja del mapa: sombra sobre la mesa oscura, recorte y marco dorado (al alejarse se ve como un mapa iluminado) */}
          <rect x={14} y={22} width={MED.ancho} height={MED.alto} fill="#000" opacity={0.45} />
          <g clipPath="url(#mapa-hoja)">
          <rect x={0} y={0} width={MED.ancho} height={MED.alto} fill="url(#mapa-mar)" />
          <rect x={0} y={0} width={MED.ancho} height={MED.alto} fill="url(#mapa-olas)" />
          <path d={TIERRA_MED} fill="#2A2014" opacity={0.25} transform="translate(6 8)" />
          <path d={TIERRA_MED} fill={tierra} stroke={HIS.sepia} strokeWidth={2.4 * Math.min(2, k)} strokeLinejoin="round" />
          <path d={TIERRA_MED} fill="none" stroke={HIS.sepia} strokeWidth={1.2 * Math.min(2, k)} opacity={0.35} transform="translate(-5 -4)" />
          {imperio > 0 ? <path d={IMPERIO_305} fill={colorImperio} opacity={0.32 * cl(imperio)} stroke={colorImperio} strokeWidth={3 * Math.min(2, k)} /> : null}
          {ZONAS_TETRARQUIA.map((z, i) => {
            const o = zonas[i] ?? 0;
            if (o <= 0) return null;
            return (
              <g key={i} transform={`translate(${DESPLAZA[i][0] * fractura} ${DESPLAZA[i][1] * fractura})`}>
                <path d={z} fill={coloresZonas[i]} opacity={0.62 * cl(o)} stroke={HIS.oroClaro} strokeWidth={2.5 * Math.min(2, k)} strokeOpacity={0.6 * cl(o)} />
              </g>
            );
          })}
          {rios.map((r) =>
            RIOS_MED[r.nombre] ? <path key={r.nombre} d={RIOS_MED[r.nombre]} stroke={r.color ?? "#5E8CA8"} strokeWidth={5 * Math.min(2.5, k)} fill="none" opacity={cl(r.o)} strokeLinecap="round" strokeLinejoin="round" /> : null,
          )}
          <rect x={0} y={0} width={MED.ancho} height={MED.alto} fill="url(#mapa-borde)" />
          </g>
          <rect x={0} y={0} width={MED.ancho} height={MED.alto} fill="none" stroke={HIS.dorado} strokeWidth={10} opacity={0.85} />
          <rect x={22} y={22} width={MED.ancho - 44} height={MED.alto - 44} fill="none" stroke={HIS.dorado} strokeWidth={3} opacity={0.55} />
        </svg>
      </div>
      {encima ? encima(P, { x: t.x, y: t.y, z: t.z }) : null}
    </AbsoluteFill>
  );
};

// Punto de ciudad con rótulo (en pantalla).
export const PuntoCiudad: React.FC<{ P: AProyectar; lon: number; lat: number; nombre?: string; aparece: number; hasta?: number; color?: string; lado?: "izq" | "der" | "arriba" | "abajo"; tam?: number; latido?: boolean }> = ({
  P,
  lon,
  lat,
  nombre,
  aparece,
  hasta = 99999,
  color = HIS.dorado,
  lado = "der",
  tam = 36,
  latido = true,
}) => {
  const f = useCurrentFrame();
  const o = cl((f - aparece) / 10) * (1 - cl((f - hasta) / 10));
  if (o <= 0) return null;
  const [x, y] = P(lon, lat);
  const r = 12 * cl((f - aparece) / 8);
  const onda = latido ? ((f - aparece) % 45) / 45 : 1;
  const off = 26;
  const pos: React.CSSProperties =
    lado === "der"
      ? { left: x + off, top: y, translate: "0 -50%" }
      : lado === "izq"
        ? { left: x - off, top: y, translate: "-100% -50%" }
        : lado === "arriba"
          ? { left: x, top: y - off, translate: "-50% -100%" }
          : { left: x, top: y + off, translate: "-50% 0" };
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o, pointerEvents: "none" }}>
        <circle cx={x} cy={y} r={r + onda * 26} fill="none" stroke={color} strokeWidth={3} opacity={(1 - onda) * 0.8} />
        <circle cx={x} cy={y} r={r + 5} fill="#1A1208" opacity={0.6} />
        <circle cx={x} cy={y} r={r} fill={color} stroke={HIS.oroClaro} strokeWidth={3} />
      </svg>
      {nombre ? (
        <div
          style={{
            position: "absolute",
            ...pos,
            opacity: o,
            fontFamily: FUENTE_TEXTO,
            fontWeight: 800,
            fontSize: tam,
            letterSpacing: tam * 0.08,
            color: HIS.pergamino,
            whiteSpace: "pre",
            textAlign: "center",
            lineHeight: 1.15,
            padding: `${tam * 0.12}px ${tam * 0.36}px`,
            background: "rgba(13,27,42,0.82)",
            borderLeft: `4px solid ${color}`,
            borderRadius: 6,
            textShadow: "0 2px 6px rgba(0,0,0,0.9)",
          }}
        >
          {nombre}
        </div>
      ) : null}
    </>
  );
};

// Rótulo de región o mar sobre el mapa (serifa, espaciado).
export const RotuloMapa: React.FC<{ P: AProyectar; lon: number; lat: number; texto: string; aparece: number; hasta?: number; tam?: number; color?: string; italica?: boolean }> = ({
  P,
  lon,
  lat,
  texto,
  aparece,
  hasta = 99999,
  tam = 40,
  color = HIS.tinta,
  italica = false,
}) => {
  const f = useCurrentFrame();
  const o = cl((f - aparece) / 12) * (1 - cl((f - hasta) / 12));
  if (o <= 0) return null;
  const [x, y] = P(lon, lat);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        opacity: o,
        fontFamily: FUENTE_SERIFA,
        fontWeight: 700,
        fontStyle: italica ? "italic" : "normal",
        fontSize: tam,
        letterSpacing: tam * 0.22,
        color,
        whiteSpace: "nowrap",
        textShadow: color === HIS.tinta ? "0 0 10px rgba(232,220,196,0.9), 0 0 3px rgba(232,220,196,1)" : "0 2px 8px rgba(0,0,0,0.9)",
      }}
    >
      {texto}
    </div>
  );
};

// Coordenadas útiles (lon, lat).
export const LUGAR = {
  york: [-1.08, 53.96],
  bononia: [1.61, 50.73],
  treveris: [6.64, 49.75],
  segusio: [7.03, 45.14],
  milan: [9.19, 45.46],
  verona: [10.99, 45.44],
  roma: [12.48, 41.9],
  sirmium: [19.61, 44.97],
  serdica: [23.32, 42.7],
  nicomedia: [29.92, 40.77],
  bizancio: [28.98, 41.01],
  crisopolis: [29.02, 41.03],
  adrianopolis: [26.56, 41.68],
  nicea: [29.72, 40.43],
  alejandria: [29.92, 31.2],
  antioquia: [36.16, 36.2],
  cartago: [10.32, 36.85],
  atenas: [23.73, 37.98],
} as const;
