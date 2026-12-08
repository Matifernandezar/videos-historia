// Piezas propias del canal de historia "El pasado del pasado" (ilustraciones originales, reutilizables).
// Todo se anima por frames. Las piezas que devuelven <g> van dentro de un <svg>.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { getLength, getPointAtLength } from "@remotion/paths";
import { FUENTE_SERIFA, FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { lerp } from "../jesus-12-30/escenarios";
import { azar } from "../ambiente";

// Paleta del canal (base + acentos por tono). No cambiarla entre videos.
export const HIS = {
  noche: "#0D1B2A",
  noche2: "#16283D",
  noche3: "#22384F",
  pergamino: "#E8DCC4",
  pergaminoOsc: "#C9B48E",
  sepia: "#5A4630",
  tinta: "#3A2A1A",
  dorado: "#D4AF37",
  oro: "#F3D77A",
  oroClaro: "#FFF1C2",
  purpura: "#5C1A4A",
  purpuraClaro: "#8A3A72",
  carmesi: "#8B1E24",
  carmesiClaro: "#B8323A",
  marmol: "#E6E0D4",
  marmolSombra: "#A99F8F",
  piedra: "#8E8270",
  acero: "#4E6A86",
  blanco: "#FFFFFF",
};

export const cl = (v: number) => Math.max(0, Math.min(1, v));

// ---------- el hilo dorado (identidad del canal) ----------
// Trazo de luz dorada que se dibuja entre `desde` y `progreso` (0..1 del largo del camino), con chispa en la punta.
export const HiloDorado: React.FC<{
  d: string;
  progreso: number;
  desde?: number;
  grosor?: number;
  color?: string;
  nucleo?: string;
  opacidad?: number;
  chispa?: boolean;
}> = ({ d, progreso, desde = 0, grosor = 6, color = HIS.dorado, nucleo = HIS.oroClaro, opacidad = 1, chispa = true }) => {
  const frame = useCurrentFrame();
  const largo = React.useMemo(() => getLength(d), [d]);
  const p = cl(progreso);
  const a = Math.min(cl(desde), p);
  if (p <= 0.0005 || opacidad <= 0) return null;
  const tramoLargo = Math.max(0.0001, p - a);
  const dash = { strokeDasharray: `${tramoLargo} 3`, strokeDashoffset: -a };
  const punta = chispa && p < 0.999 ? getPointAtLength(d, largo * p) : null;
  const titila = 0.85 + 0.15 * Math.sin(frame / 2.3);
  return (
    <g opacity={opacidad}>
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={grosor * 5} strokeLinecap="round" strokeLinejoin="round" opacity={0.12} style={dash} />
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={grosor * 2.4} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} style={dash} />
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" style={dash} />
      <path d={d} pathLength={1} fill="none" stroke={nucleo} strokeWidth={grosor * 0.4} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} style={dash} />
      {punta ? (
        <g opacity={titila}>
          <circle cx={punta.x} cy={punta.y} r={grosor * 5} fill={color} opacity={0.18} />
          <circle cx={punta.x} cy={punta.y} r={grosor * 2.4} fill={color} opacity={0.45} />
          <circle cx={punta.x} cy={punta.y} r={grosor * 1.1} fill={nucleo} />
          <path d={`M ${punta.x - grosor * 4} ${punta.y} L ${punta.x + grosor * 4} ${punta.y} M ${punta.x} ${punta.y - grosor * 4} L ${punta.x} ${punta.y + grosor * 4}`} stroke={nucleo} strokeWidth={1.6} opacity={0.8} />
        </g>
      ) : null}
    </g>
  );
};

// Lienzo de pantalla completa para hilos y trazos en coordenadas de pantalla.
export const Lienzo: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
    {children}
  </svg>
);

// Crismón (Ji-Ro): devuelve los trazos por separado para dibujarlos en orden (X y luego P).
export const crismon = (cx: number, cy: number, r: number) => {
  const a = r * 0.78;
  return {
    x1: `M ${cx - a} ${cy - a} L ${cx + a} ${cy + a}`,
    x2: `M ${cx + a} ${cy - a} L ${cx - a} ${cy + a}`,
    ro: `M ${cx} ${cy + r * 1.12} L ${cx} ${cy - r * 1.12} C ${cx + r * 0.78} ${cy - r * 1.12} ${cx + r * 0.78} ${cy - r * 0.28} ${cx} ${cy - r * 0.3}`,
  };
};

// Crismón dibujado por el hilo: p 0..1 recorre X1, X2 y Ro.
export const CrismonHilo: React.FC<{ cx: number; cy: number; r: number; p: number; grosor?: number; color?: string; opacidad?: number }> = ({ cx, cy, r, p, grosor = 8, color, opacidad = 1 }) => {
  const c = crismon(cx, cy, r);
  return (
    <g opacity={opacidad}>
      <HiloDorado d={c.x1} progreso={p * 3} grosor={grosor} color={color} />
      <HiloDorado d={c.x2} progreso={p * 3 - 1} grosor={grosor} color={color} />
      <HiloDorado d={c.ro} progreso={p * 3 - 2} grosor={grosor} color={color} />
    </g>
  );
};

// ---------- textos en pantalla ----------
// Placa discreta (lugar · año) en la franja superior.
export const Placa: React.FC<{ texto: string; aparece: number; hasta?: number; y?: number; tam?: number; color?: string }> = ({ texto, aparece, hasta = 99999, y = 360, tam = 40, color = HIS.dorado }) => {
  const f = useCurrentFrame();
  const o = lerp(f, aparece, aparece + 12, 0, 1) * (1 - lerp(f, hasta, hasta + 12, 0, 1));
  if (o <= 0) return null;
  const abre = lerp(f, aparece, aparece + 18, 0, 1, Easing.out(Easing.cubic));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: o }}>
      <div style={{ width: 90 * abre, height: 3, background: `linear-gradient(90deg, transparent, ${color})` }} />
      <div
        style={{
          fontFamily: FUENTE_TEXTO,
          fontWeight: 800,
          fontSize: tam,
          letterSpacing: tam * 0.16,
          color: HIS.pergamino,
          textShadow: `0 0 18px rgba(0,0,0,0.9), 0 3px 8px rgba(0,0,0,0.8), 0 0 26px ${color}55`,
          whiteSpace: "nowrap",
          padding: "10px 26px",
          background: "rgba(13,27,42,0.62)",
          borderTop: `2px solid ${color}AA`,
          borderBottom: `2px solid ${color}AA`,
        }}
      >
        {texto}
      </div>
      <div style={{ width: 90 * abre, height: 3, background: `linear-gradient(270deg, transparent, ${color})` }} />
    </div>
  );
};

