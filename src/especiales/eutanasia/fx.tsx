// Efectos de retención (versión 2): golpes de cámara, destellos, texto cinético gigante, placas de paso,
// rayos, estallidos, ondas de latido y objetos grandes (corazón, pulmones, medidor, vena, cronómetro).
import React from "react";
import { AbsoluteFill, Easing, interpolateColors, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { useEscena } from "../../video/contexto";
import { C, FondoEspacio, Logo, cl, frac, latido, lin, useT } from "./piezas";

export const rnd = (n: number) => frac(Math.sin(n * 91.7 + 17.3) * 43758.5453);
const uid = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");
export const alfa = (a: number) => Math.round(cl(a) * 255).toString(16).padStart(2, "0");

// ---------- cámara: zoom continuo + golpes (punch) + sacudida ----------
export const golpe = (f: number, marcas: number[], fuerza = 1) => {
  let s = 0;
  let x = 0;
  let y = 0;
  for (const m of marcas) {
    const d = f - m;
    if (d < 0 || d > 22) continue;
    const k = Math.exp(-d / 4.5);
    s += 0.07 * k * fuerza;
    x += Math.sin(d * 2.9 + m) * 18 * k * fuerza;
    y += Math.cos(d * 3.7 + m) * 14 * k * fuerza;
  }
  return { s, x, y };
};

export const Camara: React.FC<{ marcas?: number[]; zoom?: [number, number]; fuerza?: number; origen?: string; children: React.ReactNode }> = ({
  marcas = [],
  zoom = [1, 1.06],
  fuerza = 1,
  origen = "540px 800px",
  children,
}) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const g = golpe(f, marcas, fuerza);
  const z = lin(f, 0, duracion, zoom[0], zoom[1]);
  return <AbsoluteFill style={{ transform: `translate(${g.x}px, ${g.y}px) scale(${z + g.s})`, transformOrigin: origen }}>{children}</AbsoluteFill>;
};

export const Destello: React.FC<{ marcas: number[]; color?: string; fuerza?: number }> = ({ marcas, color = "#FFFFFF", fuerza = 1 }) => {
  const f = useCurrentFrame();
  const o = Math.max(0, ...marcas.map((m) => (f >= m && f < m + 8 ? 1 - (f - m) / 8 : 0))) * fuerza;
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o * 0.55, mixBlendMode: "screen" }} /> : null;
};

export const BarraProgreso: React.FC = () => {
  const f = useCurrentFrame();
  const { inicio } = useEscena();
  const { durationInFrames } = useVideoConfig();
  const p = cl((f + inicio) / durationInFrames);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 12, background: "rgba(255,255,255,0.08)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080 * p, height: 12, background: `linear-gradient(90deg, ${C.lima}, ${C.amarillo})`, boxShadow: `0 0 18px ${C.lima}` }} />
    </>
  );
};

// Brillo de fondo que late con el corazón.
export const PulsoFondo: React.FC<{ color?: string; fuerza?: number; y?: number; valor?: number }> = ({ color = C.coral, fuerza = 1, y = 52, valor }) => {
  const t = useT();
  const v = valor ?? cl(latido(frac(t)));
  return <AbsoluteFill style={{ background: `radial-gradient(75% 42% at 50% ${y}%, ${color}${alfa((0.12 + 0.4 * v) * fuerza)} 0%, transparent 72%)` }} />;
};

// Lienzo de cada escena: fondo, pulso, contenido, destello de corte, logo y barra de progreso.
export const Lienzo: React.FC<{ children: React.ReactNode; tinte?: string; corte?: boolean; logo?: boolean; pulso?: { color?: string; fuerza?: number; y?: number; valor?: number } }> = ({
  children,
  tinte,
  corte = true,
  logo = true,
  pulso,
}) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <FondoEspacio t={t} tinte={tinte} />
      {pulso ? <PulsoFondo {...pulso} /> : null}
      {children}
      {corte ? <Destello marcas={[0]} fuerza={0.8} /> : null}
      {logo ? <Logo /> : null}
      <BarraProgreso />
    </AbsoluteFill>
  );
};

