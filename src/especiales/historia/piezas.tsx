// Piezas propias del canal de historia (reutilizables en todos los videos).
// Identidad: el HILO DORADO une fechas, rutas y transiciones. Todo se anima por frames.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { FUENTE_SERIFA, FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";

export const HP = {
  noche: "#0D1B2A",
  noche2: "#152A40",
  pergamino: "#E8DCC4",
  pergamino2: "#D6C39E",
  dorado: "#D4AF37",
  doradoClaro: "#F6E08A",
  bronce: "#8F241E",
  ocre: "#6E4F32",
  tinta: "#2E2016",
  acero: "#5E7F96",
  humo: "#3A3634",
};

const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ent = (f: number, a: number, b: number, e = Easing.inOut(Easing.cubic)) => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], { ...CL, easing: e });
export const az = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const useIdLimpio = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");

// ---------- hilo dorado ----------
export type P = [number, number];
// Curva suave por los puntos (Catmull-Rom) muestreada en una polilínea densa.
export const muestrear = (pts: P[], pasos = 10): P[] => {
  if (pts.length < 3) return pts;
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < pasos; k++) {
      const t = k / pasos;
      const t2 = t * t;
      const t3 = t2 * t;
      const c = (a: number, b: number, cc: number, d: number) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
      out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
// Tramo de la polilínea entre dos fracciones de su largo (y el punto final, para la "cabeza" del hilo).
export const tramoDe = (pl: P[], a: number, b: number): { d: string; fin: P; ang: number } => {
  const L: number[] = [0];
  for (let i = 1; i < pl.length; i++) L.push(L[i - 1] + Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]));
  const total = L[L.length - 1] || 1;
  const pos = (s: number): [P, number] => {
    let i = 1;
    while (i < L.length - 1 && L[i] < s) i++;
    const t = (s - L[i - 1]) / Math.max(0.0001, L[i] - L[i - 1]);
    return [[pl[i - 1][0] + (pl[i][0] - pl[i - 1][0]) * t, pl[i - 1][1] + (pl[i][1] - pl[i - 1][1]) * t], i];
  };
  const sa = Math.max(0, Math.min(1, a)) * total;
  const sb = Math.max(0, Math.min(1, b)) * total;
  const [pa, ia] = pos(sa);
  const [pb, ib] = pos(sb);
  let d = `M ${pa[0].toFixed(1)} ${pa[1].toFixed(1)}`;
  for (let i = ia; i < ib; i++) d += ` L ${pl[i][0].toFixed(1)} ${pl[i][1].toFixed(1)}`;
  d += ` L ${pb[0].toFixed(1)} ${pb[1].toFixed(1)}`;
  const prev = pl[Math.max(0, ib - 1)];
  return { d, fin: pb, ang: Math.atan2(pb[1] - prev[1], pb[0] - prev[0]) };
};