// Título grande (Inter Display Black) con una palabra destacada y subrayado a mano que se dibuja.
export const TituloGrande: React.FC<{ antes?: string; destacado: string; despues?: string; aparece: number; hasta?: number; y?: number; tam?: number; color?: string }> = ({
  antes,
  destacado,
  despues,
  aparece,
  hasta = 99999,
  y = 200,
  tam = 96,
  color = HIS.dorado,
}) => {
  const f = useCurrentFrame();
  const o = lerp(f, aparece, aparece + 10, 0, 1) * (1 - lerp(f, hasta, hasta + 10, 0, 1));
  if (o <= 0) return null;
  const sube = lerp(f, aparece, aparece + 16, 30, 0, Easing.out(Easing.cubic));
  const sub = lerp(f, aparece + 8, aparece + 26, 0, 1);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: y + sube, textAlign: "center", opacity: o, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: tam, lineHeight: 1.02, color: HIS.pergamino, textTransform: "uppercase", textShadow: "0 6px 0 rgba(0,0,0,0.35), 0 0 30px rgba(0,0,0,0.7)" }}>
      {antes ? <span>{antes} </span> : null}
      <span style={{ color, position: "relative", display: "inline-block" }}>
        {destacado}
        <svg width="100%" height={30} viewBox="0 0 100 30" preserveAspectRatio="none" style={{ position: "absolute", left: 0, bottom: -18, overflow: "visible" }}>
          <path d="M 2 18 Q 30 8 55 14 T 98 10" pathLength={1} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ strokeDasharray: `${sub} 2` }} />
        </svg>
      </span>
      {despues ? <span> {despues}</span> : null}
    </div>
  );
};

// Etiqueta pequeña con serifa (nombres en mapas y escenas).
export const Etiqueta: React.FC<{ texto: string; x: number; y: number; aparece: number; hasta?: number; tam?: number; color?: string; fondo?: boolean; ancla?: "centro" | "izq" | "der" }> = ({
  texto,
  x,
  y,
  aparece,
  hasta = 99999,
  tam = 38,
  color = HIS.pergamino,
  fondo = true,
  ancla = "centro",
}) => {
  const f = useCurrentFrame();
  const o = lerp(f, aparece, aparece + 10, 0, 1) * (1 - lerp(f, hasta, hasta + 10, 0, 1));
  if (o <= 0) return null;
  const tx = ancla === "centro" ? "-50%" : ancla === "der" ? "-100%" : "0%";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: `${tx} -50%`,
        opacity: o,
        fontFamily: FUENTE_TEXTO,
        fontWeight: 800,
        fontSize: tam,
        letterSpacing: tam * 0.1,
        color,
        whiteSpace: "nowrap",
        padding: fondo ? `${tam * 0.18}px ${tam * 0.45}px` : 0,
        background: fondo ? "rgba(13,27,42,0.78)" : "transparent",
        borderRadius: 8,
        border: fondo ? `2px solid ${HIS.dorado}88` : "none",
        textShadow: "0 2px 6px rgba(0,0,0,0.9), 0 0 14px rgba(0,0,0,0.6)",
      }}
    >
      {texto}
    </div>
  );
};

// ---------- atmósfera ----------
type TipoParticula = "polvo" | "ceniza" | "chispas" | "vapor" | "oro";
export const Particulas: React.FC<{ tipo?: TipoParticula; n?: number; semilla?: number; x?: number; y?: number; ancho?: number; alto?: number; opacidad?: number }> = ({
  tipo = "polvo",
  n = 40,
  semilla = 1,
  x = 0,
  y = 0,
  ancho = 1080,
  alto = 1920,
  opacidad = 1,
}) => {
  const f = useCurrentFrame();
  const conf = {
    polvo: { vel: -0.35, deriva: 0.25, r: [2, 5], color: "#FFE9B8", op: 0.55 },
    oro: { vel: -0.6, deriva: 0.3, r: [2, 6], color: HIS.oro, op: 0.85 },
    ceniza: { vel: 0.9, deriva: 1.1, r: [2, 5], color: "#B9B2A6", op: 0.5 },
    chispas: { vel: -2.2, deriva: 0.8, r: [1.5, 3.5], color: "#FFB45A", op: 0.9 },
    vapor: { vel: -0.9, deriva: 0.4, r: [60, 170], color: "#F2EEE8", op: 0.1 },
  }[tipo];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", opacity: opacidad, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const s = semilla * 101 + i * 7;
        const r = conf.r[0] + azar(s + 1) * (conf.r[1] - conf.r[0]);
        const vy = conf.vel * (0.6 + azar(s + 2) * 0.8);
        const py = ((((azar(s + 3) * alto + f * vy) % alto) + alto) % alto) + y;
        const px = x + ((azar(s + 4) * ancho + Math.sin(f / 40 + i) * 30 * conf.deriva + f * conf.deriva * 0.4 + ancho) % ancho);
        const tw = tipo === "chispas" || tipo === "oro" ? 0.5 + 0.5 * Math.sin(f / 5 + i * 1.7) : 1;
        return <circle key={i} cx={px} cy={py} r={r} fill={conf.color} opacity={conf.op * tw} style={tipo === "vapor" ? { filter: "blur(30px)" } : undefined} />;
      })}
    </svg>
  );
};