// ---------- texto cinético gigante ----------
export const TextoGolpe: React.FC<{
  children: React.ReactNode;
  y: number;
  aparece: number;
  hasta?: number;
  tam?: number;
  color?: string;
  brillo?: string;
  rot?: number;
  modo?: "golpe" | "sube" | "zoom";
  x?: number;
  ancho?: number;
}> = ({ children, y, aparece, hasta = 1e9, tam = 120, color = C.tinta, brillo, rot = 0, modo = "golpe", x = 540, ancho = 1020 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < aparece) return null;
  const sal = lin(f, hasta, hasta + 7);
  if (sal >= 1) return null;
  const e = spring({ frame: f - aparece, fps, config: modo === "golpe" ? { damping: 12, stiffness: 260, mass: 0.6 } : { damping: 13, stiffness: 170 } });
  const esc = modo === "golpe" ? 2.3 - 1.3 * e : modo === "zoom" ? 0.3 + 0.7 * e : 1;
  const dy = modo === "sube" ? (1 - e) * 90 : 0;
  const blur = modo === "golpe" ? Math.max(0, (1 - e) * 9) : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x - ancho / 2,
        width: ancho,
        top: y,
        textAlign: "center",
        transform: `translateY(${dy - 40 * sal}px) scale(${esc * (1 - 0.12 * sal)}) rotate(${rot}deg)`,
        opacity: Math.min(1, e * 2) * (1 - sal),
        filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
        fontFamily: FUENTE_TITULO,
        fontWeight: 900,
        fontSize: tam,
        lineHeight: 0.98,
        color,
        letterSpacing: 1,
        WebkitTextStroke: `${Math.max(3, tam * 0.05)}px #050A1A`,
        paintOrder: "stroke fill",
        textShadow: `0 0 ${tam * 0.4}px ${brillo ?? color}99, 0 ${tam * 0.07}px 0 rgba(0,0,0,0.5)`,
      }}
    >
      {children}
    </div>
  );
};

// ---------- placa de paso a pantalla completa ----------
export const PlacaPaso: React.FC<{ n: number; titulo: string; color: string; en: number; dur?: number; tamTitulo?: number }> = ({ n, titulo, color, en, dur = 30, tamTitulo = 92 }) => {
  const f = useCurrentFrame() - en;
  if (f < 0 || f > dur) return null;
  const entra = lin(f, 0, 7, 0, 1, Easing.out(Easing.cubic));
  const sale = lin(f, dur - 7, dur, 0, 1, Easing.in(Easing.cubic));
  const x = (1 - entra) * 1400 - sale * 1400;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: -300, top: 330, width: 1680, height: 980, background: `linear-gradient(135deg, ${color} 0%, ${color} 60%, #ffffff 160%)`, transform: `translateX(${x}px) skewY(-9deg)`, boxShadow: `0 0 120px ${color}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", transform: `translateX(${x * 1.3}px)` }}>
        <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 60, color: C.oscuro, letterSpacing: 18 }}>PASO</div>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 440, lineHeight: 0.92, color: C.oscuro }}>{n}</div>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: tamTitulo, color: "#fff", WebkitTextStroke: `5px ${C.oscuro}`, paintOrder: "stroke fill", padding: "0 30px", lineHeight: 1 }}>{titulo}</div>
      </div>
    </AbsoluteFill>
  );
};

// Chip fijo arriba: paso actual (tras la placa).
export const ChipPaso: React.FC<{ n: number; titulo: string; color: string; aparece: number }> = ({ n, titulo, color, aparece }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (f < aparece) return null;
  const e = spring({ frame: f - aparece, fps, config: { damping: 14, stiffness: 160 } });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 214, display: "flex", justifyContent: "center", opacity: Math.min(1, e * 1.5), transform: `translateY(${(1 - e) * -40}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 30px 10px 12px", borderRadius: 999, background: "rgba(6,13,34,0.9)", border: `3px solid ${color}`, boxShadow: `0 0 30px ${color}66` }}>
        <div style={{ width: 56, height: 56, borderRadius: 999, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 36, color: C.oscuro }}>{n}</div>
        <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 38, color: C.tinta, letterSpacing: 1 }}>{titulo}</span>
        <span style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 28, color }}>{n}/3</span>
      </div>
    </div>
  );
};

