// Piezas visuales del episodio de Plato Lógico sobre fisiología de la eutanasia médica.
// Estilo: fondo azul oscuro espacial, monitores fisiológicos estilizados, íconos de línea con brillo.
// Sin agujas, jeringas ni escenas gráficas.
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { useEscena } from "../../video/contexto";
import { useResorte } from "../comun";

export const C = {
  tinta: "#F4F7FB",
  suave: "#A9B9D6",
  celeste: "#4DD4EC",
  coral: "#FF5E7A",
  lima: "#B6F23E",
  turquesa: "#2EC4B6",
  amarillo: "#FFD34D",
  violeta: "#9B8AFB",
  naranja: "#FF9F43",
  oscuro: "#06102A",
} as const;

export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const lin = (f: number, a: number, b: number, x = 0, y = 1, easing?: (n: number) => number) =>
  interpolate(f, [a, Math.max(a + 0.001, b)], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
export const frac = (x: number) => x - Math.floor(x);
const rnd = (n: number) => frac(Math.sin(n * 127.1 + 311.7) * 43758.5453);
export const miles = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const uid = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");

// Segundos globales del video (continuidad del fondo y de los monitores entre escenas).
export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { inicio } = useEscena();
  return (f + inicio) / fps;
};

// ---------- señales ----------
// Un latido (fase 0..1): onda P, complejo QRS y onda T.
export const latido = (p: number) => {
  const g = (c: number, w: number, a: number) => a * Math.exp(-((p - c) ** 2) / (2 * w * w));
  return g(0.17, 0.035, 0.13) + g(0.3, 0.018, -0.14) + g(0.34, 0.022, 1) + g(0.38, 0.02, -0.3) + g(0.6, 0.06, 0.3);
};
// Fase acumulada con un ritmo que pasa de r0 a r1 entre t1 y t2 (latidos por segundo).
export const fase = (t: number, r0: number, r1 = r0, t1 = 1e6, t2 = 1e6 + 1) => {
  if (t <= t1) return r0 * t;
  const d = t2 - t1;
  if (t <= t2) {
    const u = t - t1;
    return r0 * t1 + r0 * u + ((r1 - r0) * u * u) / (2 * d);
  }
  return r0 * t1 + ((r0 + r1) / 2) * d + r1 * (t - t2);
};
// Momento (segundos) del próximo complejo QRS a ritmo de 1 latido/s.
export const proximoLatido = (s: number) => Math.ceil(s - 0.34) + 0.34;

// ---------- fondo azul oscuro espacial con rejilla 2.5D ----------
const ESTRELLAS = Array.from({ length: 120 }, (_, i) => ({
  x: rnd(i + 1) * 1080,
  y: rnd(i + 101) * 1920,
  r: 0.7 + rnd(i + 201) * 2.3,
  fase: rnd(i + 301) * 6.28,
  v: 0.4 + rnd(i + 401),
}));

export const FondoEspacio: React.FC<{ t: number; tinte?: string }> = ({ t, tinte = C.celeste }) => (
  <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 30%, #0F2152 0%, #081433 45%, #040917 100%)" }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(45% 28% at ${30 + 8 * Math.sin(t * 0.13)}% 26%, ${tinte}26 0%, transparent 70%), radial-gradient(50% 34% at ${72 + 6 * Math.cos(t * 0.11)}% 68%, ${C.violeta}20 0%, transparent 70%)`,
      }}
    />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {ESTRELLAS.map((s, i) => (
        <circle key={i} cx={s.x} cy={(s.y + t * 7 * s.v) % 1920} r={s.r} fill="#DCE8FF" opacity={0.2 + 0.5 * (0.5 + 0.5 * Math.sin(t * 1.5 * s.v + s.fase))} />
      ))}
      <g stroke="#5FA8FF" strokeWidth={1.6} opacity={0.12}>
        {Array.from({ length: 17 }, (_, i) => {
          const x0 = -1460 + i * 250;
          return <line key={`v${i}`} x1={540 + (x0 - 540) * 0.1} y1={1480} x2={x0} y2={1920} />;
        })}
        {Array.from({ length: 8 }, (_, i) => {
          const p = (i + frac(t * 0.22)) / 8;
          const y = 1480 + 440 * p * p;
          return <line key={`h${i}`} x1={0} y1={y} x2={1080} y2={y} opacity={p} />;
        })}
      </g>
    </svg>
  </AbsoluteFill>
);