// Rayos de luz volumétricos desde arriba.
export const Rayos: React.FC<{ x: number; y: number; n?: number; largo?: number; apertura?: number; color?: string; fuerza?: number; angulo?: number }> = ({ x, y, n = 7, largo = 1700, apertura = 46, color = "#FFE6A8", fuerza = 1, angulo = 90 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none", mixBlendMode: "screen", overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const a = ((angulo - apertura / 2 + (apertura * i) / Math.max(1, n - 1) + Math.sin(f / 50 + i) * 1.5) * Math.PI) / 180;
        const w = 0.035 + azar(i * 9) * 0.03;
        return (
          <path
            key={i}
            d={`M ${x} ${y} L ${x + Math.cos(a - w) * largo} ${y + Math.sin(a - w) * largo} L ${x + Math.cos(a + w) * largo} ${y + Math.sin(a + w) * largo} Z`}
            fill={color}
            opacity={(0.07 + 0.05 * Math.sin(f / 30 + i * 2)) * fuerza}
            style={{ filter: "blur(6px)" }}
          />
        );
      })}
    </svg>
  );
};

// Viñeta y grano de fresco (acabado común de todas las escenas del canal).
export const Acabado: React.FC<{ tinte?: string; fuerza?: number }> = ({ tinte = "rgba(13,27,42,0.55)", fuerza = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 115% 85% at 50% 45%, rgba(0,0,0,0) 55%, ${tinte} 100%)`, opacity: fuerza }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.16 * fuerza }}>
      <filter id="grano-historia">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width={1080} height={1920} filter="url(#grano-historia)" />
    </svg>
  </AbsoluteFill>
);

// ---------- arquitectura ----------
// Columna de mármol estriada (base en y). `desenfoque` para primer plano.
export const Columna: React.FC<{ x: number; y: number; alto: number; ancho?: number; tono?: number; desenfoque?: number; luz?: string }> = ({ x, y, alto, ancho = 120, tono = 0, desenfoque = 0, luz = "#FFE6B0" }) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const base = tono < 0 ? "#3A3A44" : "#D9D2C4";
  const sombra = tono < 0 ? "#1A1A22" : "#8E8576";
  return (
    <svg width={ancho * 1.5} height={alto + 40} viewBox={`${-ancho * 0.75} ${-alto - 20} ${ancho * 1.5} ${alto + 40}`} style={{ position: "absolute", left: x - ancho * 0.75, top: y - alto - 20, overflow: "visible", filter: desenfoque ? `blur(${desenfoque}px)` : undefined }}>
      <defs>
        <linearGradient id={`col${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor={sombra} />
          <stop offset="0.35" stopColor={base} />
          <stop offset="0.55" stopColor={luz} stopOpacity={tono < 0 ? 0.25 : 0.9} />
          <stop offset="1" stopColor={sombra} />
        </linearGradient>
      </defs>
      <rect x={-ancho / 2} y={-alto} width={ancho} height={alto} fill={`url(#col${uid})`} />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={-ancho / 2 + (ancho * (i + 1)) / 7} y1={-alto + 30} x2={-ancho / 2 + (ancho * (i + 1)) / 7} y2={-30} stroke={sombra} strokeWidth={3} opacity={0.45} />
      ))}
      <rect x={-ancho * 0.68} y={-alto - 16} width={ancho * 1.36} height={34} rx={6} fill={`url(#col${uid})`} />
      <rect x={-ancho * 0.6} y={-alto + 14} width={ancho * 1.2} height={18} rx={6} fill={`url(#col${uid})`} />
      <rect x={-ancho * 0.66} y={-24} width={ancho * 1.32} height={30} rx={4} fill={`url(#col${uid})`} />
    </svg>
  );
};

// Muralla con torres: contorno (para que lo dibuje el hilo) y relleno que sube.
export const murallaContorno = (x: number, y: number, w: number, h: number, torres = 5) => {
  const paso = w / (torres - 1);
  let d = `M ${x} ${y}`;
  for (let i = 0; i < torres; i++) {
    const cx = x + i * paso;
    const tw = Math.min(90, paso * 0.32);
    const th = h * 1.45;
    if (i > 0) d += ` L ${cx - tw / 2} ${y - h}`;
    d += ` L ${cx - tw / 2} ${y - th} L ${cx - tw / 4} ${y - th} L ${cx - tw / 4} ${y - th - 18} L ${cx + tw / 4} ${y - th - 18} L ${cx + tw / 4} ${y - th} L ${cx + tw / 2} ${y - th} L ${cx + tw / 2} ${y - h}`;
  }
  d += ` L ${x + w} ${y}`;
  return d;
};