// El hilo dorado: luz que se dibuja (progreso 0→1) con estela opcional (desde) y cabeza brillante.
export const HiloDorado: React.FC<{ puntos: P[]; progreso: number; desde?: number; grosor?: number; cabeza?: boolean; op?: number; pasos?: number }> = ({
  puntos,
  progreso,
  desde = 0,
  grosor = 7,
  cabeza = true,
  op = 1,
  pasos = 10,
}) => {
  const f = useCurrentFrame();
  const id = useIdLimpio();
  const pl = React.useMemo(() => muestrear(puntos, pasos), [puntos, pasos]);
  if (progreso <= desde || op <= 0) return null;
  const { d, fin } = tramoDe(pl, desde, progreso);
  const titila = 0.85 + 0.15 * Math.sin(f / 3.1);
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: op }} width={10} height={10}>
      <defs>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={grosor * 1.3} />
        </filter>
        <radialGradient id={`${id}c`}>
          <stop offset="0%" stopColor="#FFFBE6" stopOpacity={1} />
          <stop offset="35%" stopColor={HP.doradoClaro} stopOpacity={0.8} />
          <stop offset="100%" stopColor={HP.dorado} stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={d} stroke={HP.dorado} strokeWidth={grosor * 3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" filter={`url(#${id}b)`} opacity={0.75 * titila} />
      <path d={d} stroke={HP.dorado} strokeWidth={grosor} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke="#FFF4C4" strokeWidth={grosor * 0.38} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {cabeza && progreso < 0.999 ? (
        <g transform={`translate(${fin[0]} ${fin[1]})`}>
          <circle r={grosor * 6} fill={`url(#${id}c)`} opacity={titila} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M 0 ${-grosor * 5} L ${grosor * 0.5} 0 L 0 ${grosor * 5} L ${-grosor * 0.5} 0 Z`} fill="#FFFBE6" opacity={0.85} transform={`rotate(${i * 45 + f * 4})`} />
          ))}
        </g>
      ) : null}
    </svg>
  );
};

// Círculo/óvalo como lista de puntos (para que el hilo "rodee" algo).
export const ovalo = (cx: number, cy: number, rx: number, ry: number, vueltas = 1, desdeAng = -90, n = 28): P[] =>
  Array.from({ length: Math.round(n * vueltas) + 1 }, (_, i) => {
    const a = ((desdeAng + (i / n) * 360) * Math.PI) / 180;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });

// Destello cristalino (marca de fecha o punto del hilo).
export const Destello: React.FC<{ x: number; y: number; en: number; tam?: number }> = ({ x, y, en, tam = 60 }) => {
  const f = useCurrentFrame();
  const t = (f - en) / 18;
  if (t < 0 || t > 1) return null;
  const e = Math.sin(t * Math.PI);
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      {[0, 1].map((i) => (
        <path key={i} d={`M 0 ${-tam} L ${tam * 0.12} 0 L 0 ${tam} L ${-tam * 0.12} 0 Z`} fill="#FFFBE6" opacity={e} transform={`rotate(${i * 90 + t * 40}) scale(${0.4 + e})`} />
      ))}
      <circle r={tam * 0.3 * e} fill="#FFF4C4" opacity={e} />
    </svg>
  );
};

// ---------- textos en pantalla ----------
// Placa discreta de lugar y fecha (arriba, fuera de la zona de subtítulos e interfaz).
export const Placa: React.FC<{ texto: string; aparece: number; hasta?: number; y?: number }> = ({ texto, aparece, hasta = 1e9, y = 300 }) => {
  const f = useCurrentFrame();
  const o = ent(f, aparece, aparece + 12) * (1 - ent(f, hasta, hasta + 12));
  if (o <= 0) return null;
  const linea = ent(f, aparece + 4, aparece + 26);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ position: "relative", padding: "14px 30px 16px", background: "rgba(13,27,42,0.82)", borderTop: `2px solid ${HP.dorado}`, borderBottom: `2px solid ${HP.dorado}`, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 34, letterSpacing: 5, color: HP.pergamino, whiteSpace: "nowrap" }}>
        {texto}
        <div style={{ position: "absolute", left: 0, bottom: -2, height: 2, width: `${linea * 100}%`, background: "#FFF4C4", boxShadow: `0 0 12px ${HP.dorado}` }} />
      </div>
    </div>
  );
};

// Año grande (ancla de escena) con subrayado de hilo dorado.
export const AnioGrande: React.FC<{ texto: string; aparece: number; hasta?: number; y?: number; tam?: number; sub?: string }> = ({ texto, aparece, hasta = 1e9, y = 420, tam = 150, sub }) => {
  const f = useCurrentFrame();
  const o = ent(f, aparece, aparece + 8) * (1 - ent(f, hasta, hasta + 10));
  if (o <= 0) return null;
  const e = ent(f, aparece, aparece + 14, Easing.out(Easing.back(1.6)));
  const l = ent(f, aparece + 6, aparece + 24);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", opacity: o }}>
      <div style={{ display: "inline-block", position: "relative", scale: String(0.7 + 0.3 * e), fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: tam, lineHeight: 1, color: HP.dorado, textShadow: "0 0 30px rgba(212,175,55,0.5), 0 8px 18px rgba(0,0,0,0.6)", letterSpacing: 2 }}>
        {texto}
        <svg style={{ position: "absolute", left: 0, bottom: -26, overflow: "visible" }} width="100%" height={30} viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M 2 6 Q 30 1 55 5 T 98 4" stroke="#FFF4C4" strokeWidth={2.2} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - l} vectorEffect="non-scaling-stroke" style={{ filter: `drop-shadow(0 0 6px ${HP.dorado})` }} />
        </svg>
      </div>
      {sub ? <div style={{ marginTop: 30, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: HP.pergamino, textShadow: "0 4px 12px rgba(0,0,0,0.7)" }}>{sub}</div> : null}
    </div>
  );
};

// Rótulo de dato discreto (pastilla) en coordenadas de pantalla.
export const Etiqueta: React.FC<{ texto: string; x: number; y: number; aparece: number; hasta?: number; tam?: number; color?: string; fondo?: string }> = ({
  texto,
  x,
  y,
  aparece,
  hasta = 1e9,
  tam = 38,
  color = HP.dorado,
  fondo = "rgba(13,27,42,0.88)",
}) => {
  const f = useCurrentFrame();
  const o = ent(f, aparece, aparece + 8) * (1 - ent(f, hasta, hasta + 8));
  if (o <= 0) return null;
  const e = ent(f, aparece, aparece + 12, Easing.out(Easing.back(2)));
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(0.6 + 0.4 * e), opacity: o, padding: `${tam * 0.25}px ${tam * 0.55}px`, borderRadius: 10, background: fondo, border: `3px solid ${color}`, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: tam, color: "#FFFFFF", letterSpacing: 2, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(0,0,0,0.5)" }}>
      {texto}
    </div>
  );
};

// ---------- atmósfera ----------
export const Humo: React.FC<{ x: number; y: number; n?: number; alto?: number; ancho?: number; color?: string; op?: number; vel?: number; semilla?: number }> = ({
  x,
  y,
  n = 10,
  alto = 600,
  ancho = 160,
  color = HP.humo,
  op = 0.7,
  vel = 1,
  semilla = 0,
}) => {
  const f = useCurrentFrame();
  const id = useIdLimpio();
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={color} stopOpacity={0.9} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({ length: n }, (_, i) => {
        const ciclo = 120 / vel;
        const t = (((f + az(i + semilla) * ciclo) % ciclo) + ciclo) % ciclo / ciclo;
        const px = Math.sin(t * 3 + i) * ancho * 0.25 + t * ancho * 0.6 * (az(i * 3 + semilla) - 0.3);
        const py = -t * alto;
        const r = ancho * (0.35 + t * 0.9);
        return <circle key={i} cx={px} cy={py} r={r} fill={`url(#${id})`} opacity={op * Math.sin(Math.PI * Math.min(1, t * 1.2))} />;
      })}
    </svg>
  );
};