// ---------- marca: Plato Lógico ----------
export const IconoPlato: React.FC<{ tam: number }> = ({ tam }) => {
  const id = uid();
  return (
    <svg width={tam} height={tam} viewBox="0 0 40 40" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`pl${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.lima} />
          <stop offset="1" stopColor={C.turquesa} />
        </linearGradient>
      </defs>
      <circle cx={20} cy={20} r={19.5} fill={`url(#pl${id})`} />
      <circle cx={20} cy={20} r={16} fill={C.oscuro} />
      <circle cx={20} cy={20} r={11.5} fill="none" stroke={C.lima} strokeWidth={2.2} />
      <path d="M 20 27 C 13 22 15 13 25 11 C 26 19 24 24 20 27 Z" fill={C.lima} />
      <path d="M 20 27 L 23 16" stroke={C.oscuro} strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  );
};

export const Logo: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 48,
      top: 104,
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "9px 24px 9px 10px",
      borderRadius: 999,
      background: "rgba(6,13,34,0.74)",
      border: "2px solid rgba(182,242,62,0.42)",
      boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
    }}
  >
    <IconoPlato tam={54} />
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 29, color: C.tinta, letterSpacing: 0.3 }}>Plato Lógico</span>
      <span style={{ fontFamily: FUENTE_TEXTO, fontWeight: 600, fontSize: 21, color: C.lima, marginTop: 5 }}>@platologico</span>
    </div>
  </div>
);

// ---------- escenario: fondo + entrada 2.5D + logo permanente ----------
export const Escenario: React.FC<{ children: React.ReactNode; tinte?: string; entrada?: boolean; logo?: boolean; giro?: "x" | "y" }> = ({
  children,
  tinte,
  entrada = true,
  logo = true,
  giro = "x",
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useT();
  const e = entrada ? spring({ frame: f, fps, config: { damping: 18, stiffness: 120, mass: 0.9 } }) : 1;
  const r = (1 - e) * 16;
  return (
    <AbsoluteFill>
      <FondoEspacio t={t} tinte={tinte} />
      <AbsoluteFill
        style={{
          transform: `perspective(1800px) ${giro === "y" ? `rotateY(${-r}deg)` : `rotateX(${r}deg)`} translateY(${(1 - e) * 46}px) scale(${0.94 + 0.06 * e})`,
          opacity: Math.min(1, 0.25 + e),
        }}
      >
        {children}
      </AbsoluteFill>
      {logo ? <Logo /> : null}
    </AbsoluteFill>
  );
};

// ---------- tarjetas, pastillas y sellos ----------
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; color?: string; children?: React.ReactNode; estilo?: React.CSSProperties }> = ({
  x,
  y,
  w,
  h,
  color = C.celeste,
  children,
  estilo,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 34,
      background: "linear-gradient(180deg, rgba(20,38,82,0.88), rgba(8,17,42,0.92))",
      border: `2.5px solid ${color}66`,
      boxShadow: `0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 44px ${color}1c`,
      overflow: "hidden",
      ...estilo,
    }}
  >
    {children}
  </div>
);

export const Pastilla: React.FC<{
  children: React.ReactNode;
  x: number;
  y: number;
  aparece: number;
  color?: string;
  tam?: number;
  ancla?: "centro" | "izquierda" | "derecha";
  hasta?: number;
}> = ({ children, x, y, aparece, color = C.lima, tam = 40, ancla = "centro", hasta = 1e9 }) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 13, stiffness: 170 });
  const sal = lin(f, hasta, hasta + 8);
  if (f < aparece || sal >= 1) return null;
  const dx = ancla === "centro" ? "-50%" : ancla === "derecha" ? "-100%" : "0%";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${dx}, -50%) scale(${(0.55 + 0.45 * e) * (1 - 0.15 * sal)})`,
        transformOrigin: ancla === "centro" ? "center" : ancla === "derecha" ? "right center" : "left center",
        opacity: Math.min(1, e * 1.6) * (1 - sal),
        padding: `${tam * 0.26}px ${tam * 0.6}px`,
        borderRadius: 999,
        background: "rgba(6,13,34,0.93)",
        border: `${Math.max(3, tam * 0.08)}px solid ${color}`,
        color: C.tinta,
        fontFamily: FUENTE_TEXTO,
        fontWeight: 800,
        fontSize: tam,
        whiteSpace: "nowrap",
        boxShadow: `0 12px 30px rgba(0,0,0,0.5), 0 0 26px ${color}55`,
        display: "flex",
        alignItems: "center",
        gap: tam * 0.3,
      }}
    >
      {children}
    </div>
  );
};

export const Sello: React.FC<{ children: React.ReactNode; x: number; y: number; aparece: number; color: string; rot?: number; tam?: number; fondo?: string; tinta?: string; hasta?: number }> = ({
  children,
  x,
  y,
  aparece,
  color,
  rot = -6,
  tam = 64,
  fondo = "rgba(6,13,34,0.9)",
  tinta,
  hasta = 1e9,
}) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 11, stiffness: 220, mass: 0.7 });
  const sal = lin(f, hasta, hasta + 8);
  if (f < aparece || sal >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${2.1 - 1.1 * e})`,
        opacity: Math.min(1, e * 2) * (1 - sal),
        padding: `${tam * 0.2}px ${tam * 0.5}px`,
        borderRadius: tam * 0.3,
        border: `${tam * 0.1}px solid ${color}`,
        background: fondo,
        color: tinta ?? color,
        fontFamily: FUENTE_TITULO,
        fontWeight: 900,
        fontSize: tam,
        letterSpacing: 2,
        whiteSpace: "nowrap",
        textAlign: "center",
        lineHeight: 1.05,
        boxShadow: `0 16px 40px rgba(0,0,0,0.55), 0 0 40px ${color}44`,
        display: "flex",
        alignItems: "center",
        gap: tam * 0.25,
      }}
    >
      {children}
    </div>
  );
};