export const Muralla: React.FC<{ x: number; y: number; w: number; h: number; torres?: number; sube?: number; color?: string; sombra?: string }> = ({ x, y, w, h, torres = 5, sube = 1, color = "#B9A98C", sombra = "#7E6E58" }) => {
  const paso = w / (torres - 1);
  const tw = Math.min(90, paso * 0.32);
  const k = cl(sube);
  return (
    <g>
      <rect x={x} y={y - h * k} width={w} height={h * k} fill={color} />
      {Array.from({ length: Math.floor(w / 26) }, (_, i) => (i % 2 === 0 ? <rect key={i} x={x + i * 26} y={y - h * k - 16} width={16} height={16} fill={color} /> : null))}
      {Array.from({ length: 4 }, (_, j) => (
        <line key={j} x1={x} y1={y - (h * k * (j + 1)) / 5} x2={x + w} y2={y - (h * k * (j + 1)) / 5} stroke={sombra} strokeWidth={2} opacity={0.4} />
      ))}
      {Array.from({ length: torres }, (_, i) => {
        const cx = x + i * paso;
        const th = h * 1.45 * k;
        return (
          <g key={i}>
            <rect x={cx - tw / 2} y={y - th} width={tw} height={th} fill={color} stroke={sombra} strokeWidth={2} />
            <rect x={cx - tw / 2} y={y - th} width={tw * 0.35} height={th} fill={sombra} opacity={0.35} />
            {[0, 1, 2].map((m) => (
              <rect key={m} x={cx - tw / 2 + m * (tw / 2.5)} y={y - th - 14} width={tw / 5} height={14} fill={color} />
            ))}
            <rect x={cx - 6} y={y - th * 0.7} width={12} height={22} rx={6} fill="#2A2018" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- ejército ----------
// Escudo ovalado tardorromano (con crismón pintado opcional, `pintado` 0..1).
export const Escudo: React.FC<{ cx: number; cy: number; rx: number; ry?: number; color?: string; borde?: string; pintado?: number; simbolo?: string }> = ({
  cx,
  cy,
  rx,
  ry,
  color = HIS.carmesi,
  borde = "#C9A24A",
  pintado = 0,
  simbolo = HIS.oroClaro,
}) => {
  const RY = ry ?? rx * 1.35;
  const c = crismon(cx, cy, Math.min(rx, RY) * 0.62);
  const p = cl(pintado);
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={RY} fill={color} stroke={borde} strokeWidth={Math.max(2, rx * 0.09)} />
      <ellipse cx={cx - rx * 0.25} cy={cy - RY * 0.3} rx={rx * 0.5} ry={RY * 0.4} fill="#FFFFFF" opacity={0.08} />
      {p > 0 ? (
        <g stroke={simbolo} strokeWidth={Math.max(2, rx * 0.13)} strokeLinecap="round" fill="none">
          <path d={c.x1} pathLength={1} style={{ strokeDasharray: `${cl(p * 3)} 2` }} />
          <path d={c.x2} pathLength={1} style={{ strokeDasharray: `${cl(p * 3 - 1)} 2` }} />
          <path d={c.ro} pathLength={1} style={{ strokeDasharray: `${cl(p * 3 - 2)} 2` }} />
        </g>
      ) : (
        <circle cx={cx} cy={cy} r={rx * 0.16} fill={borde} />
      )}
    </g>
  );
};

// Soldado de frente en silueta (para filas de fondo): casco de cresta lisa, escudo oval y lanza.
export const Soldado: React.FC<{ x: number; y: number; e?: number; color?: string; escudo?: string; crismonP?: number; lanza?: number; tono?: string }> = ({
  x,
  y,
  e = 1,
  color = "#2A2A33",
  escudo = HIS.carmesi,
  crismonP = 0,
  lanza = 0,
  tono = "#4A4A55",
}) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <line x1={34} y1={-250 - lanza * 40} x2={34} y2={10} stroke="#6E5235" strokeWidth={6} />
    <path d={`M 28 ${-250 - lanza * 40} L 34 ${-290 - lanza * 40} L 40 ${-250 - lanza * 40} Z`} fill="#B8B4AA" />
    <rect x={-30} y={-170} width={60} height={110} rx={18} fill={tono} />
    <rect x={-24} y={-60} width={20} height={64} fill={color} />
    <rect x={4} y={-60} width={20} height={64} fill={color} />
    <circle cx={0} cy={-196} r={26} fill="#B98260" />
    <path d="M -30 -196 Q -30 -232 0 -234 Q 30 -232 30 -196 L 24 -200 Q 0 -212 -24 -200 Z" fill="#9C988E" stroke="#5E5A52" strokeWidth={2} />
    <path d="M 0 -234 L 0 -204" stroke="#5E5A52" strokeWidth={4} />
    <Escudo cx={-6} cy={-110} rx={46} ry={66} color={escudo} pintado={crismonP} />
  </g>
);

// Estandarte (vexillum) o lábaro (con crismón arriba). `alza` 0..1 lo levanta.
export const Estandarte: React.FC<{ x: number; y: number; alto?: number; alza?: number; color?: string; labaro?: boolean; semilla?: number }> = ({ x, y, alto = 520, alza = 1, color = HIS.carmesi, labaro = false, semilla = 0 }) => {
  const f = useCurrentFrame();
  const sy = y + (1 - cl(alza)) * alto * 0.6;
  const ola = (k: number) => Math.sin(f / 7 + semilla + k) * 10;
  const top = sy - alto;
  return (
    <g>
      <line x1={x} y1={sy} x2={x} y2={top} stroke="#6E4E2E" strokeWidth={9} />
      <line x1={x - 80} y1={top + 40} x2={x + 80} y2={top + 40} stroke="#C9A24A" strokeWidth={8} />
      <path
        d={`M ${x - 76} ${top + 44} L ${x + 76} ${top + 44} L ${x + 76 + ola(1)} ${top + 200} Q ${x + ola(2)} ${top + 214} ${x - 76 + ola(3)} ${top + 200} Z`}
        fill={color}
        stroke="#C9A24A"
        strokeWidth={4}
      />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={x - 70 + i * 17.5 + ola(i) * 0.5} y1={top + 202} x2={x - 70 + i * 17.5 + ola(i)} y2={top + 228} stroke="#C9A24A" strokeWidth={3} />
      ))}
      {labaro ? (
        <g>
          <circle cx={x} cy={top - 10} r={44} fill="none" stroke={HIS.dorado} strokeWidth={7} />
          <g stroke={HIS.oro} strokeWidth={7} strokeLinecap="round" fill="none">
            <path d={crismon(x, top - 10, 28).x1} />
            <path d={crismon(x, top - 10, 28).x2} />
            <path d={crismon(x, top - 10, 28).ro} />
          </g>
        </g>
      ) : (
        <path d={`M ${x - 18} ${top} L ${x} ${top - 46} L ${x + 18} ${top} Z`} fill="#C9A24A" />
      )}
    </g>
  );
};

// Jinete al galope (perfil hacia la derecha). `fase` en ciclos; tamaño base ≈ 300×300 (patas en y=0).
export const Jinete: React.FC<{ x: number; y: number; e?: number; fase: number; caballo?: string; capa?: string; escudo?: string; crismonP?: number; silueta?: boolean }> = ({
  x,
  y,
  e = 1,
  fase,
  caballo = "#5A3E2A",
  capa = HIS.carmesi,
  escudo = "#E8DCC4",
  crismonP = 1,
  silueta = false,
}) => {
  const a = fase * Math.PI * 2;
  const bob = Math.sin(a * 2) * 8;
  const pata = (bx: number, by: number, desf: number, largo1: number, largo2: number) => {
    const s = Math.sin(a + desf);
    const a1 = (s * 38 * Math.PI) / 180;
    const a2 = a1 + ((Math.max(0, Math.cos(a + desf)) * 60 + 6) * Math.PI) / 180;
    const kx = bx + Math.sin(a1) * largo1;
    const ky = by + Math.cos(a1) * largo1;
    const hx = kx + Math.sin(a2) * largo2 * (desf > 2 ? -1 : 1) * 0.3 + Math.sin(a1) * largo2 * 0.7;
    const hy = ky + Math.cos(a2) * largo2;
    return `M ${bx} ${by} L ${kx} ${ky} L ${hx} ${hy}`;
  };
  const cab = silueta ? "#1B1820" : caballo;
  const osc = silueta ? "#141218" : "#3A281A";
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${e})`}>
      <g stroke={osc} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={pata(-80, -150, 0, 70, 70)} />
        <path d={pata(70, -150, 1.6, 70, 70)} />
      </g>
      <path d={`M -150 -170 Q -190 -150 -${200 + Math.sin(a) * 10} -100 Q -170 -150 -130 -150 Z`} fill={osc} />
      <ellipse cx={-5} cy={-180} rx={125} ry={52} fill={cab} />
      <path d="M 80 -210 Q 120 -290 150 -300 L 190 -270 Q 200 -250 180 -240 L 140 -235 Q 120 -190 100 -160 Z" fill={cab} />
      <path d="M 92 -232 Q 110 -282 146 -298" stroke={osc} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M 160 -300 L 168 -322 L 176 -298 Z" fill={cab} />
      <g stroke={cab} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={pata(-70, -150, 3.4, 72, 72)} />
        <path d={pata(80, -150, 5.0, 72, 72)} />
      </g>
      <rect x={-50} y={-238} width={84} height={22} rx={6} fill={capa} opacity={0.9} />
      <path d={`M -10 -250 Q -${70 + Math.sin(a) * 12} -230 -${110 + Math.sin(a * 2) * 14} -190 L -40 -220 Z`} fill={capa} />
      <rect x={-18} y={-318} width={40} height={84} rx={12} fill={silueta ? "#1B1820" : "#8A8F96"} />
      <path d="M 14 -300 L 70 -270" stroke={silueta ? "#1B1820" : "#C8B496"} strokeWidth={14} strokeLinecap="round" />
      <line x1={40} y1={-330} x2={210} y2={-250} stroke="#6E5235" strokeWidth={6} />
      <path d="M 210 -250 L 238 -240 L 212 -238 Z" fill="#C8C4BA" />
      <circle cx={2} cy={-334} r={20} fill={silueta ? "#1B1820" : "#B98260"} />
      <path d="M -20 -334 Q -20 -362 2 -364 Q 24 -362 24 -334 L 18 -338 Q 2 -346 -14 -338 Z" fill={silueta ? "#1B1820" : "#A8A49A"} />
      <Escudo cx={-14} cy={-262} rx={34} ry={46} color={silueta ? "#24222B" : escudo === "#E8DCC4" ? HIS.purpura : escudo} pintado={silueta ? 0 : crismonP} />
    </g>
  );
};

// ---------- documentos ----------
// Pergamino que se desenrolla hacia los costados (centro en cx). `apertura` 0..1.
export const Rollo: React.FC<{ cx: number; y: number; w: number; h: number; apertura: number; children?: React.ReactNode; color?: string }> = ({ cx, y, w, h, apertura, children, color = HIS.pergamino }) => {
  const a = cl(apertura);
  const ancho = Math.max(4, w * a);
  return (
    <div style={{ position: "absolute", left: cx - ancho / 2 - 30, top: y, width: ancho + 60, height: h, opacity: cl(apertura / 0.06), transform: `translateY(${(1 - cl(apertura / 0.25)) * 40}px)` }}>
      <div style={{ position: "absolute", left: 30, top: 10, width: ancho, height: h - 20, overflow: "hidden", background: `linear-gradient(180deg, ${color}, #D9C9A6)`, boxShadow: "0 20px 50px rgba(0,0,0,0.55), inset 0 0 40px rgba(120,90,40,0.35)" }}>
        <div style={{ position: "absolute", left: (ancho - w) / 2, top: 0, width: w, height: h - 20 }}>{children}</div>
      </div>
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: i === 0 ? 0 : ancho + 30,
            top: 0,
            width: 30,
            height: h,
            borderRadius: 15,
            background: "linear-gradient(90deg, #8E7550, #E2D2AE 45%, #8E7550)",
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
          }}
        />
      ))}
    </div>
  );
};