export const Fuego: React.FC<{ x: number; y: number; e?: number; semilla?: number; op?: number }> = ({ x, y, e = 1, semilla = 0, op = 1 }) => {
  const f = useCurrentFrame();
  if (op <= 0) return null;
  const lengua = (i: number, h: number, w: number, col: string) => {
    const s = Math.sin((f + semilla * 13) / 3.3 + i * 2.1);
    const s2 = Math.sin((f + semilla * 7) / 2.1 + i);
    const hh = h * (0.85 + 0.15 * s);
    const tip = s2 * w * 0.35;
    return <path key={`${col}${i}`} d={`M ${-w} 0 Q ${-w * 0.9} ${-hh * 0.5} ${tip} ${-hh} Q ${w * 0.9} ${-hh * 0.5} ${w} 0 Z`} fill={col} transform={`translate(${(i - 1) * w * 0.7} 0)`} />;
  };
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: op }} width={1} height={1}>
      <g transform={`scale(${e})`}>
        <ellipse cx={0} cy={-20} rx={90} ry={60} fill="#F2A33A" opacity={0.25 + 0.08 * Math.sin(f / 4)} />
        {[0, 1, 2].map((i) => lengua(i, 120 - Math.abs(i - 1) * 30, 34, "#C8481A"))}
        {[0, 1, 2].map((i) => lengua(i, 80 - Math.abs(i - 1) * 20, 22, "#F2A33A"))}
        {lengua(1, 46, 12, "#FFE08A")}
      </g>
    </svg>
  );
};