// ---------- íconos ----------
export const Tilde: React.FC<{ tam: number; color?: string; progreso?: number }> = ({ tam, color = C.lima, progreso = 1 }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <circle r={46} fill={color} />
    <path d="M -22 2 L -6 18 L 24 -16" fill="none" stroke={C.oscuro} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={80} strokeDashoffset={80 * (1 - progreso)} />
  </svg>
);

export const Cruz: React.FC<{ tam: number; color?: string }> = ({ tam, color = C.coral }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <circle r={46} fill={color} />
    <path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke={C.oscuro} strokeWidth={12} strokeLinecap="round" />
  </svg>
);

export const Candado: React.FC<{ tam: number; abierto?: number; color?: string }> = ({ tam, abierto = 0, color = C.amarillo }) => (
  <svg width={tam} height={tam * 1.2} viewBox="-50 -70 100 120" style={{ flexShrink: 0, overflow: "visible" }}>
    <path
      d="M -24 -6 L -24 -30 A 24 24 0 0 1 24 -30 L 24 -6"
      fill="none"
      stroke={color}
      strokeWidth={11}
      strokeLinecap="round"
      transform={`translate(0 ${-16 * abierto}) rotate(${-28 * abierto} -24 -6)`}
    />
    <rect x={-38} y={-8} width={76} height={58} rx={12} fill={color} />
    <circle cx={0} cy={15} r={8} fill={C.oscuro} />
    <rect x={-3.5} y={16} width={7} height={18} rx={3} fill={C.oscuro} />
  </svg>
);

export const IconoCorazon: React.FC<{ tam: number; color?: string; latido?: number }> = ({ tam, color = C.coral, latido: l = 0 }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0, overflow: "visible" }}>
    <g transform={`scale(${1 + 0.18 * l})`}>
      <path d="M 0 34 C -44 4 -52 -26 -30 -38 C -16 -46 -4 -38 0 -26 C 4 -38 16 -46 30 -38 C 52 -26 44 4 0 34 Z" fill={color} />
      <path d="M -26 -24 C -20 -30 -12 -30 -8 -24" stroke="#fff" strokeOpacity={0.6} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  </svg>
);

export const IconoPulmones: React.FC<{ tam: number; color?: string; aire?: number }> = ({ tam, color = C.celeste, aire = 0 }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0, overflow: "visible" }}>
    <g transform={`scale(${1 + 0.1 * aire})`}>
      <path d="M 0 -40 L 0 -14 M 0 -14 L -9 -4 M 0 -14 L 9 -4" stroke={color} strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M -10 -22 C -26 -26 -40 -6 -42 16 C -44 34 -32 40 -14 34 C -8 30 -8 10 -10 -22 Z" fill={color} />
      <path d="M 10 -22 C 26 -26 40 -6 42 16 C 44 34 32 40 14 34 C 8 30 8 10 10 -22 Z" fill={color} />
    </g>
  </svg>
);

export const IconoPersona: React.FC<{ tam: number; color: string }> = ({ tam, color }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <circle cx={0} cy={-24} r={17} fill={color} />
    <path d="M -32 46 C -32 10 -18 -2 0 -2 C 18 -2 32 10 32 46 Z" fill={color} />
  </svg>
);

