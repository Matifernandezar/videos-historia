// Piezas propias del canal "El pasado del pasado" (reutilizables en todos los videos).
// Paleta oficial: azul nocturno #0B132B, pergamino #F4ECD8, dorado cálido #D4AF37.
// Todo se anima por frames (sin CSS animations). Ilustraciones originales.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import canal from "../../../config/canal.json";
import { FUENTE_SERIFA, FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { lerp, LibroAntiguo, Renglones, Textura } from "../jesus-12-30/escenarios";
import { azar, Polvo } from "../ambiente";
import { Sfx } from "../comun";

export const HIST = {
  noche: "#0B132B",
  noche2: "#1C2541",
  noche3: "#3A506B",
  pergamino: "#F4ECD8",
  pergaminoOsc: "#D9CBA8",
  dorado: "#D4AF37",
  doradoClaro: "#F0D77A",
  doradoOsc: "#9C7C1E",
  acero: "#7E9CC6",
  tinta: "#2B2118",
};

const uid = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");

// 301200 → "301.200"
export const miles = (n: number) => {
  const s = Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (n < 0 ? "-" : "") + s;
};

// Puntos de una curva suave (Catmull-Rom) que pasa por los puntos de control.
export const curvaSuave = (ctrl: [number, number][], pasos = 16): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
    for (let k = 0; k < pasos; k++) {
      const t = k / pasos, t2 = t * t, t3 = t2 * t;
      const c = (a: number, b: number, cc: number, d: number) => 0.5 * (2 * b + (-a + cc) * t + (2 * a - 5 * b + 4 * cc - d) * t2 + (-a + 3 * b - 3 * cc + d) * t3);
      out.push([c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(ctrl[ctrl.length - 1]);
  return out;
};

// ---------- edificio neoclásico (silueta con filos dorados) ----------
// Centrado en `cx`, apoyado en `base`. Va dentro de un <svg>.
export const EdificioNeoclasico: React.FC<{ cx: number; base: number; w: number; luz?: number; rotulo?: string; columnas?: number }> = ({ cx, base, w, luz = 1, rotulo = "BANCO CENTRAL", columnas = 6 }) => {
  const id = uid();
  const h = w * 0.74;
  const x0 = cx - w / 2;
  const top = base - h;
  const filo = { stroke: HIST.dorado, strokeOpacity: 0.35 + 0.4 * luz, strokeWidth: Math.max(1.5, w * 0.004) };
  const colTop = top + h * 0.27;
  const colBot = base - h * 0.12;
  const anchoCol = w * 0.062;
  const xs = Array.from({ length: columnas }, (_, i) => x0 + w * 0.09 + (i * (w * 0.82)) / (columnas - 1));
  return (
    <g>
      <defs>
        <linearGradient id={`ed-p-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2C3B63" />
          <stop offset="100%" stopColor="#151E3A" />
        </linearGradient>
        <linearGradient id={`ed-c-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1A2442" />
          <stop offset="45%" stopColor="#3A4C78" />
          <stop offset="100%" stopColor="#18213D" />
        </linearGradient>
        <radialGradient id={`ed-l-${id}`} cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor={HIST.doradoClaro} stopOpacity={0.85} />
          <stop offset="100%" stopColor={HIST.dorado} stopOpacity={0.15} />
        </radialGradient>
      </defs>
      {/* muro de fondo */}
      <rect x={x0 + w * 0.05} y={colTop} width={w * 0.9} height={colBot - colTop} fill={`url(#ed-p-${id})`} />
      {/* puertas y ventanas iluminadas entre columnas */}
      {xs.slice(0, -1).map((x, i) => {
        const cxv = (x + xs[i + 1]) / 2;
        const ancho = (xs[i + 1] - x) * 0.46;
        const alto = (colBot - colTop) * (i === 2 ? 0.62 : 0.44);
        const y = colBot - alto - (i === 2 ? 0 : (colBot - colTop) * 0.14);
        return <rect key={i} x={cxv - ancho / 2} y={y} width={ancho} height={alto} rx={ancho * 0.5 * (i === 2 ? 1 : 0.15)} fill={`url(#ed-l-${id})`} opacity={0.35 + 0.55 * luz} />;
      })}
      {/* columnas */}
      {xs.map((x, i) => (
        <g key={i}>
          <rect x={x - anchoCol / 2} y={colTop} width={anchoCol} height={colBot - colTop} fill={`url(#ed-c-${id})`} {...filo} />
          {[0.3, 0.5, 0.7].map((k) => (
            <line key={k} x1={x - anchoCol / 2 + anchoCol * k} y1={colTop + 6} x2={x - anchoCol / 2 + anchoCol * k} y2={colBot - 6} stroke="#0E1630" strokeWidth={1.4} opacity={0.6} />
          ))}
          <rect x={x - anchoCol * 0.85} y={colTop - h * 0.025} width={anchoCol * 1.7} height={h * 0.03} fill="#33456F" {...filo} />
          <rect x={x - anchoCol * 0.75} y={colBot} width={anchoCol * 1.5} height={h * 0.025} fill="#33456F" {...filo} />
        </g>
      ))}
      {/* entablamento con rótulo */}
      <rect x={x0 + w * 0.02} y={top + h * 0.14} width={w * 0.96} height={h * 0.105} fill="#24325A" {...filo} />
      <text x={cx} y={top + h * 0.215} textAnchor="middle" fontFamily={FUENTE_SERIFA} fontWeight={700} fontSize={w * 0.052} letterSpacing={w * 0.012} fill={HIST.dorado} opacity={0.55 + 0.45 * luz}>
        {rotulo}
      </text>
      {/* cornisa y ático */}
      <rect x={x0 - w * 0.01} y={top + h * 0.1} width={w * 1.02} height={h * 0.045} fill="#2E3E68" {...filo} />
      <rect x={x0 + w * 0.08} y={top} width={w * 0.84} height={h * 0.1} fill="#1E2A4C" {...filo} />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={x0 + w * 0.1 + i * (w * 0.8) / 14} y={top + h * 0.03} width={w * 0.025} height={h * 0.05} fill="#0E1630" opacity={0.7} />
      ))}
      {/* basamento y escalinata */}
      <rect x={x0 + w * 0.01} y={colBot + h * 0.025} width={w * 0.98} height={h * 0.035} fill="#2A3964" {...filo} />
      {[0, 1, 2].map((k) => (
        <rect key={k} x={x0 - w * 0.02 * (k + 1)} y={colBot + h * 0.06 + k * h * 0.02} width={w * (1 + 0.04 * (k + 1))} height={h * 0.02} fill={k % 2 ? "#26355D" : "#1F2C50"} {...filo} />
      ))}
    </g>
  );
};

// ---------- globo terráqueo estilizado (deuda externa, comercio, mundo) ----------
export const Globo: React.FC<{ cx: number; cy: number; r: number; color?: string; fondo?: string; giro?: number }> = ({ cx, cy, r, color = HIST.acero, fondo = HIST.noche2, giro = 0 }) => {
  const id = uid();
  return (
    <g>
      <defs>
        <clipPath id={`gl-${id}`}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill={fondo} stroke={color} strokeWidth={r * 0.06} />
      <g clipPath={`url(#gl-${id})`} stroke={color} strokeWidth={r * 0.025} fill="none" opacity={0.85}>
        {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
          <ellipse key={k} cx={cx} cy={cy + k * r} rx={r * Math.sqrt(1 - k * k)} ry={r * 0.08} />
        ))}
        {[0, 1, 2, 3].map((k) => {
          const fase = ((k / 4 + giro) % 1) * Math.PI;
          return <ellipse key={k} cx={cx} cy={cy} rx={Math.abs(Math.cos(fase)) * r} ry={r} />;
        })}
      </g>
      <circle cx={cx - r * 0.35} cy={cy - r * 0.4} r={r * 0.18} fill="#FFFFFF" opacity={0.08} />
    </g>
  );
};

