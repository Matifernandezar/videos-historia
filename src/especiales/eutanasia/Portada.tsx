// Portada vertical v2: corazón gigante + «SIGUE LATIENDO» (Plato Lógico).
import React from "react";
import { AbsoluteFill } from "remotion";
import { FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { C, Cruz, FondoEspacio, Logo } from "./piezas";
import { CorazonGrande, Ondas, Rayos } from "./fx";

const trazo = { WebkitTextStroke: "6px #050A1A", paintOrder: "stroke fill" } as const;

export const PortadaEutanasia: React.FC = () => (
  <AbsoluteFill>
    <FondoEspacio t={12} tinte={C.coral} />
    <Rayos x={540} y={1000} r={700} color={C.coral} aparece={-30} opacidad={0.7} />
    <Ondas x={540} y={1000} r0={330} color={C.coral} fasePulso={0.5} alcance={300} />
    <CorazonGrande x={540} y={1010} tam={680} v={0.6} />
    <div style={{ position: "absolute", left: 20, right: 20, top: 230, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, whiteSpace: "nowrap", lineHeight: 0.95, color: C.tinta, filter: "drop-shadow(0 10px 0 rgba(0,0,0,0.45))" }}>
      <div style={{ fontSize: 112, ...trazo }}>EL CORAZÓN</div>
      <div style={{ fontSize: 176, color: C.coral, ...trazo }}>SIGUE</div>
      <div style={{ fontSize: 150, color: C.coral, ...trazo }}>LATIENDO</div>
    </div>
    <div
      style={{
        position: "absolute",
        left: 540,
        top: 1390,
        transform: "translate(-50%, -50%) rotate(-5deg)",
        padding: "18px 40px",
        borderRadius: 26,
        background: C.amarillo,
        color: C.oscuro,
        fontFamily: FUENTE_TITULO,
        fontWeight: 900,
        fontSize: 62,
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: 18,
        boxShadow: "0 14px 0 rgba(0,0,0,0.35), 0 0 50px rgba(255,211,77,0.6)",
      }}
    >
      <Cruz tam={62} /> «SE APAGA AL INSTANTE»
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1500, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 46, lineHeight: 1.2, color: C.tinta }}>
      Qué pasa en el cuerpo durante la <span style={{ color: C.amarillo }}>eutanasia médica</span>
    </div>
    <Logo />
  </AbsoluteFill>
);