// ---------- rayos giratorios, estallidos y ondas ----------
export const Rayos: React.FC<{ x: number; y: number; r: number; color: string; aparece?: number; opacidad?: number; hasta?: number }> = ({ x, y, r, color, aparece = 0, opacidad = 1, hasta = 1e9 }) => {
  const t = useT();
  const f = useCurrentFrame();
  const e = lin(f, aparece, aparece + 12) * (1 - lin(f, hasta, hasta + 10));
  if (e <= 0) return null;
  const mascara = "radial-gradient(circle, #000 12%, transparent 68%)";
  return (
    <div
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        width: 2 * r,
        height: 2 * r,
        borderRadius: "50%",
        background: `repeating-conic-gradient(from ${t * 25}deg, ${color}66 0deg 8deg, transparent 8deg 20deg)`,
        WebkitMaskImage: mascara,
        maskImage: mascara,
        opacity: e * opacidad,
        transform: `scale(${0.6 + 0.4 * e})`,
      }}
    />
  );
};

export const Estallido: React.FC<{ x: number; y: number; en: number; colores: string[]; n?: number; radio?: number }> = ({ x, y, en, colores, n = 36, radio = 420 }) => {
  const f = useCurrentFrame() - en;
  if (f < 0 || f > 42) return null;
  const p = Easing.out(Easing.cubic)(cl(f / 30));
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const a = rnd(i + en) * Math.PI * 2;
        const v = radio * (0.4 + rnd(i + 7 + en) * 0.8);
        const px = x + Math.cos(a) * v * p;
        const py = y + Math.sin(a) * v * p + 0.12 * f * f;
        const r = (5 + rnd(i + 3) * 10) * (1 - f / 42);
        const col = colores[i % colores.length];
        return i % 3 === 0 ? (
          <rect key={i} x={px - r} y={py - r * 0.4} width={r * 2} height={r * 0.8} fill={col} transform={`rotate(${f * 12 + i * 30} ${px} ${py})`} opacity={1 - f / 42} />
        ) : (
          <circle key={i} cx={px} cy={py} r={r} fill={col} opacity={1 - f / 42} />
        );
      })}
    </svg>
  );
};

// Ondas expansivas en cada latido (fasePulso = fase cardíaca acumulada en este instante).
export const Ondas: React.FC<{ x: number; y: number; r0: number; color: string; fasePulso: number; vivo?: number; alcance?: number }> = ({ x, y, r0, color, fasePulso, vivo = 1, alcance = 380 }) => {
  if (vivo <= 0.01) return null;
  const d = frac(fasePulso - 0.34);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
      {[0, 1].map((j) => {
        const dd = d + j;
        const o = cl(1 - dd / 1.5) * vivo;
        return <circle key={j} cx={x} cy={y} r={r0 + dd * alcance} fill="none" stroke={color} strokeWidth={10 * (1 - dd / 2)} opacity={o * 0.8} />;
      })}
    </svg>
  );
};

// ---------- corazón grande (estilizado, con vasos y volumen) ----------
export const CorazonGrande: React.FC<{ x: number; y: number; tam: number; v: number; apagado?: number }> = ({ x, y, tam, v, apagado = 0 }) => {
  const id = uid();
  const s = (tam / 400) * (1 + 0.08 * v);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", filter: apagado > 0.01 ? `grayscale(${apagado}) brightness(${1 - 0.5 * apagado})` : undefined }}>
      <defs>
        <radialGradient id={`cg${id}`} cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#FFB3C1" />
          <stop offset="0.4" stopColor="#F2456B" />
          <stop offset="1" stopColor="#8E0F33" />
        </radialGradient>
        <radialGradient id={`ch${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={C.coral} stopOpacity={0.55} />
          <stop offset="1" stopColor={C.coral} stopOpacity={0} />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${s}) scale(${1 + 0.025 * v} ${1 - 0.02 * v})`}>
        <circle r={300} fill={`url(#ch${id})`} opacity={(0.4 + 0.6 * v) * (1 - apagado)} />
        <path d="M -125 -70 C -150 -120 -150 -170 -140 -218" stroke="#4553C9" strokeWidth={42} fill="none" strokeLinecap="round" />
        <path d="M 50 -85 C 60 -150 95 -172 142 -166" stroke="#5B6CFF" strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d="M 52 -100 C 62 -150 92 -165 136 -160" stroke="#9AA6FF" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
        <path d="M -40 -198 L -45 -246 M -75 -200 L -86 -246 M -105 -190 L -122 -232" stroke="#D8344F" strokeWidth={20} strokeLinecap="round" />
        <path d="M 5 -95 C 0 -172 -40 -206 -90 -197 C -130 -188 -140 -152 -128 -118" stroke="#D8344F" strokeWidth={54} fill="none" strokeLinecap="round" />
        <path d="M -2 -110 C -6 -165 -40 -190 -86 -184" stroke="#FF8DA0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.55} />
        <path d="M -10 -95 C -70 -140 -180 -110 -175 -15 C -170 75 -85 140 25 190 C 100 135 175 55 165 -25 C 155 -105 70 -125 25 -95 C 12 -88 2 -88 -10 -95 Z" fill={`url(#cg${id})`} stroke="#FFD0DA" strokeOpacity={0.5} strokeWidth={4} />
        <path d="M 40 -80 C 15 -10 30 90 25 185" stroke="#7E0E2C" strokeWidth={8} fill="none" opacity={0.55} strokeLinecap="round" />
        <path d="M 40 -80 C 72 -40 110 0 132 62 M -20 -64 C -72 -22 -112 30 -124 82 M 60 -30 C 80 10 90 40 92 80" stroke="#FFC36B" strokeWidth={6} fill="none" opacity={0.55} strokeLinecap="round" />
        <ellipse cx={-92} cy={-46} rx={44} ry={26} transform="rotate(-32 -92 -46)" fill="#fff" opacity={0.32} />
      </g>
    </svg>
  );
};

