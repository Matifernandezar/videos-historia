// Portada vertical: "+US$ 300.000 millones del Banco Central al Tesoro (2003–2026)".
import React from "react";
import { AbsoluteFill } from "remotion";
import { FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { Textura } from "../jesus-12-30/escenarios";
import { EdificioNeoclasico, FlujoMonedas, HIST, Sello } from "../historia/piezas";

const ALTURAS = [15.3, 35.8, 104.9, 27.8, 118.7];

export const PortadaBcra: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 60% at 50% 62%, #22305C 0%, ${HIST.noche} 70%)` }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="pt-haz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={HIST.doradoClaro} stopOpacity={0.04} />
          <stop offset="100%" stopColor={HIST.dorado} stopOpacity={0.35} />
        </linearGradient>
        <linearGradient id="pt-barra" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={HIST.doradoOsc} />
          <stop offset="40%" stopColor={HIST.doradoClaro} />
          <stop offset="100%" stopColor={HIST.doradoOsc} />
        </linearGradient>
      </defs>
      {ALTURAS.map((v, i) => (
        <rect key={i} x={120 + i * 180} y={1120 - v * 3.2} width={110} height={v * 3.2} rx={5} fill="url(#pt-barra)" opacity={0.22} />
      ))}
      <path d="M 440 560 L 640 560 L 1000 1640 L 80 1640 Z" fill="url(#pt-haz)" />
      <rect x={0} y={1640} width={1080} height={300} fill="#0A1024" />
      <EdificioNeoclasico cx={540} base={1640} w={820} luz={1} />
      <FlujoMonedas a={[450, 1060]} b={[300, 640]} t={17} n={14} periodo={46} ancho={60} semilla={1} />
      <FlujoMonedas a={[540, 1040]} b={[540, 620]} t={23} n={14} periodo={42} ancho={70} semilla={7} />
      <FlujoMonedas a={[630, 1060]} b={[780, 640]} t={31} n={14} periodo={48} ancho={60} semilla={13} />
    </svg>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,19,43,0.97) 0%, rgba(11,19,43,0.85) 30%, rgba(11,19,43,0) 46%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 36, color: HIST.dorado, letterSpacing: 5 }}>EL PASADO DEL PASADO</div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 200, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, color: HIST.pergamino, textShadow: "0 8px 24px rgba(0,0,0,0.6)" }}>
      <div style={{ fontSize: 150, lineHeight: 1, color: HIST.dorado }}>+US$ 300.000</div>
      <div style={{ fontSize: 96, lineHeight: 1.05, letterSpacing: 4 }}>MILLONES</div>
      <div style={{ fontSize: 66, lineHeight: 1.15, marginTop: 14 }}>
        del <span style={{ color: HIST.dorado }}>Banco Central</span> al Tesoro
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 650, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "8px 30px", borderRadius: 999, border: `4px solid ${HIST.dorado}`, background: "rgba(11,19,43,0.9)", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 44, color: HIST.pergamino }}>2003 – 2026</div>
    </div>
    <Sello x={840} y={1210} r={140} arriba="CARTA ORGÁNICA" chico="LEY" centro="27.833" golpe={-60} />
    <Textura fuerza={0.7} />
  </AbsoluteFill>
);
