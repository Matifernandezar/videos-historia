// Escenas del Short "Más de US$ 300.000 millones del Banco Central al Tesoro (2003–2026)".
// Canal: El pasado del pasado. Paleta: #0B132B · #F4ECD8 · #D4AF37.
// Cifras: relevamiento de Eco Go sobre datos del BCRA (ver fuentes.md). Sin caricaturas ni recursos partidarios:
// cada gobierno se muestra igual (período, nombre y cifra), en orden cronológico.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import type { EscenaAnimada } from "../../video/tipos";
import { FUENTE_SERIFA, FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { Sfx, useFinDePalabra, useMomento } from "../comun";
import { Camara, Capa, lerp, Textura, type Toma } from "../jesus-12-30/escenarios";
import { azar, Polvo } from "../ambiente";
import { CierreCanal, EdificioNeoclasico, FlujoMonedas, Globo, HIST, miles, Placa, Sello } from "../historia/piezas";

type PropsEscena = { escena: EscenaAnimada };
const SUAVE = Easing.inOut(Easing.cubic);
const SALE = Easing.out(Easing.cubic);
const uid = () => React.useId().replace(/[^a-zA-Z0-9]/g, "");

// Tomas con frames estrictamente crecientes (por si dos palabras caen muy juntas).
const tomas = (t: Toma[]): Toma[] => {
  const out: Toma[] = [];
  for (const x of t) out.push({ ...x, f: out.length ? Math.max(out[out.length - 1].f + 1, x.f) : x.f });
  return out;
};

// ---------- pastilla de dato ----------
const Chip: React.FC<{ texto: React.ReactNode; aparece: number; y?: number; tam?: number; hasta?: number; borde?: string }> = ({ texto, aparece, y = 340, tam = 44, hasta = 99999, borde = HIST.dorado }) => {
  const f = useCurrentFrame();
  const o = lerp(f, aparece, aparece + 10, 0, 1) * (1 - lerp(f, hasta, hasta + 8, 0, 1));
  if (o <= 0) return null;
  const sube = lerp(f, aparece, aparece + 14, 24, 0, SALE);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y + sube, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ padding: `${tam * 0.28}px ${tam * 0.7}px`, borderRadius: 999, background: "rgba(11,19,43,0.93)", border: `4px solid ${borde}`, boxShadow: "0 12px 30px rgba(0,0,0,0.5)", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: tam, color: HIST.pergamino, whiteSpace: "nowrap", letterSpacing: 0.4 }}>{texto}</div>
    </div>
  );
};

const Oro: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: HIST.dorado }}>{children}</span>;

// Encabezado fijo de las barras cronológicas (con la fuente, discreta).
const Encabezado: React.FC<{ aparece?: number }> = ({ aparece = -20 }) => {
  const f = useCurrentFrame();
  const o = lerp(f, aparece, aparece + 12, 0, 1);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 168, textAlign: "center", opacity: o }}>
      <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 800, fontSize: 50, color: HIST.pergamino, letterSpacing: 0.5 }}>
        Del <Oro>Banco Central</Oro> al Tesoro
      </div>
      <div style={{ marginTop: 8, fontFamily: FUENTE_TEXTO, fontWeight: 600, fontSize: 30, color: HIST.pergamino, opacity: 0.72 }}>Fuente: Eco Go / BCRA · en dólares</div>
    </div>
  );
};

// ---------- cielo con estrellas y ciudad lejana ----------
const Estrellas: React.FC<{ n?: number; x0?: number; ancho?: number; y0?: number; alto?: number }> = ({ n = 70, x0 = -300, ancho = 1700, y0 = -300, alto = 1100 }) => {
  const f = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={10} height={10}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={x0 + azar(i * 3) * ancho} cy={y0 + azar(i * 5) * alto} r={0.8 + azar(i) * 1.8} fill={HIST.pergamino} opacity={(0.25 + 0.5 * azar(i * 2)) * (0.65 + 0.35 * Math.sin(f / 18 + i))} />
      ))}
    </svg>
  );
};

const Ciudad: React.FC<{ base: number; desde: number; hasta: number; semilla?: number; color?: string }> = ({ base, desde, hasta, semilla = 0, color = "#131C3A" }) => {
  const eds: { x: number; w: number; h: number; i: number }[] = [];
  let x = desde;
  let i = 0;
  while (x < hasta) {
    const w = 60 + azar(i * 5 + semilla) * 90;
    const h = 120 + azar(i * 7 + semilla) * 300;
    eds.push({ x, w, h, i });
    x += w + 8;
    i++;
  }
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={10} height={10}>
      {eds.map((e) => (
        <g key={e.i}>
          <rect x={e.x} y={base - e.h} width={e.w} height={e.h + 400} fill={color} />
          {Array.from({ length: Math.floor(e.h / 46) * 3 }, (_, k) => {
            const col = k % 3;
            const fila = Math.floor(k / 3);
            if (azar(e.i * 31 + k) > 0.3) return null;
            return <rect key={k} x={e.x + 10 + col * (e.w - 20) / 3} y={base - e.h + 18 + fila * 46} width={(e.w - 40) / 3} height={16} fill={HIST.doradoClaro} opacity={0.22} />;
          })}
        </g>
      ))}
    </svg>
  );
};

