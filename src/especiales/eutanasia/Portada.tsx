// Portada vertical: «EL CORAZÓN SIGUE LATIENDO» (Plato Lógico).
import React from "react";
import { AbsoluteFill } from "remotion";
import { FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { C, EtiquetaCarril, FondoEspacio, Logo, Monitor, Tilde, frac, latido } from "./piezas";

export const PortadaEutanasia: React.FC = () => (
  <AbsoluteFill>
    <FondoEspacio t={12} tinte={C.coral} />
    <div style={{ position: "absolute", left: 30, right: 30, top: 236, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 128, whiteSpace: "nowrap", lineHeight: 0.98, color: C.tinta, letterSpacing: 1, textShadow: "0 10px 30px rgba(0,0,0,0.6)" }}>
      <div>«EL CORAZÓN</div>
      <div style={{ color: C.coral }}>SIGUE</div>
      <div style={{ color: C.coral }}>LATIENDO»</div>
    </div>
    <div style={{ position: "absolute", inset: 0, transform: "translateY(130px)" }}>
      <Monitor
        t={11.62}
        resp={() => 0}
        cor={(s) => latido(frac(s))}
        etiquetaResp={
          <EtiquetaCarril aparece={-60} color={C.celeste}>
            Respiración: PAUSA <Tilde tam={40} />
          </EtiquetaCarril>
        }
        etiquetaCor={
          <EtiquetaCarril aparece={-60} color={C.coral}>
            Corazón: SIGUE LATIENDO 5–20 min
          </EtiquetaCarril>
        }
      />
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1410, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 44, lineHeight: 1.2, color: C.suave }}>
      Qué pasa en el cuerpo durante la <span style={{ color: C.amarillo }}>eutanasia médica</span>
    </div>
    <Logo />
  </AbsoluteFill>
);