// ---------- pulmones grandes ----------
export const PulmonesGrandes: React.FC<{ x: number; y: number; tam: number; aire: number; apagado?: number }> = ({ x, y, tam, aire, apagado = 0 }) => {
  const id = uid();
  const s = tam / 440;
  const col = interpolateColors(apagado, [0, 1], [C.celeste, "#56607E"]);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id={`pg${id}`} cx="0.5" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#E6FBFF" stopOpacity={0.9 - 0.5 * apagado} />
          <stop offset="0.45" stopColor={col} stopOpacity={0.75} />
          <stop offset="1" stopColor="#0E4A7A" stopOpacity={0.85} />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle r={290} fill={col} opacity={0.12 + 0.18 * aire * (1 - apagado)} />
        <path d="M 0 -250 L 0 -150 M 0 -150 L -36 -110 M 0 -150 L 36 -110" stroke={col} strokeWidth={24} strokeLinecap="round" fill="none" />
        <g transform={`translate(0 -40) scale(${1 + 0.09 * aire}) translate(0 40)`}>
          <path d="M -30 -200 C -70 -215 -150 -170 -185 -80 C -215 0 -210 90 -180 120 C -150 140 -90 125 -40 105 C -25 60 -25 -120 -30 -200 Z" fill={`url(#pg${id})`} stroke="#E6FBFF" strokeOpacity={0.7} strokeWidth={5} />
          <path d="M 30 -200 C 70 -215 150 -170 185 -80 C 215 0 210 90 180 120 C 150 140 90 125 40 105 C 25 60 25 -120 30 -200 Z" fill={`url(#pg${id})`} stroke="#E6FBFF" strokeOpacity={0.7} strokeWidth={5} />
          <g stroke="#E6FBFF" strokeOpacity={0.55} strokeWidth={6} fill="none" strokeLinecap="round">
            <path d="M -36 -110 C -70 -80 -100 -40 -120 10 M -70 -76 C -110 -70 -140 -50 -150 -20 M -95 -30 C -110 20 -110 60 -100 90" />
            <path d="M 36 -110 C 70 -80 100 -40 120 10 M 70 -76 C 110 -70 140 -50 150 -20 M 95 -30 C 110 20 110 60 100 90" />
          </g>
        </g>
      </g>
    </svg>
  );
};