// ================= 1. GANCHO =================
const Gancho: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const fFinDolares = useFinDePalabra("dólares", 0.5);
  const fBanco = useMomento("Banco", 0.55);
  const fLey = useMomento("ley", 0.8);
  const p = lerp(f, -4, fFinDolares, 0, 1, Easing.out(Easing.cubic));
  const valor = 300000 * p;
  const tFlujo = Math.min(f, fLey) * 1.6;
  const golpeado = f >= fLey;
  const temblor = golpeado && f < fLey + 14 ? Math.sin((f - fLey) * 2.4) * (14 - (f - fLey)) * 1.1 : 0;
  const luz = 0.45 + 0.55 * lerp(f, fBanco - 6, fBanco + 14, 0, 1);
  const oscurece = lerp(f, fLey, fLey + 10, 0, 0.5);
  const destello = golpeado ? Math.max(0, 1 - (f - fLey) / 10) : 0;
  const flujoOp = 1 - lerp(f, fLey + 4, fLey + 26, 0, 1) * 0.85;
  const banda = lerp(f, fLey + 6, fLey + 18, 0, 1, SALE);
  return (
    <AbsoluteFill style={{ background: HIST.noche }}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${temblor}px, ${temblor * 0.6}px)` }}>
        <Camara tomas={tomas([{ f: 0, x: 520, y: 1010, z: 1.2 }, { f: fBanco, x: 545, y: 990, z: 1.1 }, { f: fLey, x: 560, y: 980, z: 1.04 }, { f: fLey + 60, x: 555, y: 975, z: 1.08 }])}>
          <Capa k={0.2}>
            <div style={{ position: "absolute", left: -500, top: -600, width: 2080, height: 1900, background: `linear-gradient(180deg, ${HIST.noche} 0%, #142048 70%, #24325E 100%)` }} />
            <Estrellas />
          </Capa>
          <Capa k={0.5}>
            <Ciudad base={1300} desde={-400} hasta={1500} semilla={4} />
          </Capa>
          <Capa k={1}>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={10} height={10}>
              <defs>
                <linearGradient id="g-haz" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={HIST.doradoClaro} stopOpacity={0.05} />
                  <stop offset="100%" stopColor={HIST.dorado} stopOpacity={0.32} />
                </linearGradient>
              </defs>
              <path d="M 440 -400 L 640 -400 L 980 1300 L 100 1300 Z" fill="url(#g-haz)" opacity={0.6 + 0.4 * luz} />
              <rect x={-600} y={1300} width={2400} height={700} fill="#0A1024" />
              <EdificioNeoclasico cx={540} base={1300} w={760} luz={luz} />
              <FlujoMonedas a={[440, 760]} b={[300, 40]} t={tFlujo} n={16} periodo={46} ancho={60} semilla={1} opacidad={flujoOp} />
              <FlujoMonedas a={[540, 740]} b={[540, -40]} t={tFlujo} n={18} periodo={42} ancho={70} semilla={7} opacidad={flujoOp} />
              <FlujoMonedas a={[640, 760]} b={[790, 40]} t={tFlujo} n={16} periodo={48} ancho={60} semilla={13} opacidad={flujoOp} />
            </svg>
          </Capa>
          <Capa k={1.25}>
            <Polvo x={60} y={500} ancho={960} alto={900} n={16} semilla={2} color={HIST.doradoClaro} />
          </Capa>
        </Camara>
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,19,43,0.92) 0%, rgba(11,19,43,0.55) 24%, rgba(11,19,43,0) 36%)" }} />
      <AbsoluteFill style={{ background: `rgba(5,9,22,${oscurece})` }} />
      {/* contador */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, color: HIST.pergamino, textShadow: `0 8px 24px rgba(0,0,0,0.6), 0 0 ${30 + 60 * destello}px rgba(212,175,55,${0.35 + 0.5 * destello})` }}>
        <div style={{ fontSize: 64, lineHeight: 1, letterSpacing: 2 }}>
          +<Oro>US$</Oro>
        </div>
        <div style={{ fontSize: 176, lineHeight: 1.02, color: HIST.dorado, fontVariantNumeric: "tabular-nums", letterSpacing: 2 }}>{miles(valor)}</div>
        <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: 6 }}>MILLONES</div>
      </div>
      <Sello x={540} y={1010} r={165} arriba="CARTA ORGÁNICA" chico="LEY" centro="27.833" golpe={fLey} />
      {banda > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1218, display: "flex", justifyContent: "center", opacity: banda, transform: `scale(${0.85 + 0.15 * banda})` }}>
          <div style={{ padding: "12px 40px", borderRadius: 14, background: HIST.dorado, color: HIST.noche, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 70, letterSpacing: 2, boxShadow: "0 14px 40px rgba(0,0,0,0.55)" }}>Y AYER SE PROHIBIÓ</div>
        </div>
      ) : null}
      <Textura fuerza={0.8} />
      <Sfx archivo="cuenta" en={0} volumen={0.22} />
      <Sfx archivo="whoosh" en={fLey - 7} volumen={0.25} />
      <Sfx archivo="marca" en={fLey} volumen={0.5} />
    </AbsoluteFill>
  );
};