// Renglones manuscritos que se escriben (dentro de un documento).
export const Escritura: React.FC<{ x: number; y: number; ancho: number; n: number; paso?: number; progreso: number; color?: string }> = ({ x, y, ancho, n, paso = 34, progreso, color = "#5A4630" }) => (
  <svg width={ancho + 20} height={n * paso + 20} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
    {Array.from({ length: n }, (_, i) => {
      const p = cl(progreso * n - i);
      const largo = ancho * (i === n - 1 ? 0.55 : 0.85 + azar(i * 3) * 0.15);
      let d = `M 0 ${i * paso + 10}`;
      for (let k = 0; k < 24; k++) d += ` L ${((k + 1) * largo) / 24} ${i * paso + 10 + Math.sin(k * 2.3 + i) * 3}`;
      return <path key={i} d={d} pathLength={1} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75} style={{ strokeDasharray: `${p} 2` }} />;
    })}
  </svg>
);

// Sello de oro que se estampa (escala de 1.6 a 1 con golpe).
export const Sello: React.FC<{ x: number; y: number; r?: number; golpe: number; color?: string; texto?: string }> = ({ x, y, r = 70, golpe, color = HIS.dorado, texto = "" }) => {
  const f = useCurrentFrame();
  if (f < golpe - 8) return null;
  const k = lerp(f, golpe - 8, golpe, 1.8, 1, Easing.in(Easing.cubic));
  const o = lerp(f, golpe - 8, golpe - 3, 0, 1);
  const onda = lerp(f, golpe, golpe + 16, 0, 1);
  return (
    <svg width={r * 6} height={r * 6} style={{ position: "absolute", left: x - r * 3, top: y - r * 3, overflow: "visible" }}>
      <circle cx={r * 3} cy={r * 3} r={r * (1 + onda * 1.4)} fill="none" stroke={color} strokeWidth={4} opacity={(1 - onda) * 0.8} />
      <g transform={`translate(${r * 3} ${r * 3}) scale(${k})`} opacity={o}>
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <circle key={i} cx={Math.cos(a) * r * 0.98} cy={Math.sin(a) * r * 0.98} r={r * 0.16} fill={color} />;
        })}
        <circle r={r} fill={color} stroke="#8A6A1E" strokeWidth={4} />
        <circle r={r * 0.78} fill="none" stroke="#8A6A1E" strokeWidth={3} />
        <g stroke="#7A5A16" strokeWidth={r * 0.1} strokeLinecap="round" fill="none">
          <path d={crismon(0, 0, r * 0.45).x1} />
          <path d={crismon(0, 0, r * 0.45).x2} />
          <path d={crismon(0, 0, r * 0.45).ro} />
        </g>
        {texto ? (
          <text y={r * 0.95} textAnchor="middle" fontFamily={FUENTE_SERIFA} fontSize={r * 0.2} fill="#7A5A16">
            {texto}
          </text>
        ) : null}
      </g>
    </svg>
  );
};