export const IconoLlama: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0, overflow: "visible" }}>
    <path d="M 0 -44 C 22 -18 32 0 20 24 C 12 40 -12 40 -20 24 C -30 4 -14 -14 0 -44 Z" fill={C.naranja} />
    <path d="M 0 -10 C 10 4 12 14 7 24 C 3 32 -6 32 -9 24 C -12 14 -6 4 0 -10 Z" fill={C.amarillo} />
  </svg>
);

export const IconoEscudo: React.FC<{ tam: number; color?: string }> = ({ tam, color = C.celeste }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <path d="M 0 -44 L 36 -30 C 36 4 24 30 0 44 C -24 30 -36 4 -36 -30 Z" fill={color} />
    <path d="M -14 0 L -3 11 L 17 -12" fill="none" stroke={C.oscuro} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconoOnda: React.FC<{ tam: number; color?: string }> = ({ tam, color = C.celeste }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <path d="M -44 0 C -34 -24 -24 -24 -14 0 C -4 24 6 24 16 0 C 26 -24 36 -24 44 0" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" />
  </svg>
);

export const IconoHabla: React.FC<{ tam: number; color?: string }> = ({ tam, color = C.celeste }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <path d="M -40 -30 Q -40 -40 -30 -40 L 30 -40 Q 40 -40 40 -30 L 40 10 Q 40 20 30 20 L -6 20 L -24 38 L -22 20 L -30 20 Q -40 20 -40 10 Z" fill={color} />
    <path d="M -22 -12 L 22 -12 M -22 4 L 8 4" stroke={C.oscuro} strokeWidth={7} strokeLinecap="round" />
  </svg>
);

export const IconoAlerta: React.FC<{ tam: number; color?: string }> = ({ tam, color = C.amarillo }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <path d="M 0 -42 L 44 36 L -44 36 Z" fill={color} stroke={color} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 0 -14 L 0 12" stroke={C.oscuro} strokeWidth={10} strokeLinecap="round" />
    <circle cx={0} cy={25} r={5.5} fill={C.oscuro} />
  </svg>
);

export const IconoReloj: React.FC<{ tam: number; color?: string }> = ({ tam, color = C.amarillo }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <circle r={40} fill="none" stroke={color} strokeWidth={9} />
    <path d="M 0 -24 L 0 2 L 18 12" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Cara sorprendida con la cabeza "explotando" (dibujo propio en lugar de emoji).
export const IconoSorpresa: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0, overflow: "visible" }}>
    <path d="M -22 -30 L -30 -48 M 0 -34 L 0 -54 M 22 -30 L 30 -48 M -12 -32 L -14 -46 M 12 -32 L 14 -46" stroke={C.naranja} strokeWidth={6} strokeLinecap="round" />
    <circle cx={0} cy={6} r={36} fill={C.amarillo} />
    <path d="M -36 -6 C -30 -30 30 -30 36 -6 Z" fill={C.naranja} opacity={0.85} />
    <circle cx={-13} cy={4} r={6} fill="#3A2A10" />
    <circle cx={13} cy={4} r={6} fill="#3A2A10" />
    <ellipse cx={0} cy={24} rx={8} ry={10} fill="#3A2A10" />
  </svg>
);

// ---------- cerebro (vista lateral, red de neuronas) ----------
const CEREBRO = "M -150 20 C -170 -60 -110 -130 -30 -130 C 20 -150 90 -130 120 -90 C 170 -70 175 0 150 40 C 140 80 90 95 50 85 C 30 110 -10 110 -30 90 C -80 100 -140 80 -150 20 Z";
const SURCOS = [
  "M -115 -55 C -85 -78 -62 -38 -30 -60",
  "M -20 -100 C 2 -72 30 -102 62 -82",
  "M -132 12 C -100 -10 -80 30 -48 10",
  "M 70 -42 C 100 -62 120 -22 140 -2",
  "M -62 52 C -32 30 0 72 32 50",
  "M 30 4 C 52 -16 88 16 112 6",
  "M -40 -20 C -20 -38 10 -10 22 -30",
];
export const NODOS: [number, number][] = [
  [-118, -40], [-88, -88], [-40, -108], [20, -114], [78, -96], [128, -52], [-136, 18], [-82, 2], [-22, -52], [40, -42], [98, -8],
  [138, 30], [-102, 58], [-42, 30], [18, 22], [80, 52], [-52, 76], [8, 72], [58, -72], [-8, -8], [94, -74], [-112, -72],
];
const ENLACES: [number, number][] = (() => {
  const s = new Set<string>();
  const out: [number, number][] = [];
  NODOS.forEach((a, i) => {
    const cerca = NODOS.map((b, j) => ({ j, d: Math.hypot(a[0] - b[0], a[1] - b[1]) }))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 2);
    cerca.forEach(({ j }) => {
      const k = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!s.has(k)) {
        s.add(k);
        out.push([i, j]);
      }
    });
  });
  return out;
})();