// ---------- íconos de los tres mecanismos ----------
const IconoEmision: React.FC = () => (
  <svg width={170} height={130} viewBox="0 0 170 130">
    {[0, 1, 2].map((k) => (
      <g key={k} transform={`translate(${14 + k * 10} ${18 + k * 18})`}>
        <rect width={124} height={64} rx={6} fill={k === 2 ? "#EADBB4" : "#DCCB9F"} stroke={HIST.doradoOsc} strokeWidth={3} />
        <circle cx={62} cy={32} r={18} fill="none" stroke={HIST.doradoOsc} strokeWidth={3} />
        <text x={62} y={41} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={26} fill={HIST.tinta}>$</text>
      </g>
    ))}
  </svg>
);
const IconoUtilidades: React.FC = () => (
  <svg width={170} height={130} viewBox="0 0 170 130">
    {[0, 1, 2, 3].map((k) => (
      <ellipse key={k} cx={56} cy={108 - k * 16} rx={38} ry={11} fill={k === 3 ? HIST.doradoClaro : HIST.dorado} stroke={HIST.doradoOsc} strokeWidth={3} />
    ))}
    <path d="M 100 92 C 120 80, 128 54, 138 30" fill="none" stroke={HIST.tinta} strokeWidth={6} strokeLinecap="round" />
    <path d="M 124 32 L 140 22 L 146 42" fill="none" stroke={HIST.tinta} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconoLetras: React.FC = () => (
  <svg width={170} height={130} viewBox="0 0 170 130">
    <rect x={38} y={8} width={92} height={114} rx={6} fill="#EADBB4" stroke={HIST.doradoOsc} strokeWidth={3} />
    {[0, 1, 2, 3].map((k) => (
      <line key={k} x1={52} y1={30 + k * 16} x2={116} y2={30 + k * 16} stroke={HIST.tinta} strokeWidth={3} opacity={0.5} />
    ))}
    <rect x={98} y={74} width={48} height={40} rx={6} fill={HIST.dorado} stroke={HIST.tinta} strokeWidth={3} />
    <path d="M 108 74 L 108 64 A 14 14 0 0 1 136 64 L 136 74" fill="none" stroke={HIST.tinta} strokeWidth={5} />
    <circle cx={122} cy={92} r={5} fill={HIST.tinta} />
  </svg>
);

const Tarjeta: React.FC<{ x: number; y: number; rot: number; aparece: number; nombra: number; icono: React.ReactNode; titulo: string; sub: string }> = ({ x, y, rot, aparece, nombra, icono, titulo, sub }) => {
  const f = useCurrentFrame();
  const e = lerp(f, aparece, aparece + 16, 0, 1, SALE);
  if (e <= 0) return null;
  const on = lerp(f, nombra - 3, nombra + 9, 0, 1, SALE);
  const pulso = f >= nombra ? Math.max(0, 1 - (f - nombra) / 24) : 0;
  const px = 540 + (x - 540) * e;
  const py = 960 + (y - 960) * e;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${px}px, ${py}px) scale(${(0.6 + 0.4 * e) * (1 + 0.06 * on)})` }}>
      <Placa x={0} y={0} w={280} h={360} rot={rot * e} brillo={0.25 * on + 0.75 * pulso}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, display: "flex", justifyContent: "center", opacity: 0.25 + 0.75 * on, transform: `scale(${0.85 + 0.15 * on})` }}>{icono}</div>
        <div style={{ position: "absolute", left: 10, right: 10, top: 200, textAlign: "center", opacity: on, transform: `translateY(${(1 - on) * 16}px)` }}>
          <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 40, color: HIST.tinta, letterSpacing: 0.5 }}>{titulo}</div>
          <div style={{ marginTop: 6, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 27, color: HIST.doradoOsc }}>{sub}</div>
        </div>
      </Placa>
    </div>
  );
};

// ================= 2. LOS TRES MECANISMOS =================
const Mecanismos: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fRelev = useMomento("relevamiento", 0.1);
  const fEco = useMomento("Eco", 0.2);
  const fOfi = useMomento("oficiales", 0.35);
  const fTres = useMomento("tres", 0.5);
  const fEmi = useMomento("emisión", 0.62);
  const fUti = useMomento("utilidades", 0.76);
  const fLet = useMomento("letras", 0.86);
  const sello = lerp(f, 0, 14, 0, 1, Easing.in(Easing.quad));
  const doc = lerp(f, 4, 22, 0, 1, SALE) * (1 - lerp(f, fTres - 2, fTres + 10, 0, 1));
  const escribe = lerp(f, fOfi - 4, fOfi + 40, 0, 1, Easing.linear);
  const lupaX = 300 + 300 * (0.5 + 0.5 * Math.sin(f / 16));
  const lupaY = 1000 + 90 * Math.sin(f / 23);
  const titulo = lerp(f, fTres, fTres + 12, 0, 1, SALE);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 70% at 50% 52%, #1A2448 0%, ${HIST.noche} 72%)` }}>
      <Estrellas n={40} x0={0} ancho={1080} y0={0} alto={1900} />
      <Camara tomas={tomas([{ f: 0, x: 540, y: 960, z: 1.0 }, { f: fTres, x: 540, y: 960, z: 1.04 }, { f: fEmi, x: 380, y: 980, z: 1.13 }, { f: fUti, x: 540, y: 970, z: 1.13 }, { f: fLet, x: 700, y: 980, z: 1.13 }, { f: Math.max(fLet + 50, duracion - 10), x: 540, y: 965, z: 1.03 }])}>
        {/* sello que viene del gancho y se achica (corte por forma) */}
        {sello < 1 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${1 - 0.8 * sello}) rotate(${-40 * sello}deg)`, transformOrigin: "540px 1010px", opacity: 1 - sello }}>
            <Sello x={540} y={1010} r={165} arriba="CARTA ORGÁNICA" chico="LEY" centro="27.833" golpe={-60} />
          </div>
        ) : null}
        {/* el relevamiento */}
        {doc > 0 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: Math.min(1, doc * 1.4), transform: `scale(${0.3 + 0.7 * lerp(f, 4, 22, 0, 1, SALE)})`, transformOrigin: "540px 1000px" }}>
            <Placa x={540} y={1000} w={620} h={720} rot={-2}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 54, textAlign: "center", fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 52, color: HIST.tinta, letterSpacing: 3, opacity: lerp(f, fRelev - 4, fRelev + 8, 0.35, 1) }}>RELEVAMIENTO</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 56, color: HIST.doradoOsc, opacity: lerp(f, fEco - 2, fEco + 10, 0, 1) }}>Eco Go</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 210, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 32, color: HIST.tinta, opacity: lerp(f, fOfi - 4, fOfi + 8, 0, 0.85) }}>datos oficiales del BCRA · 2003–2026</div>
              <svg width={620} height={720} style={{ position: "absolute", left: 0, top: 0 }}>
                {Array.from({ length: 7 }, (_, k) => {
                  const pk = Math.max(0, Math.min(1, escribe * 7 - k));
                  const y = 300 + k * 52;
                  return (
                    <g key={k} opacity={pk > 0 ? 1 : 0}>
                      <line x1={70} y1={y} x2={70 + 230 * pk} y2={y} stroke={HIST.tinta} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
                      <rect x={330} y={y - 14} width={(40 + azar(k * 3) * 200) * pk} height={26} rx={5} fill={HIST.dorado} stroke={HIST.doradoOsc} strokeWidth={2} />
                    </g>
                  );
                })}
              </svg>
            </Placa>
            {f > fOfi ? (
              <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: lerp(f, fOfi, fOfi + 10, 0, 1) }}>
                <circle cx={lupaX} cy={lupaY} r={58} fill="rgba(244,236,216,0.18)" stroke={HIST.noche2} strokeWidth={12} />
                <circle cx={lupaX} cy={lupaY} r={58} fill="none" stroke={HIST.dorado} strokeWidth={4} />
                <line x1={lupaX + 42} y1={lupaY + 42} x2={lupaX + 100} y2={lupaY + 100} stroke={HIST.noche2} strokeWidth={20} strokeLinecap="round" />
              </svg>
            ) : null}
          </div>
        ) : null}
        {/* los tres documentos en abanico */}
        <Tarjeta x={290} y={1000} rot={-8} aparece={fTres - 2} nombra={fEmi} icono={<IconoEmision />} titulo="EMISIÓN" sub="directa" />
        <Tarjeta x={790} y={1000} rot={8} aparece={fTres + 4} nombra={fLet} icono={<IconoLetras />} titulo="LETRAS" sub="intransferibles" />
        <Tarjeta x={540} y={955} rot={0} aparece={fTres + 1} nombra={fUti} icono={<IconoUtilidades />} titulo="UTILIDADES" sub="transferidas" />
      </Camara>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,19,43,0.9) 0%, rgba(11,19,43,0) 26%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 176, textAlign: "center", opacity: 1 - titulo, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 64, color: HIST.pergamino }}>
        +<Oro>US$ 300.000</Oro> M
      </div>
      {titulo > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", opacity: titulo, transform: `scale(${0.9 + 0.1 * titulo})`, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 100, color: HIST.pergamino, letterSpacing: 1 }}>
          <Oro>3</Oro> MECANISMOS
        </div>
      ) : null}
      <Chip texto="Fuente: Eco Go / BCRA" aparece={fEco} y={300} tam={34} />
      <Textura fuerza={0.7} />
      <Sfx archivo="pagina" en={6} volumen={0.35} />
      <Sfx archivo="whoosh" en={fTres - 4} volumen={0.22} />
      <Sfx archivo="pagina" en={fEmi} volumen={0.3} />
      <Sfx archivo="pagina" en={fUti} volumen={0.3} />
      <Sfx archivo="pagina" en={fLet} volumen={0.3} />
    </AbsoluteFill>
  );
};

// ================= GRÁFICO CRONOLÓGICO (escenas 3 a 6) =================
const DATOS = [
  { per: "2003–2007", n1: "Néstor", n2: "Kirchner", v: 15.3 },
  { per: "2007–2011", n1: "Cristina F.", n2: "1.er mandato", v: 35.8 },
  { per: "2011–2015", n1: "Cristina F.", n2: "2.º mandato", v: 104.9 },
  { per: "2015–2019", n1: "Mauricio", n2: "Macri", v: 27.8 },
  { per: "2019–2023", n1: "Alberto", n2: "Fernández", v: 118.7 },
  { per: "2023–2026", n1: "Javier", n2: "Milei", v: -1.3 },
];
const BX = (i: number) => 150 + i * 200;
const BASE = 1060;
const KPX = 4.6;
const ANCHO_BARRA = 116;

const Grafico: React.FC<{ alt: number[]; resalta?: number; valores?: number[] }> = ({ alt, resalta = -1, valores }) => {
  const id = uid();
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={10} height={10}>
      <defs>
        <linearGradient id={`gb-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={HIST.doradoOsc} />
          <stop offset="35%" stopColor={HIST.doradoClaro} />
          <stop offset="70%" stopColor={HIST.dorado} />
          <stop offset="100%" stopColor={HIST.doradoOsc} />
        </linearGradient>
        <pattern id={`gp-${id}`} width={12} height={12} patternUnits="userSpaceOnUse">
          <path d="M 0 6 L 12 6" stroke="#FFF4D0" strokeWidth={1} opacity={0.35} />
          <circle cx={3} cy={2} r={0.9} fill="#7A5E12" opacity={0.4} />
        </pattern>
      </defs>
      {[25, 50, 75, 100].map((v) => (
        <line key={v} x1={40} y1={BASE - v * KPX} x2={1260} y2={BASE - v * KPX} stroke={HIST.pergamino} strokeWidth={1.5} strokeDasharray="6 10" opacity={0.12} />
      ))}
      <line x1={30} y1={BASE} x2={1270} y2={BASE} stroke={HIST.pergamino} strokeWidth={4} opacity={0.85} />
      {DATOS.map((d, i) => {
        const a = Math.max(0, Math.min(1, alt[i] ?? 0));
        const x = BX(i);
        const neg = d.v < 0;
        const h = neg ? 22 * a : d.v * KPX * a;
        const atenuada = resalta >= 0 && i !== resalta ? 0.5 : 1;
        const val = valores ? valores[i] ?? 0 : Math.min(1, Math.max(0, (a - 0.7) / 0.3));
        const yNum = neg ? BASE - 22 : BASE - h - 18;
        return (
          <g key={i}>
            <line x1={x} y1={BASE - 8} x2={x} y2={BASE + 8} stroke={HIST.pergamino} strokeWidth={3} opacity={0.6} />
            {a > 0.005 ? (
              <g opacity={atenuada}>
                <rect x={x - ANCHO_BARRA / 2} y={neg ? BASE : BASE - h} width={ANCHO_BARRA} height={h} rx={5} fill={neg ? HIST.pergamino : `url(#gb-${id})`} stroke={neg ? HIST.dorado : "none"} strokeWidth={3} />
                {!neg ? <rect x={x - ANCHO_BARRA / 2} y={BASE - h} width={ANCHO_BARRA} height={h} rx={5} fill={`url(#gp-${id})`} /> : null}
                {!neg ? <rect x={x - ANCHO_BARRA / 2} y={BASE - h} width={ANCHO_BARRA} height={Math.min(h, 6)} rx={3} fill="#FFF1B8" opacity={0.8} /> : null}
                {i === resalta && !neg ? <rect x={x - ANCHO_BARRA / 2 - 6} y={BASE - h - 6} width={ANCHO_BARRA + 12} height={h + 6} rx={8} fill="none" stroke={HIST.doradoClaro} strokeWidth={3} opacity={0.6} /> : null}
              </g>
            ) : null}
            {val > 0.01 ? (
              <g opacity={val}>
                <text x={x} y={yNum - 40} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={24} fill={HIST.pergamino} opacity={0.85}>
                  US$
                </text>
                <text x={x} y={yNum} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={36} fill={neg ? HIST.pergamino : HIST.doradoClaro}>
                  {miles(d.v * 1000)} M
                </text>
              </g>
            ) : null}
            <text x={x} y={BASE + 48} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={28} fill={HIST.pergamino} opacity={a > 0.005 ? 0.95 : 0.3}>
              {d.per}
            </text>
            <g opacity={Math.min(1, a * 3) * 0.78}>
              <text x={x} y={BASE + 80} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={600} fontSize={23} fill={HIST.pergamino}>
                {d.n1}
              </text>
              <text x={x} y={BASE + 106} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={600} fontSize={23} fill={HIST.pergamino}>
                {d.n2}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
};

// Fondo del gráfico: fachada lejana (paralaje) + motas doradas.
const FondoGrafico: React.FC = () => (
  <>
    <Capa k={0.35}>
      <div style={{ position: "absolute", left: -600, top: -400, width: 2600, height: 2800, background: `radial-gradient(ellipse 60% 45% at 45% 42%, #1B2550 0%, ${HIST.noche} 70%)` }} />
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 0.12 }} width={10} height={10}>
        <EdificioNeoclasico cx={620} base={1250} w={1300} luz={0.2} rotulo="" />
      </svg>
    </Capa>
    <Capa k={1.3}>
      <Polvo x={-100} y={300} ancho={1500} alto={1100} n={18} semilla={5} color={HIST.doradoClaro} />
    </Capa>
  </>
);

// ================= 3. 2003–2015 =================
const Kirchner: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fQuin = useMomento("quince", 0.12);
  const fFondo = useMomento("Fondo", 0.3);
  const fCris = useMomento("Cristina", 0.5);
  const fTrein = useMomento("treinta", 0.55);
  const fCiento = useMomento("ciento", 0.8);
  const a0 = lerp(f, fQuin - 4, fQuin + 26, 0, 1, SALE);
  const a1 = lerp(f, fTrein - 4, fTrein + 26, 0, 1, SALE);
  const a2 = lerp(f, fCiento - 4, fCiento + 36, 0, 1, SALE);
  const resalta = f < fCris ? 0 : f < fCiento - 4 ? 1 : 2;
  const nota = lerp(f, fFondo - 2, fFondo + 10, 0, 1, SALE);
  return (
    <AbsoluteFill style={{ background: HIST.noche }}>
      <Camara tomas={tomas([{ f: 0, x: 250, y: 950, z: 1.55 }, { f: fQuin + 20, x: 262, y: 945, z: 1.5 }, { f: fCris, x: 300, y: 940, z: 1.45 }, { f: fTrein + 10, x: 380, y: 925, z: 1.36 }, { f: fCiento, x: 440, y: 885, z: 1.2 }, { f: fCiento + 40, x: 450, y: 880, z: 1.16 }, { f: Math.max(fCiento + 41, duracion), x: 455, y: 880, z: 1.13 }])}>
        <FondoGrafico />
        <Capa k={1}>
          <Grafico alt={[a0, a1, a2, 0, 0, 0]} resalta={resalta} />
          {nota > 0 ? (
            <div style={{ position: "absolute", left: BX(0) - 95, top: 812, width: 190, padding: "8px 6px", borderRadius: 12, background: HIST.pergamino, border: `3px solid ${HIST.dorado}`, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 22, lineHeight: 1.2, color: HIST.tinta, opacity: nota, transform: `translateY(${(1 - nota) * 18}px)`, boxShadow: "0 10px 24px rgba(0,0,0,0.45)" }}>
              incluye el pago
              <br />
              al FMI (2006)
            </div>
          ) : null}
        </Capa>
      </Camara>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,19,43,0.94) 0%, rgba(11,19,43,0.6) 17%, rgba(11,19,43,0) 27%)" }} />
      <Encabezado aparece={0} />
      <Chip texto={<>2003–2007: <Oro>US$ 15.300 M</Oro></>} aparece={fQuin + 10} hasta={fTrein} />
      <Chip texto={<>2007–2011: <Oro>US$ 35.800 M</Oro></>} aparece={fTrein + 10} hasta={fCiento} />
      <Chip texto={<>2011–2015: <Oro>US$ 104.900 M</Oro></>} aparece={fCiento + 12} />
      <Textura fuerza={0.6} />
      <Sfx archivo="whoosh" en={0} volumen={0.2} />
      <Sfx archivo="brillo" en={fQuin} volumen={0.18} />
      <Sfx archivo="brillo" en={fTrein} volumen={0.18} />
      <Sfx archivo="brillo" en={fCiento} volumen={0.22} />
    </AbsoluteFill>
  );
};