export const Brasas: React.FC<{ x: number; y: number; ancho: number; alto: number; n?: number; color?: string; semilla?: number; op?: number }> = ({ x, y, ancho, alto, n = 30, color = "#FFB35A", semilla = 0, op = 1 }) => {
  const f = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: op }} width={1} height={1}>
      {Array.from({ length: n }, (_, i) => {
        const ciclo = 90 + az(i + semilla) * 80;
        const t = ((f + az(i * 7 + semilla) * ciclo) % ciclo) / ciclo;
        const px = az(i * 3 + semilla) * ancho + Math.sin(f / 14 + i) * 24;
        const py = alto - t * alto;
        return <circle key={i} cx={px} cy={py} r={2 + az(i * 5) * 3.5} fill={color} opacity={Math.sin(Math.PI * t) * (0.6 + 0.4 * Math.sin(f / 3 + i))} />;
      })}
    </svg>
  );
};

// Polvo levantado por cascos (nubes bajas que se arrastran).
export const Polvareda: React.FC<{ x: number; y: number; ancho: number; op?: number; color?: string; semilla?: number }> = ({ x, y, ancho, op = 0.6, color = "#B8A07A", semilla = 0 }) => {
  const f = useCurrentFrame();
  const id = useIdLimpio();
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: op }} width={1} height={1}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={color} stopOpacity={0.8} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({ length: 14 }, (_, i) => {
        const t = ((f * 0.6 + az(i + semilla) * 200) % 200) / 200;
        const px = az(i * 2 + semilla) * ancho - t * 140;
        return <ellipse key={i} cx={px} cy={-30 - t * 60} rx={120 + t * 160} ry={60 + t * 70} fill={`url(#${id})`} opacity={Math.sin(Math.PI * t)} />;
      })}
    </svg>
  );
};

// Pasto alto de estepa en primer plano (oscuro, se mece). Coordenadas de pantalla/mundo.
export const PastoAlto: React.FC<{ y: number; x?: number; ancho?: number; alto?: number; color?: string; n?: number; semilla?: number; desenfoque?: number }> = ({
  y,
  x = -200,
  ancho = 1500,
  alto = 260,
  color = "#1A140E",
  n = 70,
  semilla = 0,
  desenfoque = 3,
}) => {
  const f = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", filter: desenfoque ? `blur(${desenfoque}px)` : undefined }} width={1} height={1}>
      <rect x={0} y={0} width={ancho} height={600} fill={color} />
      {Array.from({ length: n }, (_, i) => {
        const bx = az(i + semilla) * ancho;
        const h = alto * (0.5 + az(i * 3 + semilla) * 0.6);
        const viento = Math.sin(f / 22 + i * 0.7) * 22 + 14;
        return <path key={i} d={`M ${bx - 8} 4 Q ${bx + viento * 0.4} ${-h * 0.5} ${bx + viento} ${-h} Q ${bx + viento * 0.3 + 4} ${-h * 0.5} ${bx + 8} 4 Z`} fill={color} />;
      })}
    </svg>
  );
};