// actividad: 1 = corteza activa, 0 = desconectada. t en segundos (titileo).
export const Cerebro: React.FC<{ actividad: number; t: number; color?: string; apagadoColor?: string; trazo?: number }> = ({
  actividad,
  t,
  color = C.celeste,
  apagadoColor = "#5A6690",
  trazo = 5,
}) => {
  const id = uid();
  return (
    <g>
      <defs>
        <radialGradient id={`cb${id}`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor={color} stopOpacity={0.1 + 0.22 * actividad} />
          <stop offset="1" stopColor={C.violeta} stopOpacity={0.05} />
        </radialGradient>
      </defs>
      <path d="M 60 88 C 70 125 120 120 128 85 C 120 70 90 75 60 88 Z" fill="rgba(155,138,251,0.18)" stroke={apagadoColor} strokeWidth={trazo * 0.8} />
      <path d="M 28 94 C 33 120 38 142 42 172 L 64 172 C 58 142 56 116 58 96" fill="rgba(155,138,251,0.14)" stroke={apagadoColor} strokeWidth={trazo * 0.8} />
      <path d={CEREBRO} fill={`url(#cb${id})`} stroke={actividad > 0.02 ? color : apagadoColor} strokeOpacity={0.45 + 0.55 * actividad} strokeWidth={trazo} />
      {SURCOS.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={apagadoColor} strokeOpacity={0.7} strokeWidth={trazo * 0.6} strokeLinecap="round" />
      ))}
      {ENLACES.map(([a, b], i) => {
        const act = cl(actividad * 1.6 - rnd(i + 900) * 0.6);
        return (
          <line key={`e${i}`} x1={NODOS[a][0]} y1={NODOS[a][1]} x2={NODOS[b][0]} y2={NODOS[b][1]} stroke={color} strokeOpacity={0.08 + 0.5 * act * (0.6 + 0.4 * Math.sin(t * 9 + i))} strokeWidth={2.4} />
        );
      })}
      {NODOS.map(([x, y], i) => {
        const umbral = rnd(i + 500);
        const act = cl((actividad - umbral * 0.85) * 4);
        const tit = 0.55 + 0.45 * Math.sin(t * (7 + 5 * rnd(i + 700)) + i * 2.1);
        return (
          <g key={`n${i}`}>
            <circle cx={x} cy={y} r={14} fill={color} opacity={0.22 * act * tit} />
            <circle cx={x} cy={y} r={5.5} fill={act > 0.05 ? "#E8FBFF" : apagadoColor} opacity={0.35 + 0.65 * act * tit} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- traza de monitor (se desplaza en el tiempo) ----------
export const Traza: React.FC<{
  w: number;
  h: number;
  t: number;
  valor: (s: number) => number;
  color: string;
  ventana?: number;
  puntos?: number;
  grosor?: number;
  escalaY?: number;
  rejilla?: boolean;
}> = ({ w, h, t, valor, color, ventana = 4, puntos = 400, grosor = 5, escalaY = 0.4, rejilla = true }) => {
  const id = uid();
  let d = "";
  let ux = 0;
  let uy = h / 2;
  const ancho = w - 28;
  for (let i = 0; i < puntos; i++) {
    const u = i / (puntos - 1);
    const s = t - ventana * (1 - u);
    const x = u * ancho;
    const y = h / 2 - valor(s) * h * escalaY;
    d += `${i ? " L " : "M "}${x.toFixed(1)} ${y.toFixed(1)}`;
    ux = x;
    uy = y;
  }
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id={`tz${id}`} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={ancho} y2={0}>
          <stop offset="0" stopColor={color} stopOpacity={0.05} />
          <stop offset="0.35" stopColor={color} stopOpacity={0.75} />
          <stop offset="1" stopColor={color} stopOpacity={1} />
        </linearGradient>
      </defs>
      {rejilla ? (
        <g stroke={color} strokeOpacity={0.09} strokeWidth={1.5}>
          {Array.from({ length: Math.floor(w / 40) + 1 }, (_, i) => (
            <line key={`gx${i}`} x1={i * 40} y1={0} x2={i * 40} y2={h} />
          ))}
          {Array.from({ length: Math.floor(h / 40) + 1 }, (_, i) => (
            <line key={`gy${i}`} x1={0} y1={i * 40} x2={w} y2={i * 40} />
          ))}
        </g>
      ) : null}
      <path d={d} fill="none" stroke={color} strokeOpacity={0.22} strokeWidth={grosor * 3.4} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={`url(#tz${id})`} strokeWidth={grosor} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={ux} cy={uy} r={grosor * 3.4} fill={color} opacity={0.35} />
      <circle cx={ux} cy={uy} r={grosor * 1.5} fill="#fff" />
    </svg>
  );
};

// ---------- monitor dividido: respiración (arriba) y corazón (abajo) ----------
export const Monitor: React.FC<{
  t: number;
  resp: (s: number) => number;
  cor: (s: number) => number;
  x?: number;
  y?: number;
  etiquetaResp?: React.ReactNode;
  etiquetaCor?: React.ReactNode;
  brillo?: number;
}> = ({ t, resp, cor, x = 60, y = 620, etiquetaResp, etiquetaCor, brillo = 0 }) => {
  const W = 960;
  const carril = (titulo: string, color: string, icono: React.ReactNode, valor: (s: number) => number, top: number, etiqueta: React.ReactNode, ventana: number) => (
    <div style={{ position: "absolute", left: 0, top, width: W, height: 290 }}>
      <div style={{ position: "absolute", left: 34, top: 18, display: "flex", alignItems: "center", gap: 14 }}>
        {icono}
        <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 36, color, letterSpacing: 3 }}>{titulo}</span>
      </div>
      <div style={{ position: "absolute", left: 30, top: 80, width: W - 60, height: 180 }}>
        <Traza w={W - 60} h={180} t={t} valor={valor} color={color} ventana={ventana} />
      </div>
      {etiqueta}
    </div>
  );
  const vc = cor(t);
  const vr = resp(t);
  return (
    <Panel x={x} y={y} w={W} h={600} color={brillo > 0 ? C.amarillo : C.celeste} estilo={{ boxShadow: `0 24px 60px rgba(0,0,0,0.5), 0 0 ${40 + 60 * brillo}px ${brillo > 0 ? C.amarillo : C.celeste}${brillo > 0 ? "66" : "1c"}` }}>
      {carril("RESPIRACIÓN", C.celeste, <IconoPulmones tam={50} aire={Math.max(0, vr)} />, resp, 6, etiquetaResp, 5)}
      <div style={{ position: "absolute", left: 30, right: 30, top: 300, height: 2, background: "rgba(255,255,255,0.1)" }} />
      {carril("CORAZÓN", C.coral, <IconoCorazon tam={50} latido={cl(vc)} />, cor, 306, etiquetaCor, 4)}
    </Panel>
  );
};

// Etiqueta dentro de un carril del monitor (abajo, centrada).
export const EtiquetaCarril: React.FC<{ children: React.ReactNode; aparece: number; color: string; y?: number }> = ({ children, aparece, color, y = 262 }) => (
  <Pastilla x={480} y={y} aparece={aparece} color={color} tam={34}>
    {children}
  </Pastilla>
);

// ---------- encabezado de paso (1 · 2 · 3) ----------
export const COLOR_PASO = [C.celeste, C.violeta, C.coral];

export const CabeceraPaso: React.FC<{
  paso: number;
  titulo: string;
  sub?: string;
  aparece?: number;
  desde?: number;
  previo?: string;
  etiqueta?: string;
  color?: string;
  tamTitulo?: number;
}> = ({ paso, titulo, sub, aparece = 0, desde, previo, etiqueta, color, tamTitulo = 76 }) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 14, stiffness: 140 });
  const avance = desde === undefined ? paso : lin(f, aparece, aparece + 16, desde, paso, Easing.inOut(Easing.cubic));
  const col = color ?? COLOR_PASO[paso - 1];
  const sale = previo ? 1 - lin(f, aparece - 6, aparece + 2) : 0;
  const titulo0: React.CSSProperties = {
    position: "absolute",
    left: 30,
    right: 30,
    top: 372,
    textAlign: "center",
    fontFamily: FUENTE_TITULO,
    fontWeight: 900,
    fontSize: tamTitulo,
    color: C.tinta,
    letterSpacing: 1,
    lineHeight: 1.02,
    textShadow: "0 8px 26px rgba(0,0,0,0.5)",
  };
  return (
    <>
      <svg width={1080} height={120} style={{ position: "absolute", left: 0, top: 210, overflow: "visible" }}>
        {[1, 2, 3].map((i) => {
          const x = 540 + (i - 2) * 140;
          const lleno = cl(avance - i + 1);
          const c = COLOR_PASO[i - 1];
          const actual = Math.abs(avance - i) < 0.5;
          return (
            <g key={i}>
              {i < 3 ? (
                <>
                  <line x1={x + 40} y1={60} x2={x + 100} y2={60} stroke="rgba(255,255,255,0.18)" strokeWidth={6} strokeLinecap="round" />
                  <line x1={x + 40} y1={60} x2={x + 40 + 60 * cl(avance - i)} y2={60} stroke={COLOR_PASO[i]} strokeWidth={6} strokeLinecap="round" />
                </>
              ) : null}
              {actual ? <circle cx={x} cy={60} r={44 + 4 * Math.sin(f * 0.2)} fill="none" stroke={c} strokeOpacity={0.45} strokeWidth={3} /> : null}
              <circle cx={x} cy={60} r={32} fill={lleno > 0.5 ? c : "rgba(10,20,45,0.92)"} stroke={c} strokeWidth={4} opacity={lleno > 0.5 || actual ? 1 : 0.5} />
              <text x={x} y={72} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={34} fill={lleno > 0.5 ? C.oscuro : C.tinta}>
                {i}
              </text>
            </g>
          );
        })}
      </svg>
      {previo && sale > 0 ? <div style={{ ...titulo0, opacity: sale, transform: `translateY(${-20 * (1 - sale)}px)` }}>{previo}</div> : null}
      {f >= aparece - 1 ? (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 338, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 30, color: col, letterSpacing: 5, opacity: Math.min(1, e * 1.4) }}>
            {etiqueta ?? `PASO ${paso} DE 3`}
          </div>
          <div style={{ ...titulo0, fontSize: tamTitulo, opacity: Math.min(1, e * 1.4), transform: `translateY(${(1 - e) * 26}px)` }}>{titulo}</div>
          {sub ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 372 + tamTitulo * 1.08, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 40, color: C.amarillo, opacity: Math.min(1, e * 1.4) }}>
              {sub}
            </div>
          ) : null}
        </>
      ) : null}
    </>
  );
};