// ================= 4. EL DILEMA (2015–2019) =================
const Valvula: React.FC<{ x: number; y: number; giro: number; op: number }> = ({ x, y, giro, op }) => (
  <g transform={`translate(${x} ${y}) rotate(${giro})`} opacity={op}>
    <circle r={34} fill="none" stroke={HIST.dorado} strokeWidth={7} />
    {[0, 60, 120].map((a) => (
      <line key={a} x1={-34 * Math.cos((a * Math.PI) / 180)} y1={-34 * Math.sin((a * Math.PI) / 180)} x2={34 * Math.cos((a * Math.PI) / 180)} y2={34 * Math.sin((a * Math.PI) / 180)} stroke={HIST.dorado} strokeWidth={6} />
    ))}
    <circle r={9} fill={HIST.doradoClaro} />
  </g>
);

const Dilema: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const fDilema = useMomento("dilema", 0.08);
  const fFrena = useMomento("frena", 0.3);
  const fMacri = useMomento("Mauricio", 0.42);
  const fVeinti = useMomento("veintisiete", 0.5);
  const fCubrio = useMomento("cubrió", 0.68);
  const fDeuda = useMomento("deuda", 0.8);
  const fOrg = useMomento("organismos", 0.88);
  const zoom = lerp(f, 0, 9, 1.22, 1, SALE) * (1 + 0.04 * lerp(f, 9, 460, 0, 1, Easing.linear));
  const divide = lerp(f, 0, 10, 0, 1, SALE);
  const cabeceras = lerp(f, 6, 18, 0, 1, SALE);
  const titulo = lerp(f, fDilema - 2, fDilema + 10, 0, 1, SALE);
  const fuerzaIzq = 1 - 0.7 * lerp(f, fFrena - 2, fFrena + 22, 0, 1);
  const fuerzaDer = 0.12 + 0.88 * lerp(f, fCubrio - 4, fDeuda + 12, 0, 1);
  const valvula = lerp(f, fFrena - 6, fFrena + 6, 0, 1);
  const giroValv = lerp(f, fFrena - 2, fFrena + 26, 0, 200);
  const izqVal = lerp(f, fVeinti - 2, fVeinti + 10, 0, 1, SALE);
  const derVal = lerp(f, fDeuda - 2, fDeuda + 10, 0, 1, SALE);
  const orgVal = lerp(f, fOrg - 2, fOrg + 10, 0, 1, SALE);
  const tesoro = lerp(f, 8, 22, 0, 1, SALE);
  return (
    <AbsoluteFill style={{ background: HIST.noche }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "540px 900px" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: `linear-gradient(180deg, ${HIST.noche} 0%, #131D40 100%)`, transform: `translateX(${(1 - divide) * -60}px)` }} />
        <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: `linear-gradient(180deg, #17213F 0%, ${HIST.noche2} 100%)`, transform: `translateX(${(1 - divide) * 60}px)` }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <line x1={540} y1={900 - 460 * divide} x2={540} y2={900 + 220 * divide} stroke={HIST.dorado} strokeWidth={4} opacity={0.8} />
          <g opacity={cabeceras} transform={`translate(${(1 - cabeceras) * -30} 0)`}>
            <EdificioNeoclasico cx={290} base={900} w={330} luz={0.8} rotulo="BCRA" />
          </g>
          <g opacity={cabeceras} transform={`translate(${(1 - cabeceras) * 30} 0)`}>
            <Globo cx={790} cy={770} r={118} giro={f / 90} />
          </g>
          <FlujoMonedas a={[300, 905]} b={[490, 1150]} t={f * 1.4} n={22} periodo={40} ancho={46} fuerza={fuerzaIzq} semilla={3} opacidad={cabeceras} />
          <FlujoMonedas a={[780, 905]} b={[590, 1150]} t={f * 1.4} n={22} periodo={40} ancho={46} fuerza={fuerzaDer} semilla={9} color={HIST.acero} opacidad={cabeceras} />
          <Valvula x={395} y={1027} giro={giroValv} op={valvula} />
          <g opacity={tesoro} transform={`translate(0 ${(1 - tesoro) * 30})`}>
            <rect x={385} y={1150} width={310} height={120} rx={12} fill={HIST.noche2} stroke={HIST.pergamino} strokeWidth={4} />
            <rect x={505} y={1162} width={70} height={10} rx={5} fill={HIST.noche} />
            <text x={540} y={1236} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={50} letterSpacing={4} fill={HIST.pergamino}>
              TESORO
            </text>
          </g>
        </svg>
        <div style={{ position: "absolute", left: 40, width: 500, top: 470, textAlign: "center", opacity: cabeceras, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 36, color: HIST.dorado, letterSpacing: 1 }}>BANCO CENTRAL</div>
        <div style={{ position: "absolute", left: 540, width: 500, top: 470, textAlign: "center", opacity: cabeceras, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 36, color: HIST.acero, letterSpacing: 1 }}>DEUDA EXTERNA / FMI</div>
        <div style={{ position: "absolute", left: 40, width: 500, top: 524, textAlign: "center", opacity: izqVal, transform: `scale(${0.8 + 0.2 * izqVal})`, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 54, color: HIST.doradoClaro }}>US$ 27.800 M</div>
        <div style={{ position: "absolute", left: 540, width: 500, top: 524, textAlign: "center", opacity: derVal, transform: `scale(${0.8 + 0.2 * derVal})`, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 50, color: HIST.pergamino }}>+ deuda externa</div>
        <div style={{ position: "absolute", left: 540, width: 500, top: 590, textAlign: "center", opacity: orgVal, fontFamily: FUENTE_TEXTO, fontWeight: 600, fontSize: 28, color: HIST.pergamino }}>y organismos internacionales</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", opacity: titulo, transform: `scale(${1.15 - 0.15 * titulo})`, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 112, color: HIST.dorado, letterSpacing: 3, textShadow: "0 8px 24px rgba(0,0,0,0.6)" }}>EL DILEMA</div>
      <Chip texto={<>2015–2019 · <Oro>Mauricio Macri</Oro></>} aparece={fMacri} y={300} tam={40} />
      <Textura fuerza={0.6} />
      <Sfx archivo="whoosh" en={0} volumen={0.3} />
      <Sfx archivo="tension" en={fDilema} volumen={0.18} />
      <Sfx archivo="madera" en={fFrena} volumen={0.2} />
      <Sfx archivo="brillo" en={fVeinti} volumen={0.18} />
      <Sfx archivo="whoosh" en={fDeuda - 4} volumen={0.18} />
    </AbsoluteFill>
  );
};