// ---------- flujo de monedas entre dos puntos ----------
// `t` = tiempo propio del flujo (el que llama lo congela, lo acelera o lo invierte). `fuerza` 0–1 = cuántas monedas se ven.
export const FlujoMonedas: React.FC<{ a: [number, number]; b: [number, number]; t: number; n?: number; periodo?: number; ancho?: number; color?: string; fuerza?: number; tam?: number; semilla?: number; opacidad?: number }> = ({
  a,
  b,
  t,
  n = 26,
  periodo = 50,
  ancho = 40,
  color = HIST.dorado,
  fuerza = 1,
  tam = 10,
  semilla = 0,
  opacidad = 1,
}) => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L;
  return (
    <g opacity={opacidad}>
      {Array.from({ length: n }, (_, i) => {
        if (azar(i * 7 + semilla) > fuerza) return null;
        const fase = (((t / periodo + azar(i * 3 + semilla)) % 1) + 1) % 1;
        const lat = (azar(i * 11 + semilla) - 0.5) * ancho + Math.sin(t / 9 + i) * ancho * 0.12;
        const x = a[0] + dx * fase + nx * lat;
        const y = a[1] + dy * fase + ny * lat;
        const op = Math.min(1, fase * 6) * Math.min(1, (1 - fase) * 6);
        const r = tam * (0.7 + 0.5 * azar(i * 13 + semilla));
        const gira = Math.abs(Math.cos(t / 7 + i));
        return (
          <g key={i} opacity={op}>
            <ellipse cx={x} cy={y} rx={r * (0.35 + 0.65 * gira)} ry={r} fill={color} />
            <ellipse cx={x} cy={y} rx={r * (0.35 + 0.65 * gira) * 0.6} ry={r * 0.6} fill="none" stroke="#FFF4C8" strokeWidth={1.2} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

// ---------- sello circular que "golpea" en el frame `golpe` ----------
// Se dibuja centrado en (x, y) en coordenadas de pantalla (o del contenedor).
export const Sello: React.FC<{ x: number; y: number; r: number; arriba: string; centro: string; chico?: string; golpe: number; color?: string; fondo?: string }> = ({
  x,
  y,
  r,
  arriba,
  centro,
  chico,
  golpe,
  color = HIST.dorado,
  fondo = "rgba(11,19,43,0.92)",
}) => {
  const f = useCurrentFrame();
  const id = uid();
  if (f < golpe - 6) return null;
  const e = lerp(f, golpe - 6, golpe, 0, 1, Easing.in(Easing.quad));
  const escala = 2.3 - 1.3 * e + (f > golpe ? Math.sin((f - golpe) * 0.9) * 0.04 * Math.max(0, 1 - (f - golpe) / 12) : 0);
  const onda = lerp(f, golpe, golpe + 18, 0, 1, Easing.out(Easing.cubic));
  const lado = r * 2.8;
  return (
    <svg width={lado} height={lado} viewBox={`${-lado / 2} ${-lado / 2} ${lado} ${lado}`} style={{ position: "absolute", left: x - lado / 2, top: y - lado / 2, overflow: "visible", opacity: Math.min(1, e * 1.4) }}>
      <defs>
        <path id={`se-${id}`} d={`M ${-r * 0.74} 0 A ${r * 0.74} ${r * 0.74} 0 1 1 ${r * 0.74} 0`} />
      </defs>
      {f >= golpe ? <circle r={r * (1 + 0.5 * onda)} fill="none" stroke={color} strokeWidth={6} opacity={0.7 * (1 - onda)} /> : null}
      <g transform={`scale(${escala}) rotate(-8)`}>
        <circle r={r} fill={fondo} stroke={color} strokeWidth={r * 0.07} />
        <circle r={r * 0.88} fill="none" stroke={color} strokeWidth={r * 0.02} />
        <circle r={r * 0.58} fill="none" stroke={color} strokeWidth={r * 0.02} />
        <text fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={r * 0.15} letterSpacing={r * 0.03} fill={color}>
          <textPath href={`#se-${id}`} startOffset="50%" textAnchor="middle">
            {arriba}
          </textPath>
        </text>
        {chico ? (
          <text y={-r * 0.16} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={r * 0.16} letterSpacing={r * 0.03} fill={color}>
            {chico}
          </text>
        ) : null}
        <text y={r * (chico ? 0.17 : 0.1)} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={r * 0.29} fill={color}>
          {centro}
        </text>
        {[-1, 1].map((s) => (
          <path key={s} d={`M ${s * r * 0.8} ${r * 0.22} l ${s * r * 0.05} ${r * 0.05} l ${-s * r * 0.05} ${r * 0.05} l ${-s * r * 0.05} ${-r * 0.05} Z`} fill={color} />
        ))}
      </g>
    </svg>
  );
};

// ---------- placa / documento de pergamino ----------
export const Placa: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode; brillo?: number }> = ({ x, y, w, h, rot = 0, children, brillo = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - h / 2,
      width: w,
      height: h,
      transform: `rotate(${rot}deg)`,
      borderRadius: 14,
      background: "linear-gradient(160deg, #F8F1E0 0%, #F4ECD8 45%, #E4D6B6 100%)",
      boxShadow: `0 24px 50px rgba(0,0,0,0.5), 0 0 ${40 * brillo}px rgba(212,175,55,${0.7 * brillo}), inset 0 0 40px rgba(156,124,30,0.25)`,
      border: `3px solid ${HIST.doradoOsc}`,
      overflow: "hidden",
    }}
  >
    <div style={{ position: "absolute", inset: 12, border: `2px solid rgba(156,124,30,0.55)`, borderRadius: 8 }} />
    {children}
  </div>
);

// ---------- cierre de marca del canal: hilo dorado + libro + nombre y lema ----------
// `desde` = frame local en que empieza. Dura ~4–6 s. Cubre toda la pantalla.
const HILO: [number, number][] = curvaSuave([
  [-60, 1600],
  [110, 1530],
  [185, 1390],
  [192, 1190],
  [215, 1020],
  [300, 952],
  [480, 938],
  [820, 938],
]);

// Tapa del libro del canal: marco dorado y un hilo que atraviesa un círculo (sin símbolos religiosos).
export const TapaHistoria: React.FC<{ w?: number; h?: number }> = ({ w = 400, h = 540 }) => (
  <svg width={w} height={h + 16}>
    <rect x={30} y={38} width={w - 70} height={h - 60} rx={10} fill="none" stroke={HIST.dorado} strokeWidth={6} opacity={0.85} />
    <rect x={50} y={58} width={w - 110} height={h - 100} rx={8} fill="none" stroke={HIST.dorado} strokeWidth={2} opacity={0.6} />
    <circle cx={w / 2 - 5} cy={h / 2 + 8} r={50} fill="none" stroke={HIST.dorado} strokeWidth={5} />
    <path d={`M ${w / 2 - 75} ${h / 2 + 30} C ${w / 2 - 40} ${h / 2 - 40}, ${w / 2 + 20} ${h / 2 + 60}, ${w / 2 + 65} ${h / 2 - 14}`} fill="none" stroke={HIST.doradoClaro} strokeWidth={5} strokeLinecap="round" />
  </svg>
);

export const CierreCanal: React.FC<{ desde: number; lema?: string }> = ({ desde, lema }) => {
  const f0 = useCurrentFrame();
  const f = f0 - desde;
  const id = uid();
  if (f < 0) return null;
  const fundido = lerp(f, 0, 12, 0, 1);
  const luz = lerp(f, 4, 40, 0, 1);
  const hilo = lerp(f, 6, 52, 0, 1, Easing.inOut(Easing.quad));
  const apertura = lerp(f, 22, 54, 0, 1);
  const titulo = lerp(f, 40, 58, 0, 1, Easing.out(Easing.cubic));
  const lemaOp = lerp(f, 56, 72, 0, 1);
  const n = Math.max(2, Math.round(HILO.length * hilo));
  const pts = HILO.slice(0, n);
  const punta = pts[pts.length - 1];
  const nombre = String(canal.nombre ?? "");
  const partes = nombre.split(" ");
  const linea1 = partes.slice(0, 2).join(" ");
  const linea2 = partes.slice(2).join(" ");
  return (
    <AbsoluteFill style={{ opacity: fundido, background: `radial-gradient(ellipse at 50% 58%, ${HIST.noche3} 0%, ${HIST.noche} 68%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: luz }}>
        <defs>
          <radialGradient id={`cc-luz-${id}`} cx="50%" cy="60%" r="45%">
            <stop offset="0%" stopColor="#FFE9B0" stopOpacity={0.7} />
            <stop offset="100%" stopColor="#FFE9B0" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={540} cy={1160} r={720} fill={`url(#cc-luz-${id})`} />
        {Array.from({ length: 9 }, (_, i) => {
          const a = ((-150 + i * 15 + Math.sin(f / 30 + i) * 2) * Math.PI) / 180;
          return <path key={i} d={`M 540 1160 L ${540 + Math.cos(a - 0.04) * 1100} ${1160 + Math.sin(a - 0.04) * 1100} L ${540 + Math.cos(a + 0.04) * 1100} ${1160 + Math.sin(a + 0.04) * 1100} Z`} fill="#FFE9B0" opacity={0.09} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 540, top: 1210 + Math.sin(f / 40) * 4, opacity: apertura > 0 ? 1 : 0 }}>
        <LibroAntiguo apertura={apertura} w={300} h={380} color="#3A2A1C" tapa={<TapaHistoria w={300} h={380} />} izquierda={<Renglones x={36} y={46} ancho={228} n={9} paso={32} />} derecha={<Renglones x={36} y={46} ancho={228} n={9} paso={32} />} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={HIST.doradoOsc} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={HIST.dorado} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#FFF1B8" strokeWidth={1.6} strokeLinecap="round" opacity={0.8} />
        {hilo < 1 ? <circle cx={punta[0]} cy={punta[1]} r={11} fill="#FFF1B8" opacity={0.9} /> : null}
        {hilo < 1 ? <circle cx={punta[0]} cy={punta[1]} r={26} fill="#FFE08A" opacity={0.25} /> : null}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", opacity: titulo, translate: `0px ${(1 - titulo) * 40}px` }}>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 116, lineHeight: 1.0, color: HIST.pergamino, textShadow: "0 0 40px rgba(212,175,55,0.5), 0 8px 20px rgba(0,0,0,0.5)" }}>
          {linea1}
          <br />
          <span style={{ color: HIST.dorado }}>{linea2}</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 850, textAlign: "center", opacity: lemaOp, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 56, whiteSpace: "nowrap", color: HIST.pergamino, letterSpacing: 1 }}>
        {lema ?? String(canal.lema ?? "")}
      </div>
      <Polvo x={140} y={300} ancho={800} alto={1200} n={14} semilla={3} />
      <Textura fuerza={0.7} />
      <Sfx archivo="brillo" en={desde + 6} volumen={0.2} />
      <Sfx archivo="pagina" en={desde + 24} volumen={0.35} />
      <Sfx archivo="brillo" en={desde + 42} volumen={0.25} />
    </AbsoluteFill>
  );
};