// ---------- moneda ----------
// Sólido de oro (anverso con busto de perfil y diadema). `giro` en vueltas (0 = de frente).
export const Solido: React.FC<{ cx: number; cy: number; r: number; giro?: number; brillo?: number }> = ({ cx, cy, r, giro = 0, brillo = 0.5 }) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const ang = giro * Math.PI * 2;
  const sx = Math.cos(ang);
  const frente = sx >= 0;
  const espesor = r * 0.07;
  return (
    <svg width={r * 3} height={r * 3} style={{ position: "absolute", left: cx - r * 1.5, top: cy - r * 1.5, overflow: "visible" }}>
      <defs>
        <radialGradient id={`oro${uid}`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#FFF4C4" />
          <stop offset="0.45" stopColor="#E8C252" />
          <stop offset="1" stopColor="#9A7420" />
        </radialGradient>
        <path id={`ley${uid}`} d={`M ${-r * 0.8} 0 A ${r * 0.8} ${r * 0.8} 0 1 1 ${r * 0.8} 0`} />
      </defs>
      <g transform={`translate(${r * 1.5} ${r * 1.5})`}>
        <ellipse cx={espesor * Math.sign(sx || 1) * Math.sqrt(1 - sx * sx)} cy={0} rx={Math.max(2, Math.abs(sx) * r)} ry={r} fill="#8A6418" />
        <g transform={`scale(${Math.max(0.02, Math.abs(sx))} 1)`}>
          <circle r={r} fill={`url(#oro${uid})`} stroke="#B8902C" strokeWidth={r * 0.04} />
          {Array.from({ length: 60 }, (_, i) => {
            const a = (i / 60) * Math.PI * 2;
            return <circle key={i} cx={Math.cos(a) * r * 0.92} cy={Math.sin(a) * r * 0.92} r={r * 0.018} fill="#A8801E" />;
          })}
          {frente ? (
            <g>
              <text fontFamily={FUENTE_SERIFA} fontSize={r * 0.14} fill="#8A6418" letterSpacing={r * 0.02}>
                <textPath href={`#ley${uid}`} startOffset="50%" textAnchor="middle">
                  CONSTANTINVS P F AVG
                </textPath>
              </text>
              {/* busto de perfil hacia la derecha, con diadema */}
              <path
                d={`M ${-r * 0.35} ${r * 0.62} Q ${-r * 0.42} ${r * 0.3} ${-r * 0.3} ${r * 0.12} Q ${-r * 0.42} ${-r * 0.1} ${-r * 0.3} ${-r * 0.38} Q ${-r * 0.1} ${-r * 0.6} ${r * 0.16} ${-r * 0.48} Q ${r * 0.28} ${-r * 0.36} ${r * 0.26} ${-r * 0.2} L ${r * 0.36} ${-r * 0.02} L ${r * 0.27} ${r * 0.02} Q ${r * 0.3} ${r * 0.12} ${r * 0.24} ${r * 0.16} Q ${r * 0.24} ${r * 0.26} ${r * 0.1} ${r * 0.28} L ${r * 0.06} ${r * 0.4} Q ${r * 0.3} ${r * 0.5} ${r * 0.4} ${r * 0.62} Z`}
                fill="#D9B040"
                stroke="#8A6418"
                strokeWidth={r * 0.025}
              />
              <path d={`M ${-r * 0.34} ${-r * 0.2} Q ${-r * 0.05} ${-r * 0.32} ${r * 0.2} ${-r * 0.3}`} stroke="#FFF0B0" strokeWidth={r * 0.05} fill="none" strokeDasharray={`${r * 0.03} ${r * 0.035}`} />
              <path d={`M ${-r * 0.36} ${-r * 0.18} L ${-r * 0.48} ${-r * 0.04} M ${-r * 0.36} ${-r * 0.16} L ${-r * 0.44} ${r * 0.02}`} stroke="#8A6418" strokeWidth={r * 0.025} />
              <circle cx={r * 0.12} cy={-r * 0.14} r={r * 0.025} fill="#8A6418" />
            </g>
          ) : (
            <g stroke="#8A6418" strokeWidth={r * 0.06} strokeLinecap="round" fill="none">
              <path d={crismon(0, -r * 0.05, r * 0.4).x1} />
              <path d={crismon(0, -r * 0.05, r * 0.4).x2} />
              <path d={crismon(0, -r * 0.05, r * 0.4).ro} />
            </g>
          )}
          <ellipse cx={-r * 0.3} cy={-r * 0.45} rx={r * 0.5} ry={r * 0.22} fill="#FFFFFF" opacity={0.18 + 0.25 * brillo} transform="rotate(-30)" />
        </g>
      </g>
    </svg>
  );
};

