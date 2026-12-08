// Portada vertical: "CAMBIÓ EL MUNDO PARA SIEMPRE" · "Pero ejecutó a su propio hijo y esposa"
import React from "react";
import { AbsoluteFill } from "remotion";
import { FUENTE_SERIFA, FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { HIS, Acabado, CabezaColosal, CrismonHilo, Lienzo, Particulas, Rayos } from "../historia/piezas";
import { Mosaico } from "./base";

export const PortadaConstantino: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse 90% 60% at 50% 38%, #1B2E44 0%, ${HIS.noche} 70%)` }}>
    <AbsoluteFill style={{ opacity: 0.32 }}>
      <Mosaico x={-60} y={-40} w={1200} h={1100} color="#8A6A22" brillo={0.55} tesela={24} />
    </AbsoluteFill>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(13,27,42,0.2) 0%, rgba(13,27,42,0.55) 45%, ${HIS.noche} 72%)` }} />
    <Rayos x={540} y={-150} n={7} apertura={34} largo={1700} fuerza={1.4} />
    <Lienzo>
      <circle cx={540} cy={330} r={190} fill={HIS.dorado} opacity={0.1} />
      <CrismonHilo cx={540} cy={330} r={140} p={1} grosor={10} opacidad={0.95} />
    </Lienzo>
    <div style={{ position: "absolute", left: 420, top: 640, width: 900, height: 900, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,30,36,0.55) 0%, rgba(139,30,36,0) 65%)" }} />
    <CabezaColosal x={540} y={910} e={0.9} luz={1} sombra={0.75} rojo={0.4} />
    <Particulas tipo="oro" n={30} semilla={9} opacidad={0.8} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 96, textAlign: "center" }}>
      <span style={{ fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 44, letterSpacing: 12, color: HIS.oro, padding: "10px 28px", borderTop: `2px solid ${HIS.dorado}`, borderBottom: `2px solid ${HIS.dorado}`, textShadow: "0 4px 14px rgba(0,0,0,0.8)" }}>
        CONSTANTINO I
      </span>
    </div>
    <div style={{ position: "absolute", left: 10, right: 10, top: 1262, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 100, lineHeight: 1.0, color: "#FFFFFF", textShadow: "0 10px 30px rgba(0,0,0,0.85)", WebkitTextStroke: "3px rgba(6,10,20,0.6)", paintOrder: "stroke fill" }}>
      CAMBIÓ EL MUNDO
      <br />
      <span style={{ color: HIS.dorado }}>PARA SIEMPRE</span>
    </div>
    <svg width={1080} height={60} style={{ position: "absolute", left: 0, top: 1462 }}>
      <path d="M 250 30 Q 540 10 830 26" stroke={HIS.dorado} strokeWidth={8} fill="none" strokeLinecap="round" />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1538, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 600, fontSize: 46, color: "#E9B7AE", textShadow: "0 4px 14px rgba(0,0,0,0.9)" }}>
      Pero ejecutó a su propio hijo y esposa
    </div>
    <Acabado />
  </AbsoluteFill>
);