// ---------- figuras ----------
// Jinete huno al galope, de perfil (mira a la derecha). Origen: suelo bajo el caballo. Arco compuesto asimétrico.
export const Jinete: React.FC<{ x: number; y: number; e?: number; fase?: number; vel?: number; silueta?: string; tensa?: number; espejo?: boolean; quieto?: boolean; op?: number }> = ({
  x,
  y,
  e = 1,
  fase = 0,
  vel = 1,
  silueta,
  tensa = 0,
  espejo = false,
  quieto = false,
  op = 1,
}) => {
  const f = useCurrentFrame();
  const ph = quieto ? Math.sin(f / 30) * 0.15 : f * 0.42 * vel + fase;
  const col = (c: string) => silueta ?? c;
  const caballo = col("#5A3E28");
  const caballoS = col("#432C1A");
  const crin = col("#1E140C");
  const cuero = col("#7A5A3C");
  const pantalon = col("#3A2E24");
  const piel = col("#B07B57");
  const gorro = col("#5A4030");
  const piel2 = col("#9A7A5A");
  const bob = quieto ? 0 : -Math.abs(Math.sin(ph)) * 10;
  const pata = (hx: number, off: number, delante: boolean) => {
    const a = (quieto ? 4 : Math.sin(ph + off) * 34) * (delante ? 1 : -1) + (delante ? 6 : -8);
    const doblez = quieto ? 6 : Math.max(0, Math.sin(ph + off + (delante ? 1.4 : -1.2))) * 70;
    const r = (g: number) => (g * Math.PI) / 180;
    const kx = hx + Math.sin(r(a)) * 58;
    const ky = -128 + bob + Math.cos(r(a)) * 58;
    const b2 = a + (delante ? doblez : -doblez * 0.8);
    const px = kx + Math.sin(r(b2)) * 62;
    const py = ky + Math.cos(r(b2)) * 62;
    return (
      <g key={hx + off}>
        <path d={`M ${hx} ${-130 + bob} L ${kx} ${ky} L ${px} ${py}`} stroke={caballoS} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x={px - 10} y={py - 6} width={20} height={11} rx={3} fill={crin} transform={`rotate(${-b2 * 0.3} ${px} ${py})`} />
      </g>
    );
  };
  const cola = Math.sin(ph * 1.0) * 12;
  const arcoX = 64;
  const cuerda = 18 + tensa * 52;
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: op }} width={1} height={1}>
      <g transform={`scale(${espejo ? -e : e} ${e})`}>
        {/* patas lejanas */}
        {pata(-78, Math.PI + 0.5, false)}
        {pata(62, Math.PI, true)}
        {/* cola */}
        <path d={`M -112 ${-170 + bob} Q ${-160} ${-150 + bob + cola} ${-176} ${-96 + bob + cola * 1.4} Q ${-150} ${-130 + bob} ${-104} ${-150 + bob} Z`} fill={crin} />
        {/* cuerpo */}
        <path d={`M -116 ${-160 + bob} Q -120 ${-208 + bob} -60 ${-206 + bob} L 50 ${-204 + bob} Q 96 ${-206 + bob} 104 ${-170 + bob} Q 108 ${-128 + bob} 70 ${-120 + bob} L -80 ${-118 + bob} Q -114 ${-122 + bob} -116 ${-160 + bob} Z`} fill={caballo} />
        {/* cuello y cabeza */}
        <path d={`M 60 ${-196 + bob} Q 92 ${-262 + bob} 124 ${-280 + bob} L 140 ${-286 + bob} Q 176 ${-258 + bob} 184 ${-238 + bob} Q 186 ${-226 + bob} 174 ${-224 + bob} L 140 ${-236 + bob} Q 118 ${-210 + bob} 104 ${-172 + bob} Z`} fill={caballo} />
        <path d={`M 120 ${-282 + bob} L 128 ${-304 + bob} L 136 ${-284 + bob} Z`} fill={caballoS} />
        <path d={`M 62 ${-200 + bob} Q 90 ${-262 + bob} 124 ${-282 + bob} Q 100 ${-246 + bob} 80 ${-196 + bob} Z`} fill={crin} />
        {silueta ? null : <circle cx={150} cy={-262 + bob} r={4} fill="#140C08" />}
        {/* silla y manta de fieltro */}
        <path d={`M -48 ${-206 + bob} L 34 ${-206 + bob} L 30 ${-160 + bob} L -44 ${-160 + bob} Z`} fill={col("#8F241E")} />
        {/* jinete */}
        <path d={`M -14 ${-206 + bob} L 10 ${-150 + bob} L 26 ${-128 + bob}`} stroke={pantalon} strokeWidth={20} strokeLinecap="round" fill="none" />
        <path d={`M -36 ${-208 + bob} Q -40 ${-290 + bob} -16 ${-306 + bob} Q 10 ${-312 + bob} 16 ${-290 + bob} L 22 ${-206 + bob} Z`} fill={cuero} />
        <path d={`M -36 ${-226 + bob} L 22 ${-226 + bob}`} stroke={col("#2E2218")} strokeWidth={8} />
        <circle cx={-6} cy={-330 + bob} r={22} fill={piel} />
        <path d={`M -30 ${-336 + bob} Q -28 ${-372 + bob} -6 ${-378 + bob} Q 18 ${-372 + bob} 20 ${-336 + bob} Z`} fill={gorro} />
        <path d={`M -34 ${-334 + bob} Q -6 ${-344 + bob} 24 ${-334 + bob} L 24 ${-324 + bob} Q -6 ${-332 + bob} -34 ${-324 + bob} Z`} fill={piel2} />
        {/* brazos y arco */}
        <path d={`M -4 ${-290 + bob} L ${arcoX - 6} ${-280 + bob}`} stroke={cuero} strokeWidth={13} strokeLinecap="round" />
        <path d={`M -10 ${-288 + bob} L ${arcoX - cuerda + 8} ${-282 + bob}`} stroke={cuero} strokeWidth={12} strokeLinecap="round" />
        <path d={`M ${arcoX} ${-372 + bob} Q ${arcoX + 30} ${-330 + bob} ${arcoX + 6} ${-282 + bob} Q ${arcoX + 22} ${-250 + bob} ${arcoX - 2} ${-232 + bob}`} stroke={col("#3A2818")} strokeWidth={6.5} fill="none" strokeLinecap="round" />
        <path d={`M ${arcoX} ${-372 + bob} L ${arcoX - cuerda} ${-282 + bob} L ${arcoX - 2} ${-232 + bob}`} stroke={silueta ? silueta : "#D9CBAE"} strokeWidth={2} fill="none" />
        {/* patas cercanas */}
        {pata(-64, 0.4, false)}
        {pata(76, 0, true)}
      </g>
    </svg>
  );
};