// ---------- medidor tipo velocímetro (0 = calma, 1 = máximo) ----------
export const Medidor: React.FC<{ x: number; y: number; r: number; valor: number; etiqueta: string }> = ({ x, y, r, valor, etiqueta }) => {
  const segs = 36;
  const ang = Math.PI + Math.PI * valor;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y})`}>
        {Array.from({ length: segs }, (_, i) => {
          const a0 = Math.PI + (Math.PI * i) / segs + 0.012;
          const a1 = Math.PI + (Math.PI * (i + 1)) / segs - 0.012;
          const r0 = r * 0.72;
          const col = interpolateColors(i / (segs - 1), [0, 0.5, 1], [C.lima, C.amarillo, C.coral]);
          const on = i / segs <= valor + 0.001;
          return (
            <path
              key={i}
              d={`M ${Math.cos(a0) * r0} ${Math.sin(a0) * r0} L ${Math.cos(a0) * r} ${Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${Math.sin(a1) * r} L ${Math.cos(a1) * r0} ${Math.sin(a1) * r0} A ${r0} ${r0} 0 0 0 ${Math.cos(a0) * r0} ${Math.sin(a0) * r0} Z`}
              fill={col}
              opacity={on ? 1 : 0.16}
              style={{ filter: on ? `drop-shadow(0 0 10px ${col})` : undefined }}
            />
          );
        })}
        <line x1={0} y1={0} x2={Math.cos(ang) * r * 0.86} y2={Math.sin(ang) * r * 0.86} stroke="#fff" strokeWidth={16} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 12px #fff)" }} />
        <circle r={34} fill="#fff" />
        <circle r={16} fill={C.oscuro} />
        <text y={110} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={64} fill={interpolateColors(valor, [0, 0.5, 1], [C.lima, C.amarillo, C.coral])} letterSpacing={4}>
          {etiqueta}
        </text>
      </g>
    </svg>
  );
};

// ---------- cronómetro gigante ----------
export const Cronometro: React.FC<{ x: number; y: number; r: number; valor: number; maximo: number; color: string; texto: string; sub: string; e?: number }> = ({ x, y, r, valor, maximo, color, texto, sub, e = 1 }) => {
  const P = 2 * Math.PI * r;
  const vuelta = frac(valor);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * e})`} opacity={Math.min(1, e * 1.5)}>
        <rect x={-34} y={-r - 70} width={68} height={50} rx={12} fill={color} />
        <circle r={r} fill="rgba(6,13,34,0.92)" stroke="rgba(255,255,255,0.14)" strokeWidth={28} />
        <circle r={r} fill="none" stroke={color} strokeWidth={28} strokeLinecap="round" strokeDasharray={P} strokeDashoffset={P * (1 - (valor >= maximo ? 1 : vuelta))} transform="rotate(-90)" style={{ filter: `drop-shadow(0 0 16px ${color})` }} />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} y1={-r + 34} x2={0} y2={-r + (i % 3 === 0 ? 70 : 52)} stroke="#fff" strokeOpacity={0.5} strokeWidth={6} transform={`rotate(${i * 30})`} strokeLinecap="round" />
        ))}
        <line x1={0} y1={0} x2={0} y2={-r + 80} stroke={color} strokeWidth={10} strokeLinecap="round" transform={`rotate(${valor * 360})`} opacity={0.45} />
        <text y={r * 0.22} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={r * 0.82} fill="#fff">
          {texto}
        </text>
        <text y={r * 0.56} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={800} fontSize={r * 0.17} fill={color} letterSpacing={6}>
          {sub}
        </text>
      </g>
    </svg>
  );
};

// ---------- franjas de advertencia ----------
export const Franjas: React.FC<{ y: number; alto?: number; aparece: number; dir?: 1 | -1 }> = ({ y, alto = 54, aparece, dir = 1 }) => {
  const f = useCurrentFrame();
  const e = lin(f, aparece, aparece + 8, 0, 1, Easing.out(Easing.cubic));
  if (e <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: y,
        width: 1080,
        height: alto,
        background: "repeating-linear-gradient(-45deg, #FFD34D 0 34px, #0B0B0B 34px 68px)",
        backgroundPosition: `${dir * f * 4}px 0`,
        transform: `scaleX(${e})`,
        boxShadow: "0 0 30px rgba(255,211,77,0.5)",
      }}
    />
  );
};

// Transición de barrido entre dos estados de una misma escena (sale a la izquierda, entra por la derecha).
export const usoBarrido = (f: number, en: number) => {
  const sale = lin(f, en - 6, en + 2, 0, 1, Easing.in(Easing.cubic));
  const entra = lin(f, en, en + 9, 0, 1, Easing.out(Easing.cubic));
  return {
    antes: { opacity: 1 - sale, transform: `translateX(${-500 * sale}px) skewX(${12 * sale}deg)`, filter: sale > 0.02 ? `blur(${10 * sale}px)` : undefined } as React.CSSProperties,
    despues: { opacity: entra, transform: `translateX(${600 * (1 - entra)}px) skewX(${-12 * (1 - entra)}deg)`, filter: entra < 0.98 ? `blur(${10 * (1 - entra)}px)` : undefined } as React.CSSProperties,
    mostrarAntes: sale < 1,
    mostrarDespues: f >= en,
  };
};