// ================= 5. 2019–2023 =================
const Pandemia: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fAlb = useMomento("Alberto", 0.08);
  const fCiento = useMomento("ciento", 0.3);
  const fPand = useMomento("pandemia", 0.65);
  const a4 = lerp(f, fCiento - 4, fCiento + 40, 0, 1, SALE);
  return (
    <AbsoluteFill style={{ background: HIST.noche }}>
      <Camara tomas={tomas([{ f: 0, x: 700, y: 880, z: 1.2 }, { f: fAlb, x: 740, y: 872, z: 1.18 }, { f: fCiento, x: 860, y: 845, z: 1.09 }, { f: fCiento + 45, x: 900, y: 830, z: 1.05 }, { f: Math.max(fCiento + 46, duracion), x: 905, y: 830, z: 1.04 }])}>
        <FondoGrafico />
        <Capa k={1}>
          <Grafico alt={[1, 1, 1, 1, a4, 0]} resalta={f < fCiento - 4 ? -1 : 4} />
        </Capa>
      </Camara>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,19,43,0.94) 0%, rgba(11,19,43,0.6) 17%, rgba(11,19,43,0) 27%)" }} />
      <Encabezado />
      <Chip texto={<>2019–2023: <Oro>US$ 118.700 M</Oro></>} aparece={fCiento + 14} />
      <Chip texto="Pandemia · Sin crédito externo" aparece={fPand} y={428} tam={36} borde={HIST.pergamino} />
      <Textura fuerza={0.6} />
      <Sfx archivo="whoosh" en={0} volumen={0.2} />
      <Sfx archivo="brillo" en={fCiento} volumen={0.24} />
    </AbsoluteFill>
  );
};

