// Herramientas comunes de las escenas de "Constantino I" (transiciones, cámara segura, fondos).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import type { EscenaAnimada } from "../../video/tipos";
import { lerp, type Toma } from "../jesus-12-30/escenarios";
import { azar } from "../ambiente";
import { HIS } from "../historia/piezas";

export type PropsEscena = { escena: EscenaAnimada };

// Tomas con frames estrictamente crecientes (aunque los disparadores de la voz caigan juntos).
export const crecientes = (tomas: Toma[]): Toma[] => {
  const salida: Toma[] = [];
  for (const t of tomas) {
    const f = salida.length ? Math.max(t.f, salida[salida.length - 1].f + 1) : t.f;
    salida.push({ ...t, f });
  }
  return salida;
};

// Entrada y salida de escena: "latigo" (barrido rápido con desenfoque), "fundido", "zoom" o ninguna.
type Tipo = "latigo" | "latigoIzq" | "fundido" | "zoom" | "nada";
export const Escena: React.FC<{ children: React.ReactNode; entrada?: Tipo; salida?: Tipo; fondo?: string; n?: number }> = ({ children, entrada = "fundido", salida = "nada", fondo = HIS.noche, n = 9 }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  let tx = 0;
  let blur = 0;
  let o = 1;
  let s = 1;
  const ent = lerp(f, 0, n, 1, 0, Easing.out(Easing.cubic));
  const sal = lerp(f, duracion - n, duracion, 0, 1, Easing.in(Easing.cubic));
  if (entrada === "latigo") {
    tx += ent * 700;
    blur += ent * 26;
  } else if (entrada === "latigoIzq") {
    tx -= ent * 700;
    blur += ent * 26;
  } else if (entrada === "fundido") o *= 1 - ent * 0.85;
  else if (entrada === "zoom") {
    s *= 1 + ent * 0.25;
    o *= 1 - ent * 0.7;
  }
  if (salida === "latigo") {
    tx -= sal * 700;
    blur += sal * 26;
  } else if (salida === "latigoIzq") {
    tx += sal * 700;
    blur += sal * 26;
  } else if (salida === "fundido") o *= 1 - sal * 0.85;
  else if (salida === "zoom") s *= 1 + sal * 0.3;
  return (
    <AbsoluteFill style={{ background: fondo, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translateX(${tx}px) scale(${s})`, filter: blur > 0.3 ? `blur(${blur}px)` : undefined, opacity: o }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// Estrellas tenues.
export const Estrellas: React.FC<{ n?: number; alto?: number; op?: number; semilla?: number }> = ({ n = 70, alto = 900, op = 1, semilla = 0 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={azar(i * 3 + semilla) * 1500 - 210} cy={azar(i * 5 + semilla) * alto} r={0.8 + azar(i + semilla) * 2} fill="#F7F1E3" opacity={op * (0.25 + 0.5 * azar(i * 2)) * (0.65 + 0.35 * Math.sin(f / 18 + i))} />
      ))}
    </svg>
  );
};

// Nubes en bandas (cielos dramáticos), en coordenadas de mundo.
export const Nubes: React.FC<{ y: number; color?: string; op?: number; semilla?: number; vel?: number; n?: number; ancho?: number }> = ({ y, color = "#3A4A62", op = 0.7, semilla = 0, vel = 0.3, n = 7, ancho = 2400 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {Array.from({ length: n }, (_, i) => {
        const x = ((azar(i * 7 + semilla) * ancho + f * vel * (0.6 + azar(i)) ) % ancho) - 600;
        const yy = y + (azar(i * 3 + semilla) - 0.5) * 160;
        const w = 300 + azar(i * 11 + semilla) * 420;
        return (
          <g key={i} opacity={op * (0.6 + 0.4 * azar(i * 13))} style={{ filter: "blur(10px)" }}>
            <ellipse cx={x} cy={yy} rx={w / 2} ry={w * 0.12} fill={color} />
            <ellipse cx={x - w * 0.18} cy={yy - w * 0.07} rx={w * 0.26} ry={w * 0.12} fill={color} />
            <ellipse cx={x + w * 0.15} cy={yy - w * 0.05} rx={w * 0.22} ry={w * 0.1} fill={color} />
          </g>
        );
      })}
    </svg>
  );
};

// Mosaico dorado bizantino (teselas que brillan), para fondos de palacio y retratos.
export const Mosaico: React.FC<{ x?: number; y?: number; w?: number; h?: number; color?: string; brillo?: number; tesela?: number }> = ({ x = 0, y = 0, w = 1080, h = 1920, color = "#B8902C", brillo = 1, tesela = 26 }) => {
  const f = useCurrentFrame();
  const cols = Math.ceil(w / tesela);
  const filas = Math.ceil(h / tesela);
  const celdas: React.ReactNode[] = [];
  for (let j = 0; j < filas; j++) {
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      const r = azar(k);
      const destello = Math.max(0, Math.sin(f / 14 + r * 40)) ** 8;
      celdas.push(<rect key={k} x={x + i * tesela + (j % 2) * 3} y={y + j * tesela} width={tesela - 3} height={tesela - 3} fill={color} opacity={(0.55 + r * 0.45) * (0.75 + 0.25 * brillo) + destello * 0.3 * brillo} />);
    }
  }
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={x} y={y} width={w} height={h} fill="#3A2A10" />
      {celdas}
    </svg>
  );
};