// ---------- torso estilizado: pulmones, diafragma, corazón y músculos ----------
// respira 0..1 (inspiración), latidoV = valor de la señal cardíaca (0..1), musculos 1 = tono normal.
export const Torso: React.FC<{ respira: number; latidoV: number; musculos: number; resaltaDiafragma?: number; corazonVivo?: number; t: number }> = ({
  respira,
  latidoV,
  musculos,
  resaltaDiafragma = 0,
  corazonVivo = 1,
  t,
}) => {
  const id = uid();
  const sp = 1 + 0.07 * respira;
  const yd = 150 + 26 * respira;
  const colCor = corazonVivo > 0.5 ? C.coral : "#B35468";
  return (
    <g>
      <defs>
        <radialGradient id={`pu${id}`} cx="0.5" cy="0.4" r="0.7">
          <stop offset="0" stopColor={C.celeste} stopOpacity={0.55} />
          <stop offset="1" stopColor={C.celeste} stopOpacity={0.15} />
        </radialGradient>
        <radialGradient id={`co${id}`} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#FF9AAE" />
          <stop offset="1" stopColor={colCor} />
        </radialGradient>
      </defs>
      {/* silueta */}
      <path
        d="M -70 -340 L -70 -295 C -140 -280 -250 -270 -290 -225 C -322 -190 -316 -120 -302 -40 C -292 40 -272 180 -252 330 L 252 330 C 272 180 292 40 302 -40 C 316 -120 322 -190 290 -225 C 250 -270 140 -280 70 -295 L 70 -340"
        fill="rgba(77,212,236,0.05)"
        stroke={C.celeste}
        strokeOpacity={0.5}
        strokeWidth={5}
      />
      {/* músculos voluntarios (hombros, pectorales, abdomen) */}
      <g fill="none" stroke={C.violeta} strokeWidth={6} strokeLinecap="round" opacity={0.18 + 0.72 * musculos} style={{ filter: musculos > 0.3 ? `drop-shadow(0 0 ${10 * musculos}px ${C.violeta})` : undefined }}>
        <path d="M -270 -220 C -300 -170 -300 -110 -282 -60" />
        <path d="M 270 -220 C 300 -170 300 -110 282 -60" />
        <path d="M -250 -232 C -200 -240 -120 -250 -40 -232" />
        <path d="M 250 -232 C 200 -240 120 -250 40 -232" />
        <path d="M -60 210 L 60 210 M -60 260 L 60 260 M 0 190 L 0 320" opacity={0.7} />
      </g>
      {/* costillas */}
      <g fill="none" stroke="#7F93C4" strokeOpacity={0.22} strokeWidth={4}>
        {[-150, -100, -50, 0, 50].map((y, i) => (
          <path key={i} d={`M -230 ${y + 20} C -150 ${y - 30} -60 ${y - 20} 0 ${y - 30} C 60 ${y - 20} 150 ${y - 30} 230 ${y + 20}`} />
        ))}
      </g>
      {/* tráquea y pulmones */}
      <path d="M 0 -330 L 0 -232 M 0 -232 L -32 -196 M 0 -232 L 32 -196" stroke={C.celeste} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} />
      <g transform={`translate(0 -40) scale(${sp}) translate(0 40)`}>
        <path d="M -30 -200 C -70 -215 -150 -170 -185 -80 C -215 0 -210 90 -180 120 C -150 140 -90 125 -40 105 C -25 60 -25 -120 -30 -200 Z" fill={`url(#pu${id})`} stroke={C.celeste} strokeWidth={4} />
        <path d="M 30 -200 C 70 -215 150 -170 185 -80 C 215 0 210 90 180 120 C 150 140 110 128 82 112 C 60 80 40 40 35 0 C 32 -80 32 -150 30 -200 Z" fill={`url(#pu${id})`} stroke={C.celeste} strokeWidth={4} />
      </g>
      {/* corazón (miocardio) */}
      <g transform={`translate(58 46) scale(${1.05 + 0.14 * latidoV})`}>
        <circle r={90} fill={colCor} opacity={0.12 + 0.25 * latidoV * corazonVivo} />
        <path d="M 0 52 C -66 8 -78 -40 -46 -58 C -24 -70 -6 -58 0 -40 C 6 -58 24 -70 46 -58 C 78 -40 66 8 0 52 Z" fill={`url(#co${id})`} stroke="#FFD0DA" strokeOpacity={0.6} strokeWidth={3} />
        <path d="M -20 -48 C -10 -30 -4 -10 -8 18 M 18 -46 C 14 -24 18 0 26 16" stroke="#8C2440" strokeOpacity={0.5} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
      {/* diafragma */}
      <path
        d={`M -246 ${yd + 40} Q -130 ${yd - 70} 0 ${yd - 20} Q 130 ${yd - 70} 246 ${yd + 40}`}
        fill="none"
        stroke={C.amarillo}
        strokeWidth={10 + 6 * resaltaDiafragma}
        strokeLinecap="round"
        opacity={0.75 + 0.25 * resaltaDiafragma}
        style={{ filter: resaltaDiafragma > 0 ? `drop-shadow(0 0 ${14 * resaltaDiafragma}px ${C.amarillo})` : undefined }}
      />
      <circle cx={0} cy={-330 + 6 * Math.sin(t)} r={0} />
    </g>
  );
};