// ================= 6. REMATE: 2023–2026 + Ley 27.833 =================
const Balanza: React.FC<{ x: number; y: number; op: number; f: number }> = ({ x, y, op, f }) => {
  const ang = Math.sin(f / 22) * 6;
  const r = (ang * Math.PI) / 180;
  const L = 250;
  const pl = [x - L * Math.cos(r), y - L * Math.sin(r)];
  const pr = [x + L * Math.cos(r), y + L * Math.sin(r)];
  const plato = (p: number[], texto: string, color: string) => (
    <g>
      <line x1={p[0]} y1={p[1]} x2={p[0] - 70} y2={p[1] + 110} stroke={HIST.dorado} strokeWidth={3} />
      <line x1={p[0]} y1={p[1]} x2={p[0] + 70} y2={p[1] + 110} stroke={HIST.dorado} strokeWidth={3} />
      <path d={`M ${p[0] - 95} ${p[1] + 110} Q ${p[0]} ${p[1] + 165} ${p[0] + 95} ${p[1] + 110} Z`} fill={HIST.noche2} stroke={HIST.dorado} strokeWidth={4} />
      <text x={p[0]} y={p[1] + 100} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={27} fill={color}>
        {texto}
      </text>
    </g>
  );
  return (
    <g opacity={op}>
      <line x1={x} y1={y} x2={x} y2={y + 250} stroke={HIST.dorado} strokeWidth={8} />
      <path d={`M ${x - 80} ${y + 262} L ${x + 80} ${y + 262} L ${x + 50} ${y + 240} L ${x - 50} ${y + 240} Z`} fill={HIST.dorado} />
      <line x1={pl[0]} y1={pl[1]} x2={pr[0]} y2={pr[1]} stroke={HIST.dorado} strokeWidth={9} strokeLinecap="round" />
      <circle cx={x} cy={y} r={14} fill={HIST.doradoClaro} />
      {plato(pl, "Banco Central", HIST.doradoClaro)}
      {plato(pr, "Deuda externa", HIST.acero)}
    </g>
  );
};

