// Portada vertical: "EL AZOTE DE DIOS" — Atila en silueta sobre la colina, ciudad en llamas y el hilo dorado.
import React from "react";
import { AbsoluteFill, Freeze } from "remotion";
import { Acabado, Brasas, FUENTE_TEXTO, FUENTE_TITULO, HiloDorado, HP, Jinete, ovalo, P, PastoAlto } from "../historia/piezas";
import { CiudadEnLlamas } from "./escenas-1";

const HILO: P[] = [[1160, 760], [960, 900], ...ovalo(570, 1230, 280, 250, 1.08, -25)];

export const PortadaAtila: React.FC = () => (
  <AbsoluteFill style={{ background: HP.noche }}>
    <Freeze frame={75}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#0E0A0E 0%,#2A1412 34%,#6E2A18 56%,#C2602A 72%,#E08A3A 80%)" }} />
    <CiudadEnLlamas y={1330} semilla={4} />
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
      <path d="M -400 1760 Q 160 1440 520 1392 Q 600 1380 690 1394 Q 1050 1450 1500 1740 L 1500 2300 L -400 2300 Z" fill="#1E1410" />
      <path d="M -400 1760 Q 160 1440 520 1392 Q 600 1380 690 1394 Q 1050 1450 1500 1740" stroke="#C2602A" strokeWidth={5} fill="none" opacity={0.6} />
    </svg>
    <Jinete x={570} y={1398} e={1.12} quieto silueta="#0B0705" />
    <HiloDorado puntos={HILO} progreso={1} desde={0.12} grosor={8} />
    <PastoAlto y={1930} color="#0A0705" alto={260} semilla={5} desenfoque={4} />
    <Brasas x={0} y={500} ancho={1080} alto={1400} n={50} semilla={7} />
    </Freeze>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(13,27,42,0.97) 0%, rgba(13,27,42,0.85) 24%, rgba(13,27,42,0) 42%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 84, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 38, color: HP.dorado, letterSpacing: 6 }}>EL PASADO DEL PASADO</div>
    <div style={{ position: "absolute", left: 340, right: 340, top: 146, height: 3, background: HP.dorado, opacity: 0.7 }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 196, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 138, lineHeight: 1.0, color: HP.pergamino, textShadow: "0 8px 24px rgba(0,0,0,0.7)" }}>
      EL AZOTE <br />
      DE <span style={{ color: HP.dorado, textShadow: "0 0 30px rgba(212,175,55,0.55), 0 8px 24px rgba(0,0,0,0.7)" }}>DIOS</span>
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 488, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 44, lineHeight: 1.25, color: "#F3EAD8", textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>
      Puso de rodillas a Roma y desapareció bajo un río
    </div>
    <Acabado fuerza={1} calido={1} />
  </AbsoluteFill>
);