// Muralla con torres y puerta de dos hojas (apertura 0→1). Origen: base, centro de la puerta.
export const Muralla: React.FC<{ x: number; y: number; ancho?: number; alto?: number; apertura?: number; piedra?: string; e?: number; luz?: number }> = ({
  x,
  y,
  ancho = 900,
  alto = 300,
  apertura = 0,
  piedra = "#8A7A66",
  e = 1,
  luz = 0,
}) => {
  const id = useIdLimpio();
  const sombra = "#5E5244";
  const w2 = ancho / 2;
  const almenas = (x0: number, x1: number, yy: number) =>
    Array.from({ length: Math.floor((x1 - x0) / 36) }, (_, i) => <rect key={`${x0}${i}`} x={x0 + i * 36 + 4} y={yy - 22} width={22} height={24} fill={piedra} stroke={sombra} strokeWidth={2} />);
  const pw = 150;
  const ph = alto * 0.62;
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <defs>
        <pattern id={`${id}p`} width={48} height={28} patternUnits="userSpaceOnUse">
          <rect width={48} height={28} fill={piedra} />
          <path d="M 0 27 L 48 27 M 24 0 L 24 13 M 0 13 L 48 13 M 8 14 L 8 27 M 40 14 L 40 27" stroke={sombra} strokeWidth={2} opacity={0.5} />
        </pattern>
      </defs>
      <g transform={`scale(${e})`}>
        <rect x={-w2} y={-alto} width={ancho} height={alto} fill={`url(#${id}p)`} stroke={sombra} strokeWidth={3} />
        {almenas(-w2, w2, -alto)}
        {[-w2 - 40, -pw / 2 - 110, pw / 2 + 10, w2 - 60].map((tx, i) => (
          <g key={i}>
            <rect x={tx} y={-alto - 90} width={100} height={alto + 90} fill={`url(#${id}p)`} stroke={sombra} strokeWidth={3} />
            {almenas(tx, tx + 100, -alto - 90)}
            <rect x={tx + 40} y={-alto - 50} width={18} height={34} rx={9} fill="#1A1410" />
          </g>
        ))}
        {/* vano de la puerta */}
        <path d={`M ${-pw / 2} 0 L ${-pw / 2} ${-ph + 40} Q 0 ${-ph - 40} ${pw / 2} ${-ph + 40} L ${pw / 2} 0 Z`} fill={luz > 0 ? `rgba(255,214,150,${0.35 + 0.5 * luz})` : "#1A1410"} />
        {/* hojas (se abren hacia adentro: se angostan) */}
        <rect x={-pw / 2} y={-ph + 10} width={(pw / 2) * (1 - apertura * 0.85)} height={ph - 10} fill="#5A3E28" stroke="#2E1F14" strokeWidth={3} />
        <rect x={pw / 2 - (pw / 2) * (1 - apertura * 0.85)} y={-ph + 10} width={(pw / 2) * (1 - apertura * 0.85)} height={ph - 10} fill="#5A3E28" stroke="#2E1F14" strokeWidth={3} />
      </g>
    </svg>
  );
};