const Remate: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fMilei = useMomento("Milei", 0.06);
  const fVuelta = useMomento("vuelta", 0.14);
  const fDevolvio = useMomento("devolvió", 0.26);
  const fNetos = useMomento("netos", 0.38);
  const fPromulgo = useMomento("promulgó", 0.45);
  const fLey = useMomento("ley", 0.5);
  const fAdel = useMomento("adelantos", 0.66);
  const fEcon = useMomento("economistas", 0.78);
  const fLimites = useMomento("límites", 0.88);
  const fCosto = useMomento("costo", 0.92);
  const a5 = lerp(f, fVuelta - 2, fVuelta + 22, 0, 1, SALE);
  const val5 = lerp(f, fDevolvio - 2, fDevolvio + 10, 0, 1);
  const otros = 0.12 + 0.88 * lerp(f, fPromulgo + 4, fPromulgo + 28, 0, 1);
  const tCoins = f < fVuelta ? f * 1.3 : fVuelta * 1.3 - (f - fVuelta) * 1.3;
  const giroFlecha = lerp(f, fVuelta - 4, fVuelta + 14, 0, 180, SUAVE);
  const flujoOp = lerp(f, 0, 10, 0, 1) * (1 - lerp(f, fPromulgo - 4, fPromulgo + 10, 0, 1));
  const velo = lerp(f, fPromulgo, fPromulgo + 18, 0, 0.62) + lerp(f, fEcon - 4, fEcon + 14, 0, 0.3);
  const placa = lerp(f, fPromulgo + 2, fPromulgo + 20, 0, 1, SALE);
  const sube = lerp(f, fEcon - 4, fEcon + 18, 0, 1, SUAVE);
  const linea = lerp(f, fAdel - 2, fAdel + 22, 0, 1);
  const debate = lerp(f, fEcon + 4, fEcon + 20, 0, 1, SALE);
  const costo = lerp(f, fLimites - 2, fLimites + 12, 0, 1, SALE);
  const yPlaca = 860 + (1 - placa) * 700 - 250 * sube;
  const ePlaca = 1 - 0.2 * sube;
  return (
    <AbsoluteFill style={{ background: HIST.noche }}>
      <Camara tomas={tomas([{ f: 0, x: 1020, y: 880, z: 1.15 }, { f: fMilei, x: 1080, y: 900, z: 1.22 }, { f: fVuelta + 20, x: 1110, y: 920, z: 1.3 }, { f: fPromulgo, x: 1095, y: 905, z: 1.27 }, { f: fPromulgo + 30, x: 650, y: 830, z: 0.86 }, { f: Math.max(fPromulgo + 31, duracion), x: 650, y: 830, z: 0.84 }])}>
        <FondoGrafico />
        <Capa k={1}>
          <Grafico alt={[1, 1, 1, 1, 1, a5]} resalta={f < fPromulgo ? 5 : -1} valores={[otros, otros, otros, otros, otros, val5]} />
          <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={10} height={10}>
            <g opacity={flujoOp}>
              <FlujoMonedas a={[BX(5), 1000]} b={[BX(5), 690]} t={tCoins} n={14} periodo={38} ancho={50} semilla={21} />
              <g transform={`translate(${BX(5) + 120} 820) rotate(${giroFlecha})`}>
                <path d="M 0 -62 L 30 -22 L 11 -22 L 11 58 L -11 58 L -11 -22 L -30 -22 Z" fill={HIST.dorado} stroke={HIST.doradoOsc} strokeWidth={3} />
              </g>
            </g>
          </svg>
        </Capa>
      </Camara>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,19,43,0.94) 0%, rgba(11,19,43,0.6) 17%, rgba(11,19,43,0) 27%)" }} />
      <AbsoluteFill style={{ background: `rgba(6,10,24,${velo})` }} />
      <Encabezado />
      <Chip texto={<>2023–2026: <Oro>-US$ 1.300 M</Oro></>} aparece={fDevolvio + 4} hasta={fPromulgo} />
      <Chip texto="en términos netos · según Eco Go" aparece={fNetos} y={428} tam={34} hasta={fPromulgo} borde={HIST.pergamino} />
      {placa > 0 ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(0px, ${yPlaca - 860}px) scale(${ePlaca})`, transformOrigin: "540px 860px", opacity: Math.min(1, placa * 1.5) }}>
          <Placa x={540} y={860} w={820} h={540} rot={-2 * (1 - placa)} brillo={0.35 + 0.25 * Math.sin(f / 12)}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 54, textAlign: "center", fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 46, letterSpacing: 10, color: HIST.tinta }}>LEY</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 150, lineHeight: 1, color: HIST.tinta }}>27.833</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 272, textAlign: "center", fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 40, color: HIST.doradoOsc }}>Nueva Carta Orgánica</div>
            <div style={{ position: "absolute", left: 60, right: 60, top: 372, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 38, color: HIST.tinta, opacity: linea > 0 ? 1 : 0 }}>
              Prohíbe los adelantos transitorios
              <div style={{ margin: "10px auto 0", height: 6, width: `${86 * linea}%`, borderRadius: 3, background: HIST.dorado }} />
            </div>
          </Placa>
          <Sello x={865} y={630} r={74} arriba="CARTA ORGÁNICA" chico="LEY" centro="27.833" golpe={fLey + 8} />
        </div>
      ) : null}
      {debate > 0 ? (
        <>
          <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center", opacity: debate, transform: `translateY(${(1 - debate) * 20}px)` }}>
            <div style={{ padding: "10px 32px", borderRadius: 999, border: `4px solid ${HIST.dorado}`, background: "rgba(11,19,43,0.93)", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 50, letterSpacing: 3, color: HIST.pergamino }}>DEBATE ABIERTO</div>
          </div>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <Balanza x={540} y={1010} op={debate} f={f} />
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1262, textAlign: "center", opacity: costo, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 38, color: HIST.pergamino }}>
            sus <Oro>límites</Oro> y el <Oro>costo</Oro> de cada modelo
          </div>
        </>
      ) : null}
      <Textura fuerza={0.6} />
      <Sfx archivo="whoosh" en={fVuelta - 4} volumen={0.25} />
      <Sfx archivo="whoosh" en={fPromulgo} volumen={0.22} />
      <Sfx archivo="marca" en={fLey + 8} volumen={0.4} />
      <Sfx archivo="brillo" en={fAdel} volumen={0.2} />
      <Sfx archivo="pagina" en={fEcon} volumen={0.3} />
      <Sfx archivo="brillo" en={fCosto} volumen={0.12} />
    </AbsoluteFill>
  );
};

// ================= 7. PREGUNTA AL PÚBLICO + CIERRE DE MARCA =================
const Cierre: React.FC<PropsEscena> = ({ escena }) => {
  const f = useCurrentFrame();
  const fFin = useFinDePalabra("comentarios", 0.55);
  const fComent = useMomento("leo", 0.45);
  const entra = lerp(f, 0, 14, 0, 1, SALE);
  const pregunta = lerp(f, 4, 18, 0, 1, SALE);
  const iconos = lerp(f, 10, 26, 0, 1, SALE);
  const bur = lerp(f, fComent - 2, fComent + 10, 0, 1, SALE);
  const flota = Math.sin(f / 20) * 8;
  return (
    <AbsoluteFill style={{ background: HIST.noche }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: HIST.noche, transform: `translateX(${(1 - entra) * -540}px)` }} />
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: HIST.pergamino, transform: `translateX(${(1 - entra) * 540}px)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <line x1={540} y1={600} x2={540} y2={1340} stroke={HIST.dorado} strokeWidth={5} opacity={entra} />
        <g opacity={iconos} transform={`translate(0 ${flota + (1 - iconos) * 40})`}>
          <EdificioNeoclasico cx={290} base={1110} w={360} luz={1} rotulo="BCRA" />
        </g>
        <g opacity={iconos} transform={`translate(0 ${-flota + (1 - iconos) * 40})`}>
          <Globo cx={790} cy={975} r={135} color={HIST.noche} fondo="#E9DFC4" giro={f / 90} />
        </g>
        <circle cx={540} cy={1000} r={58} fill={HIST.noche} stroke={HIST.dorado} strokeWidth={5} opacity={iconos} />
        <text x={540} y={1018} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={52} fill={HIST.dorado} opacity={iconos}>
          o
        </text>
      </svg>
      <div style={{ position: "absolute", left: 40, width: 500, top: 1170, textAlign: "center", opacity: iconos, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 48, color: HIST.pergamino }}>Banco Central</div>
      <div style={{ position: "absolute", left: 540, width: 500, top: 1170, textAlign: "center", opacity: iconos, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 48, color: HIST.noche }}>Deuda externa</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", opacity: pregunta, transform: `scale(${0.9 + 0.1 * pregunta})` }}>
        <div style={{ padding: "26px 40px", borderRadius: 28, background: "rgba(11,19,43,0.96)", border: `5px solid ${HIST.dorado}`, boxShadow: "0 18px 44px rgba(0,0,0,0.5)", textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 84, lineHeight: 1.08, color: HIST.pergamino, letterSpacing: 1 }}>
          ¿<Oro>BANCO CENTRAL</Oro>
          <br />O DEUDA EXTERNA?
        </div>
      </div>
      {bur > 0 ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1262, display: "flex", justifyContent: "center", opacity: bur, transform: `translateY(${(1 - bur) * 20}px)` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 34px", borderRadius: 999, background: HIST.dorado, color: HIST.noche, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 40, boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>
            <svg width={44} height={40} viewBox="0 0 44 40">
              <path d="M 6 4 L 38 4 Q 42 4 42 8 L 42 26 Q 42 30 38 30 L 18 30 L 8 38 L 10 30 L 6 30 Q 2 30 2 26 L 2 8 Q 2 4 6 4 Z" fill={HIST.noche} />
            </svg>
            Te leo en comentarios
          </div>
        </div>
      ) : null}
      <Textura fuerza={0.5} />
      <Sfx archivo="whoosh" en={0} volumen={0.25} />
      <Sfx archivo="campanilla" en={fComent} volumen={0.18} />
      <CierreCanal desde={fFin + 8} lema={escena.lema} />
    </AbsoluteFill>
  );
};

export const ESCENAS_BCRA: Record<string, React.FC<{ escena: EscenaAnimada }>> = {
  "bcra/gancho": Gancho,
  "bcra/mecanismos": Mecanismos,
  "bcra/kirchner": Kirchner,
  "bcra/dilema": Dilema,
  "bcra/pandemia": Pandemia,
  "bcra/remate": Remate,
  "bcra/cierre": Cierre,
};