// ---------- estatua colosal ----------
// Cabeza colosal de mármol (ilustración propia inspirada en el fragmento de los Museos Capitolinos):
// ojos grandes que miran hacia arriba, flequillo corto, mandíbula ancha. `sombra` 0..1 oscurece un lado; `rojo` tiñe el borde.
export const CabezaColosal: React.FC<{ x: number; y: number; e?: number; luz?: number; sombra?: number; rojo?: number; brilloOjos?: number }> = ({ x, y, e = 1, luz = 1, sombra = 0.35, rojo = 0, brilloOjos = 0 }) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const m1 = "#EFE9DD";
  const m2 = "#BDB3A2";
  const m3 = "#8C8273";
  return (
    <svg width={900} height={1200} viewBox="-450 -600 900 1200" style={{ position: "absolute", left: x - 450 * e, top: y - 600 * e, width: 900 * e, height: 1200 * e, overflow: "visible" }}>
      <defs>
        <radialGradient id={`mar${uid}`} cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor={m1} />
          <stop offset="0.6" stopColor={m2} />
          <stop offset="1" stopColor={m3} />
        </radialGradient>
        <linearGradient id={`som${uid}`} x1="0" x2="1">
          <stop offset="0" stopColor="#000000" stopOpacity={0} />
          <stop offset="0.5" stopColor="#000000" stopOpacity={0.1} />
          <stop offset="1" stopColor="#05070C" stopOpacity={0.85} />
        </linearGradient>
        <linearGradient id={`roj${uid}`} x1="1" x2="0">
          <stop offset="0" stopColor={HIS.carmesiClaro} stopOpacity={0.9} />
          <stop offset="0.35" stopColor={HIS.carmesi} stopOpacity={0} />
        </linearGradient>
        <clipPath id={`cab${uid}`}>
          <path d="M -250 -260 Q -262 -470 0 -486 Q 262 -470 250 -260 L 262 -40 Q 270 120 230 230 Q 180 380 0 420 Q -180 380 -230 230 Q -270 120 -262 -40 Z" />
        </clipPath>
      </defs>
      <g opacity={luz}>
        {/* cuello partido */}
        <path d="M -170 330 L -190 560 L 190 560 L 170 330 Z" fill={m3} />
        <path d="M -190 560 L -140 536 L -90 566 L -30 532 L 30 568 L 90 530 L 150 562 L 190 540 L 190 560 Z" fill="#5E564A" />
        {/* orejas */}
        <path d="M -262 -60 Q -320 -70 -318 20 Q -312 110 -250 120 Z" fill={m2} stroke={m3} strokeWidth={4} />
        <path d="M 262 -60 Q 320 -70 318 20 Q 312 110 250 120 Z" fill={m2} stroke={m3} strokeWidth={4} />
        {/* cara */}
        <path d="M -250 -260 Q -262 -470 0 -486 Q 262 -470 250 -260 L 262 -40 Q 270 120 230 230 Q 180 380 0 420 Q -180 380 -230 230 Q -270 120 -262 -40 Z" fill={`url(#mar${uid})`} stroke={m3} strokeWidth={5} />
        <g clipPath={`url(#cab${uid})`}>
          {/* flequillo en mechones cortos */}
          <path d="M -270 -250 Q -250 -500 0 -510 Q 250 -500 270 -250 L 236 -236 Q 220 -300 180 -300 L 170 -250 Q 130 -300 90 -296 L 70 -244 Q 30 -300 -10 -296 L -30 -242 Q -70 -300 -110 -294 L -128 -244 Q -170 -300 -200 -290 L -220 -236 Z" fill="#CFC6B6" stroke={m3} strokeWidth={4} />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M ${-200 + i * 48} -${410 - (i % 2) * 20} Q ${-190 + i * 48} -340 ${-196 + i * 48} -290`} stroke={m3} strokeWidth={4} fill="none" opacity={0.7} />
          ))}
          {/* volumen: cuencas, pómulos y surcos */}
          {[-1, 1].map((s) => (
            <g key={`v${s}`}>
              <ellipse cx={s * 122} cy={-110} rx={96} ry={62} fill={m3} opacity={0.35} />
              <path d={`M ${s * 220} -20 Q ${s * 170} 60 ${s * 190} 160`} stroke={m3} strokeWidth={14} fill="none" opacity={0.25} strokeLinecap="round" />
              <path d={`M ${s * 52} 96 Q ${s * 96} 150 ${s * 92} 196`} stroke={m3} strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
            </g>
          ))}
          <ellipse cx={-80} cy={-330} rx={120} ry={60} fill="#FFFFFF" opacity={0.18} />
          {/* cejas y párpados */}
          <path d="M -210 -150 Q -120 -200 -40 -160" stroke={m3} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M 210 -150 Q 120 -200 40 -160" stroke={m3} strokeWidth={10} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => (
            <g key={s}>
              <path d={`M ${s * 200} -90 Q ${s * 125} -160 ${s * 45} -100 Q ${s * 125} -50 ${s * 200} -90 Z`} fill="#F4F0E8" stroke={m3} strokeWidth={5} />
              {/* iris tallado mirando hacia arriba */}
              <circle cx={s * 118} cy={-118} r={30} fill="none" stroke={m3} strokeWidth={6} />
              <path d={`M ${s * 118 - 12} -128 Q ${s * 118} -140 ${s * 118 + 12} -128`} stroke={m3} strokeWidth={6} fill="none" />
              <circle cx={s * 118} cy={-118} r={34} fill={HIS.oro} opacity={brilloOjos * 0.55} />
              <path d={`M ${s * 205} -98 Q ${s * 125} -175 ${s * 40} -104`} stroke={m3} strokeWidth={5} fill="none" opacity={0.7} />
            </g>
          ))}
          {/* nariz larga */}
          <path d="M -20 -110 L -34 70 Q -40 100 -8 110 L 30 104 Q 48 92 34 64 L 22 -110" fill={m1} stroke={m3} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -46 96 Q -20 120 0 112 Q 22 120 46 96" stroke={m3} strokeWidth={5} fill="none" />
          {/* boca cerrada y mentón */}
          <path d="M -90 200 Q -40 186 0 194 Q 40 186 90 200" stroke={m3} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M -70 214 Q 0 240 70 214" stroke={m2} strokeWidth={5} fill="none" />
          <path d="M -60 320 Q 0 350 60 320" stroke={m3} strokeWidth={5} fill="none" opacity={0.6} />
          {/* grietas y desgaste */}
          <path d="M 140 -420 L 120 -330 L 150 -260 L 130 -200" stroke="#6E665A" strokeWidth={3} fill="none" opacity={0.6} />
          <path d="M -230 120 L -180 150 L -170 230" stroke="#6E665A" strokeWidth={3} fill="none" opacity={0.5} />
          <rect x={-300} y={-520} width={600} height={960} fill={`url(#som${uid})`} opacity={sombra} />
          <rect x={-300} y={-520} width={600} height={960} fill={`url(#roj${uid})`} opacity={rojo} style={{ mixBlendMode: "screen" }} />
        </g>
      </g>
    </svg>
  );
};