// Moneda de oro (sólido) con busto estilizado; `giro` en grados (eje vertical).
export const Solido: React.FC<{ x: number; y: number; r?: number; giro?: number; rot?: number; op?: number }> = ({ x, y, r = 60, giro = 0, rot = 0, op = 1 }) => {
  const id = useIdLimpio();
  const sx = Math.cos((giro * Math.PI) / 180);
  const cara = sx >= 0;
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: op }} width={1} height={1}>
      <defs>
        <radialGradient id={id} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#FFF1A8" />
          <stop offset="55%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#8A6A1E" />
        </radialGradient>
      </defs>
      <g transform={`rotate(${rot}) scale(${Math.max(0.06, Math.abs(sx))} 1)`}>
        <circle r={r} fill={`url(#${id})`} stroke="#7A5A16" strokeWidth={r * 0.06} />
        <circle r={r * 0.84} fill="none" stroke="#A8862A" strokeWidth={r * 0.03} strokeDasharray={`${r * 0.05} ${r * 0.07}`} />
        {cara ? (
          <g fill="#A8862A">
            <path d={`M ${-r * 0.32} ${r * 0.5} Q ${-r * 0.4} ${r * 0.1} ${-r * 0.18} ${-r * 0.05} Q ${-r * 0.3} ${-r * 0.48} ${r * 0.02} ${-r * 0.52} Q ${r * 0.3} ${-r * 0.5} ${r * 0.28} ${-r * 0.2} L ${r * 0.36} ${-r * 0.08} L ${r * 0.24} ${0} Q ${r * 0.34} ${r * 0.2} ${r * 0.4} ${r * 0.5} Z`} opacity={0.8} />
            <path d={`M ${-r * 0.24} ${-r * 0.3} Q 0 ${-r * 0.44} ${r * 0.26} ${-r * 0.3}`} stroke="#FFF1A8" strokeWidth={r * 0.05} fill="none" strokeDasharray={`${r * 0.04} ${r * 0.05}`} />
          </g>
        ) : (
          <path d={`M 0 ${-r * 0.5} L 0 ${r * 0.4} M ${-r * 0.25} ${-r * 0.2} L ${r * 0.25} ${-r * 0.2}`} stroke="#A8862A" strokeWidth={r * 0.09} strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};

// Estandarte de la estepa: asta, cola de caballo (tug) y banderola con nombre. `apagado` 0→1 lo vuelve gris y lo derriba.
export const Estandarte: React.FC<{ x: number; y: number; nombre: string; color: string; aparece: number; apagado?: number; e?: number }> = ({ x, y, nombre, color, aparece, apagado = 0, e = 1 }) => {
  const f = useCurrentFrame();
  const sube = ent(f, aparece, aparece + 16, Easing.out(Easing.back(1.4)));
  if (sube <= 0) return null;
  const gris = (c: string) => (apagado > 0.5 ? "#6A6460" : c);
  const cae = apagado * 70;
  const flamea = Math.sin(f / 6) * 6;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: 1 - apagado * 0.55 }}>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
        <g transform={`scale(${e}) rotate(${cae}) scale(1 ${sube})`}>
          <rect x={-5} y={-300} width={10} height={300} rx={4} fill="#3A2818" />
          <path d="M 0 -310 L -10 -290 L 10 -290 Z" fill={gris(HP.dorado)} />
          <path d={`M 4 -280 Q 50 ${-276 + flamea} 120 ${-266 + flamea * 1.5} L 108 ${-236 + flamea} Q 60 ${-240 + flamea * 0.5} 4 -232 Z`} fill={gris(color)} stroke="#2A1A10" strokeWidth={3} />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M -4 -284 Q ${-14 - i * 2} ${-230 + Math.sin(f / 8 + i) * 5} ${-8 - i * 3} ${-170 + i * 6}`} stroke={gris("#2A1E16")} strokeWidth={4} fill="none" strokeLinecap="round" />
          ))}
        </g>
      </svg>
      <div style={{ position: "absolute", left: 0, top: 18 * e, translate: "-50% 0", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 40 * e, letterSpacing: 3, color: apagado > 0.5 ? "#8A847E" : HP.tinta, whiteSpace: "nowrap", opacity: sube, WebkitTextStroke: `${6 * e}px ${HP.pergamino}`, paintOrder: "stroke fill" }}>{nombre}</div>
    </div>
  );
};

// Pergamino con texto que se escribe (citas breves, apodos, documentos).
export const Documento: React.FC<{ x: number; y: number; w: number; h: number; lineas: string[]; progreso: number; tam?: number; rot?: number }> = ({ x, y, w, h, lineas, progreso, tam = 64, rot = 0 }) => {
  const id = useIdLimpio();
  const total = lineas.join("").length;
  let resto = Math.round(progreso * total);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, rotate: `${rot}deg` }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id={id} cx="50%" cy="45%" r="75%">
            <stop offset="0%" stopColor="#F3E8CE" />
            <stop offset="80%" stopColor="#E2CFA6" />
            <stop offset="100%" stopColor="#B89A68" />
          </radialGradient>
        </defs>
        <path d={`M 18 10 Q ${w / 2} 26 ${w - 18} 6 Q ${w - 2} ${h / 2} ${w - 12} ${h - 10} Q ${w / 2} ${h - 26} 12 ${h - 6} Q 0 ${h / 2} 18 10 Z`} fill={`url(#${id})`} stroke="#8A6A3E" strokeWidth={3} />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={`M ${w * 0.12} ${h * 0.62 + i * 26} L ${w * (0.88 - (i % 3) * 0.08)} ${h * 0.62 + i * 26}`} stroke="#6E4F32" strokeWidth={4} opacity={0.28} strokeLinecap="round" />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.14, textAlign: "center", fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: tam, lineHeight: 1.15, color: "#3A2414", letterSpacing: 3 }}>
        {lineas.map((l, i) => {
          const visibles = Math.max(0, Math.min(l.length, resto));
          resto -= l.length;
          return (
            <div key={i} style={{ height: tam * 1.15 }}>
              {l.slice(0, visibles)}
              <span style={{ opacity: 0 }}>{l.slice(visibles)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Flecha (asta, punta de hierro, plumas). Mira a la derecha.
export const Flecha: React.FC<{ x: number; y: number; ang?: number; e?: number; op?: number }> = ({ x, y, ang = 0, e = 1, op = 1 }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: op }} width={1} height={1}>
    <g transform={`rotate(${ang}) scale(${e})`}>
      <path d="M -120 0 L 20 0" stroke="#6E4F32" strokeWidth={5} strokeLinecap="round" />
      <path d="M 20 -9 L 46 0 L 20 9 Z" fill="#5A5A5E" stroke="#2A2A2E" strokeWidth={2} />
      <path d="M -120 0 L -100 -12 L -84 -12 L -102 0 L -84 12 L -100 12 Z" fill="#8F241E" />
    </g>
  </svg>
);

// Viñeta + grano de grabado antiguo (acabado de toda escena).
export const Acabado: React.FC<{ fuerza?: number; calido?: number }> = ({ fuerza = 1, calido = 0.5 }) => {
  const id = useIdLimpio();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.22 * fuerza }}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={9} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={1080} height={1920} filter={`url(#${id})`} />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 115% 85% at 50% 45%, rgba(0,0,0,0) 55%, rgba(6,10,18,${0.28 * fuerza}) 82%, rgba(6,10,18,${0.6 * fuerza}) 100%)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(255,220,160,${0.06 * calido}) 0%, rgba(0,0,0,0) 40%)` }} />
    </AbsoluteFill>
  );
};

// Barrido rápido de cámara (whip pan): devuelve estilo para el contenedor de la escena.
export const barrido = (f: number, inicio: number, fin: number, dir = 1, entrada = false): React.CSSProperties => {
  const t = entrada ? 1 - ent(f, inicio, fin, Easing.out(Easing.cubic)) : ent(f, inicio, fin, Easing.in(Easing.cubic));
  if (t <= 0) return {};
  return { transform: `translateX(${(entrada ? 1 : -1) * dir * t * 900}px)`, filter: `blur(${t * 26}px)` };
};

export { FUENTE_SERIFA, FUENTE_TEXTO, FUENTE_TITULO };