// Partículas que bajan (el fármaco que llega a los músculos).
export const Particulas: React.FC<{ f: number; desde: number; color: string; n?: number; destino?: (i: number) => [number, number]; rebote?: [number, number, number] }> = ({
  f,
  desde,
  color,
  n = 40,
  destino = (i) => [(rnd(i + 30) - 0.5) * 560, -220 + rnd(i + 60) * 520],
  rebote,
}) => {
  if (f < desde) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const d0 = desde + rnd(i + 11) * 18;
        const p = lin(f, d0, d0 + 34, 0, 1, Easing.out(Easing.cubic));
        if (p <= 0) return null;
        const [dx, dy] = destino(i);
        const x0 = (rnd(i + 3) - 0.5) * 200;
        const y0 = -480;
        let x = x0 + (dx - x0) * p;
        let y = y0 + (dy - y0) * p;
        if (rebote) {
          const [cx, cy, r] = rebote;
          const ang = Math.atan2(y - cy, x - cx);
          const dist = Math.hypot(x - cx, y - cy);
          if (dist < r) {
            x = cx + Math.cos(ang) * r;
            y = cy + Math.sin(ang) * r;
          }
        }
        const o = (1 - lin(f, d0 + 40, d0 + 62)) * 0.9;
        return (
          <g key={i} opacity={o}>
            <circle cx={x} cy={y} r={14} fill={color} opacity={0.25} />
            <circle cx={x} cy={y} r={6} fill="#E9FCFF" />
          </g>
        );
      })}
    </g>
  );
};