// ---------- línea de tiempo ----------
export type Hito = { anio: number; texto: string; aparece: number; color?: string; arriba?: boolean };
export const LineaDeTiempo: React.FC<{ x: number; y: number; ancho: number; desde: number; hasta: number; hitos: Hito[]; progreso: number; marcas?: number[] }> = ({ x, y, ancho, desde, hasta, hitos, progreso, marcas = [] }) => {
  const f = useCurrentFrame();
  const px = (a: number) => x + ((a - desde) / (hasta - desde)) * ancho;
  const d = `M ${x} ${y} L ${x + ancho} ${y}`;
  return (
    <>
      <Lienzo>
        <line x1={x} y1={y} x2={x + ancho} y2={y} stroke={HIS.pergamino} strokeWidth={3} opacity={0.25} />
        {marcas.map((m) => (
          <line key={m} x1={px(m)} y1={y - 12} x2={px(m)} y2={y + 12} stroke={HIS.pergamino} strokeWidth={3} opacity={0.35} />
        ))}
        <HiloDorado d={d} progreso={progreso} grosor={6} />
        {hitos.map((h) => {
          const o = lerp(f, h.aparece, h.aparece + 10, 0, 1);
          const r = lerp(f, h.aparece, h.aparece + 12, 0, 1, Easing.out(Easing.back(2)));
          return (
            <g key={h.anio + h.texto} opacity={o}>
              <circle cx={px(h.anio)} cy={y} r={16 * r} fill={h.color ?? HIS.dorado} stroke={HIS.oroClaro} strokeWidth={4} />
              <line x1={px(h.anio)} y1={y} x2={px(h.anio)} y2={y + (h.arriba ? -70 : 70) * r} stroke={h.color ?? HIS.dorado} strokeWidth={3} />
            </g>
          );
        })}
      </Lienzo>
      {hitos.map((h) => {
        const o = lerp(f, h.aparece + 4, h.aparece + 14, 0, 1);
        return (
          <div key={`t${h.anio}${h.texto}`} style={{ position: "absolute", left: px(h.anio), top: y + (h.arriba ? -96 : 96), translate: `-50% ${h.arriba ? "-100%" : "0"}`, opacity: o, textAlign: "center", whiteSpace: "pre" }}>
            <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 64, color: h.color ?? HIS.dorado, textShadow: "0 4px 12px rgba(0,0,0,0.8)" }}>{h.anio}</div>
            <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 34, color: HIS.pergamino, textShadow: "0 2px 8px rgba(0,0,0,0.9)", lineHeight: 1.2 }}>{h.texto}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- cierre de marca ----------
// El hilo converge desde los bordes y forma el emblema + nombre y lema del canal. Dura 4–6 s (desde `inicio`).
export const CierreMarca: React.FC<{ inicio: number; nombre?: string; lema?: string }> = ({ inicio, nombre = "El pasado del pasado", lema = "el hilo de la historia" }) => {
  const frame = useCurrentFrame();
  const f = frame - inicio;
  if (f < -2) return null;
  const fondo = lerp(f, 0, 14, 0, 1);
  const hilos = [
    `M -40 300 C 260 420 330 760 540 820`,
    `M 1120 360 C 820 460 760 760 540 820`,
    `M -40 1500 C 240 1300 380 1000 540 820`,
    `M 1120 1560 C 860 1300 700 1000 540 820`,
  ];
  const pHilo = lerp(f, 4, 40, 0, 1, Easing.inOut(Easing.cubic));
  const anillo = lerp(f, 34, 58, 0, 1, Easing.out(Easing.cubic));
  const titulo = lerp(f, 48, 66, 0, 1, Easing.out(Easing.cubic));
  const lemaO = lerp(f, 62, 80, 0, 1);
  const pulso = 0.85 + 0.15 * Math.sin(f / 9);
  const emb = `M 540 680 C 640 680 680 760 640 820 C 600 880 480 880 440 820 C 400 760 440 680 540 680 Z`;
  const lazo = `M 470 760 C 520 700 560 940 610 880 C 640 840 600 780 560 800 C 520 820 500 900 470 880`;
  return (
    <AbsoluteFill style={{ opacity: fondo }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #1C3350 0%, ${HIS.noche} 62%, #070E18 100%)` }} />
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(232,220,196,0.025) 0px, rgba(232,220,196,0.025) 2px, transparent 2px, transparent 7px)" }} />
      <Lienzo>
        {hilos.map((d, i) => (
          <HiloDorado key={i} d={d} progreso={pHilo} desde={lerp(f, 40, 70, 0, 1)} grosor={5} />
        ))}
        <circle cx={540} cy={820} r={170 * anillo} fill={HIS.dorado} opacity={0.08 * anillo * pulso} />
        <HiloDorado d={emb} progreso={anillo} grosor={7} chispa={false} />
        <HiloDorado d={lazo} progreso={lerp(f, 40, 64, 0, 1)} grosor={5} chispa={false} />
      </Lienzo>
      <Particulas tipo="oro" n={26} semilla={9} opacidad={anillo * 0.8} />
      <div style={{ position: "absolute", left: 40, right: 40, top: 1010, textAlign: "center", opacity: titulo, translate: `0 ${(1 - titulo) * 30}px`, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 92, lineHeight: 1.0, color: HIS.pergamino, textTransform: "uppercase", textShadow: `0 0 36px ${HIS.dorado}66, 0 8px 20px rgba(0,0,0,0.6)` }}>
        El pasado
        <br />
        <span style={{ color: HIS.dorado }}>del pasado</span>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1236, textAlign: "center", opacity: lemaO, fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 50, color: HIS.oro, letterSpacing: 2, textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>
        {lema}
      </div>
      <div style={{ display: "none" }}>{nombre}</div>
    </AbsoluteFill>
  );
};
