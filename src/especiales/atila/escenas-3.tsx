// Atila — capítulo 3: Campos Cataláunicos, Italia y León I, muerte, tumba del Tisza y cierre del canal.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import { Sfx } from "../comun";
import { Camara, Capa } from "../jesus-12-30/escenarios";
import { Fig } from "../jesus-12-30/escenas";
import { tomasSeguras, useM } from "../historia/tiempo";
import { CIUDADES, MapaEuropa, NombreMapa, PuntoCiudad, proy, Zona, ZONA_HUNA } from "../historia/mapa";
import {
  Acabado,
  AnioGrande,
  az,
  Brasas,
  ent,
  Estandarte,
  Etiqueta,
  Flecha,
  Fuego,
  FUENTE_TEXTO,
  FUENTE_TITULO,
  HiloDorado,
  HP,
  Humo,
  Jinete,
  ovalo,
  P,
  Placa,
  PastoAlto,
  Polvareda,
  useIdLimpio,
} from "../historia/piezas";
import { PE, VasoMadera } from "./escenas-1";

const ventana = (f: number, a: number, b: number, fundido = 8) => ent(f, a - fundido, a) * (1 - ent(f, b - fundido, b));
const xy = (p: P) => ({ x: p[0], y: p[1] });

// Soldado tardorromano o visigodo (mira a la izquierda): casco de cresta, escudo oval, lanza.
const Soldado: React.FC<{ x: number; y: number; e?: number; escudo: string; dibujo: string; tunica: string; fase?: number }> = ({ x, y, e = 1, escudo, dibujo, tunica, fase = 0 }) => {
  const f = useCurrentFrame();
  const r = Math.sin(f / 18 + fase) * 2;
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <g transform={`scale(${e}) rotate(${r * 0.4})`}>
        <path d="M 40 -380 L -40 60" stroke="#5A4030" strokeWidth={8} />
        <path d="M 40 -380 L 30 -420 L 50 -384 Z" fill="#8A8E94" />
        <rect x={-14} y={-120} width={20} height={120} fill="#3A2E24" />
        <rect x={10} y={-120} width={20} height={120} fill="#2E241C" />
        <path d="M -40 -270 L 50 -270 L 56 -110 L -46 -110 Z" fill={tunica} />
        <circle cx={0} cy={-300} r={32} fill="#B98A66" />
        <path d="M -36 -302 Q -34 -350 0 -352 Q 34 -350 36 -302 Z" fill="#8A8E94" stroke="#4A4E54" strokeWidth={3} />
        <path d="M 0 -354 L 0 -306" stroke="#C9A24A" strokeWidth={5} />
        <path d="M -36 -302 L -40 -276 L -24 -280 Z" fill="#8A8E94" />
        <ellipse cx={-50} cy={-190} rx={62} ry={104} fill={escudo} stroke="#2A1A10" strokeWidth={5} />
        <ellipse cx={-50} cy={-190} rx={44} ry={80} fill="none" stroke={dibujo} strokeWidth={8} />
        <circle cx={-50} cy={-190} r={16} fill="#B8B0A0" stroke="#4A4E54" strokeWidth={3} />
      </g>
    </svg>
  );
};

// Estandarte tardorromano de dragón (draco) que flamea.
const Draco: React.FC<{ x: number; y: number; e?: number }> = ({ x, y, e = 1 }) => {
  const f = useCurrentFrame();
  const ondas = Array.from({ length: 6 }, (_, i) => Math.sin(f / 5 - i * 0.9) * (6 + i * 3));
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <g transform={`scale(${e})`}>
        <rect x={-5} y={-520} width={10} height={520} fill="#4A3018" />
        <path d="M 0 -500 Q -30 -520 -50 -498 L -40 -478 Q -20 -486 0 -476 Z" fill="#B8B0A0" stroke="#4A4E54" strokeWidth={3} />
        <path d={`M -40 -496 ${ondas.map((o, i) => `L ${-70 - i * 34} ${-500 + o}`).join(" ")} L ${-260} ${-470 + ondas[5]} ${ondas.map((o, i) => `L ${-230 + i * 34} ${-466 + ondas[5 - i]}`).join(" ")} L -40 -478 Z`} fill="#8F241E" stroke="#5A1610" strokeWidth={3} />
      </g>
    </svg>
  );
};

// ================= 7. CAMPOS CATALÁUNICOS =================
const Catalaunicos: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tBat = useM(escena, "Batalla");
  const tFran = useM(escena, "Francia");
  const tAec = useM(escena, "Aecio");
  const tAlio = useM(escena, "se alió");
  const tVis = useM(escena, "visigodos");
  const tFren = useM(escena, "frenar");
  const tUlt = useM(escena, "última");
  const carga = ent(f, 0, tFren + 6, Easing.out(Easing.quad));
  const choque = f > tFren - 4 && f < tFren + 22 ? Math.sin((f - tFren) * 1.7) * 10 * (1 - (f - tFren + 4) / 26) : 0;
  const vuelve = ent(f, tFren + 14, tUlt + 20);
  const tomas = tomasSeguras([
    { f: 0, x: 520, y: 1000, z: 1.0 },
    { f: tAec - 6, x: 700, y: 1060, z: 1.22 },
    { f: tVis + 20, x: 760, y: 1040, z: 1.18 },
    { f: tFren - 4, x: 540, y: 1100, z: 1.32 },
    { f: duracion, x: 560, y: 1000, z: 1.04 },
  ]);
  const enlace: P[] = React.useMemo(() => [[880, 620], [960, 560], [1040, 600], [1100, 650]], []);
  const filas = React.useMemo(() => Array.from({ length: 9 }, (_, i) => ({ x: 640 + i * 70 + (i % 2) * 20, y: 1330 + (i % 2) * 34, rom: i < 5 })), []);
  return (
    <AbsoluteFill style={{ background: "#2A2A30" }}>
      <AbsoluteFill style={{ translate: `${choque}px ${choque * 0.4}px` }}>
        <Camara tomas={tomas} vaiven={1.3}>
          <Capa k={0.2}>
            <div style={{ position: "absolute", left: -700, top: -500, width: 2500, height: 1600, background: "linear-gradient(180deg,#3A3A44 0%,#8A7A64 46%,#D8C098 78%,#E8D4A8 90%)" }} />
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              <path d="M -700 1020 Q -200 940 300 1000 Q 700 950 1200 1000 Q 1600 960 1900 1010 L 1900 1300 L -700 1300 Z" fill="#8A7A60" opacity={0.7} />
            </svg>
          </Capa>
          <Capa k={0.45}>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              <rect x={-700} y={1060} width={2600} height={900} fill="#9A8662" />
              {Array.from({ length: 70 }, (_, i) => {
                const x = -400 + i * 30;
                return <path key={i} d={`M ${x} 1092 L ${x} 1040 M ${x - 8} 1092 L ${x + 8} 1092`} stroke="#4A3E30" strokeWidth={4} opacity={0.6} />;
              })}
            </svg>
            <Polvareda x={-400} y={1110} ancho={1900} op={0.6} color="#C8B08A" />
          </Capa>
          <Capa k={0.8}>
            <Draco x={760} y={1240} e={0.9} />
            <Estandarte x={1060} y={1250} nombre="" color="#3E5A86" aparece={tVis - 10} e={1.1} />
            {filas.map((s, i) => (
              <Soldado key={i} x={s.x} y={s.y} e={0.78} escudo={s.rom ? "#8F241E" : "#3E5A86"} dibujo={s.rom ? "#D4AF37" : "#E8DCC4"} tunica={s.rom ? "#E8DCC4" : "#6E4F32"} fase={i} />
            ))}
            <HiloDorado puntos={enlace} progreso={ent(f, tAlio - 4, tVis + 10)} grosor={7} />
          </Capa>
          <Capa k={1}>
            {Array.from({ length: 5 }, (_, i) => {
              const base = -420 + i * 130 - (i % 2) * 60;
              const x = base + 560 * carga - 260 * vuelve;
              return (
                <Jinete key={i} x={x} y={1420 + (i % 3) * 60} e={0.95 + (i % 3) * 0.08} fase={i * 1.3} vel={1.2 * (1 - ent(f, tFren, tFren + 20) * 0.75)} espejo={vuelve > 0.3} />
              );
            })}
            {Array.from({ length: 12 }, (_, i) => {
              const nace = tBat + 6 + (i % 6) * 5 + Math.floor(i / 6) * 40;
              const t = (f - nace) / 26;
              if (t < 0 || t > 1) return null;
              const x0 = -100 + (i % 6) * 60;
              const x = x0 + 900 * t;
              const y = 1200 - Math.sin(t * Math.PI) * 420;
              const ang = Math.cos(t * Math.PI) * -40;
              return <Flecha key={i} x={x} y={y} ang={-ang} e={0.6} />;
            })}
            <Polvareda x={-300} y={1500} ancho={1600} op={0.75 + 0.2 * ent(f, tFren - 6, tFren + 10)} semilla={3} />
          </Capa>
          <Capa k={1.35}>
            <PastoAlto y={1700} color="#2A2218" semilla={11} desenfoque={7} />
          </Capa>
        </Camara>
      </AbsoluteFill>
      <Placa texto="CAMPOS CATALÁUNICOS · GALIA · 451 D.C." aparece={tBat - 10} hasta={tAec - 6} y={232} />
      <Etiqueta texto="ACTUAL FRANCIA" x={540} y={350} aparece={tFran - 4} hasta={tAec - 6} tam={32} color={HP.pergamino} />
      <Etiqueta texto="FLAVIO AECIO · ROMA" x={420} y={330} aparece={tAec - 2} hasta={tFren - 6} tam={36} color={HP.bronce} />
      <Etiqueta texto="VISIGODOS" x={760} y={420} aparece={tVis - 4} hasta={tFren - 6} tam={36} color="#3E5A86" />
      <Etiqueta texto="ATILA, FRENADO" x={540} y={350} aparece={tFren + 4} hasta={duracion + 20} tam={42} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(255,220,150,0.35), rgba(0,0,0,0) 60%)", opacity: ent(f, tUlt, tUlt + 30) }} />
      <Acabado fuerza={1} calido={0.8} />
      <Sfx archivo="galope" en={0} volumen={0.5} />
      <Sfx archivo="tambor" en={tBat - 6} volumen={0.45} />
      <Sfx archivo="flecha" en={tBat + 6} volumen={0.35} />
      <Sfx archivo="multitud" en={tAec} volumen={0.3} />
      <Sfx archivo="brillo" en={tAlio} volumen={0.25} />
      <Sfx archivo="metal" en={tFren - 2} volumen={0.5} />
      <Sfx archivo="tambor" en={tFren} volumen={0.5} />
      <Sfx archivo="trompeta" en={tUlt} volumen={0.3} />
    </AbsoluteFill>
  );
};

// ================= 8. ITALIA, AQUILEA, VENECIA Y LEÓN I =================
const Fresco: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const id = useIdLimpio();
  return (
    <AbsoluteFill>
      {children}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: 0.5 }}>
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.03" numOctaves={4} seed={3} />
          <feColorMatrix values="0 0 0 0 0.85  0 0 0 0 0.76  0 0 0 0 0.6  0 0 0 1.4 -0.35" />
        </filter>
        <rect width={1080} height={1920} filter={`url(#${id})`} />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M ${az(i) * 1080} ${az(i + 3) * 1920} l ${40 - az(i + 5) * 80} ${60 + az(i * 2) * 120} l ${30 - az(i + 9) * 60} ${50 + az(i * 3) * 90}`} stroke="#6E5A40" strokeWidth={2} fill="none" opacity={0.5} />
        ))}
      </svg>
      <div style={{ position: "absolute", inset: 18, border: `14px solid #8A6A3E`, boxShadow: "inset 0 0 0 4px #D4AF37, inset 0 0 60px rgba(60,40,20,0.5)" }} />
    </AbsoluteFill>
  );
};

const Italia: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tInv = useM(escena, "invadió Italia");
  const tAqu = useM(escena, "Aquilea");
  const tRef = useM(escena, "refugiados");
  const tVen = useM(escena, "Venecia");
  const tDet = useM(escena, "Se detuvo");
  const tLeon = useM(escena, "León");
  const tLey = useM(escena, "leyenda");
  const tMot = useM(escena, "motivos");
  const tPes = useM(escena, "peste");
  const tHam = useM(escena, "hambre");
  const tMie = useM(escena, "miedo");
  const tRefz = useM(escena, "refuerzos");
  const A = ventana(f, -10, tRef - 2);
  const L = ventana(f, tRef - 2, tDet - 4);
  const B = ventana(f, tDet - 4, duracion + 20);
  const [ax, ay] = proy(...CIUDADES.aquilea);
  const alpes: P[] = React.useMemo(() => [proy(17.5, 47.2), proy(15.6, 46.7), proy(14.4, 46.2), proy(13.37, 45.77)], []);
  const tomasA = tomasSeguras([
    { f: 0, ...xy(proy(14.2, 46.3)), z: 2.4 },
    { f: tAqu, x: ax, y: ay, z: 3.0 },
    { f: tRef, x: ax, y: ay, z: 3.2 },
  ]);
  const fantasma = ventana(f, tLey - 2, tMot + 4, 14);
  const causas = ent(f, tMot - 2, tMot + 12);
  const tomasB = tomasSeguras([
    { f: tDet - 4, x: 540, y: 1000, z: 1.12 },
    { f: tLeon + 10, x: 640, y: 980, z: 1.22 },
    { f: tLey - 4, x: 640, y: 880, z: 1.1 },
    { f: tMot, x: 480, y: 1000, z: 1.08 },
    { f: tPes + 10, x: 380, y: 1080, z: 1.3 },
    { f: tMie, x: 540, y: 1000, z: 1.0 },
    { f: duracion, x: 540, y: 980, z: 1.04 },
  ]);
  return (
    <AbsoluteFill style={{ background: HP.noche }}>
      {A > 0 ? (
        <AbsoluteFill style={{ opacity: A }}>
          <Camara tomas={tomasA} vaiven={0.4}>
            <MapaEuropa id="m-italia" rios={["po", "danubio"]}>
              <PuntoCiudad lon={13.37} lat={45.77} op={ent(f, tAqu - 6, tAqu + 4)} r={7} />
              <NombreMapa lon={13.37} lat={45.77} dx={14} dy={-14} ancla="start" texto="AQUILEA" op={ent(f, tAqu - 6, tAqu + 4)} tam={18} espacio={2} />
              <NombreMapa lon={12.0} lat={46.7} texto="ALPES" op={ent(f, 0, 12)} tam={20} color={HP.ocre} espacio={6} />
              <NombreMapa lon={11.2} lat={44.6} texto="ITALIA" op={ent(f, tInv - 4, tInv + 8)} tam={26} color={HP.bronce} espacio={6} />
            </MapaEuropa>
            <HiloDorado puntos={alpes} progreso={ent(f, 0, tAqu + 4)} grosor={3} />
            {f > tAqu ? <Fuego x={ax} y={ay} e={0.12} /> : null}
            {f > tAqu ? <Humo x={ax} y={ay - 6} n={6} alto={80} ancho={18} op={0.6} vel={0.8} /> : null}
          </Camara>
          <Placa texto="ITALIA · 452 D.C." aparece={2} hasta={tDet} y={232} />
          <Etiqueta texto="AQUILEA, DESTRUIDA" x={540} y={400} aparece={tAqu + 4} hasta={tRef} tam={38} color={HP.bronce} />
        </AbsoluteFill>
      ) : null}
      {L > 0 ? (
        <AbsoluteFill style={{ opacity: L, background: "#2E4A5A" }}>
          <Camara tomas={[{ f: tRef - 4, x: 540, y: 960, z: 1.15 }, { f: tDet, x: 600, y: 920, z: 1.3 }]} vaiven={0.5}>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              <rect x={-400} y={-400} width={1900} height={2800} fill="#3E6274" />
              {Array.from({ length: 30 }, (_, i) => (
                <path key={i} d={`M ${az(i) * 1300 - 100} ${300 + az(i + 7) * 1500} q 30 ${-6 + Math.sin(f / 10 + i) * 4} 60 0`} stroke="#8FB0BE" strokeWidth={3} fill="none" opacity={0.5} />
              ))}
              {/* islas de la laguna que aparecen */}
              {[
                [520, 760, 130, 70],
                [700, 860, 90, 50],
                [380, 900, 80, 44],
                [610, 640, 70, 36],
                [820, 720, 60, 34],
              ].map(([x, y, rx, ry], i) => {
                const e = ent(f, tVen - 20 + i * 5, tVen + i * 5, Easing.out(Easing.back(1.4)));
                return (
                  <g key={i} transform={`translate(${x} ${y}) scale(${e})`}>
                    <ellipse rx={rx} ry={ry} fill="#C8B48A" stroke="#6E5A3E" strokeWidth={4} />
                    <path d={`M ${-rx * 0.5} 0 L ${-rx * 0.5} -26 L ${-rx * 0.3} -26 L ${-rx * 0.3} 0 M 0 0 L 0 -34 L 18 -34 L 18 0`} stroke="#6E4F32" strokeWidth={6} fill="none" />
                  </g>
                );
              })}
              {/* costa de tierra firme (Aquilea humeante) */}
              <path d="M -400 1500 Q 200 1380 600 1450 Q 900 1500 1500 1420 L 1500 2600 L -400 2600 Z" fill="#7A6A4A" />
            </svg>
            <Humo x={180} y={1420} n={8} alto={500} ancho={120} op={0.6} vel={0.7} />
            <Fuego x={180} y={1440} e={0.4} />
            {/* barcas de refugiados */}
            {Array.from({ length: 6 }, (_, i) => {
              const t = ent(f, tRef - 6 + i * 6, tDet + 10 + i * 4, Easing.inOut(Easing.quad));
              const x0 = 140 + i * 90;
              const y0 = 1420;
              const dest = [[520, 790], [700, 880], [380, 920], [610, 660], [820, 740], [560, 820]][i];
              const x = x0 + (dest[0] - x0) * t;
              const y = y0 + (dest[1] + 40 - y0) * t;
              return (
                <svg key={i} style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
                  <path d="M -40 0 Q 0 20 40 0 L 30 -10 L -30 -10 Z" fill="#4A3018" />
                  <circle cx={-10} cy={-22} r={8} fill="#E8DCC4" />
                  <circle cx={10} cy={-20} r={7} fill="#C9A27A" />
                  <path d={`M -30 4 Q -60 ${10 + Math.sin(f / 6 + i) * 4} -90 6`} stroke="#8FB0BE" strokeWidth={3} fill="none" opacity={0.7} />
                </svg>
              );
            })}
            <HiloDorado puntos={React.useMemo(() => [[160, 1400], [300, 1150], [460, 950], [520, 800]] as P[], [])} progreso={ent(f, tRef, tVen + 6)} grosor={5} />
          </Camara>
          <Etiqueta texto="VENECIA" x={540} y={360} aparece={tVen - 2} hasta={tDet} tam={52} />
          <Etiqueta texto="SEGÚN LA TRADICIÓN" x={540} y={445} aparece={tVen + 6} hasta={tDet} tam={28} color={HP.pergamino} />
        </AbsoluteFill>
      ) : null}
      {B > 0 ? (
        <AbsoluteFill style={{ opacity: B }}>
          <Fresco>
            <Camara tomas={tomasB} vaiven={0.5}>
              <Capa k={0.3}>
                <div style={{ position: "absolute", left: -600, top: -500, width: 2300, height: 1600, background: "linear-gradient(180deg,#7A8EA0 0%,#C8B898 60%,#E2CFA6 80%)" }} />
                <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
                  <path d="M -600 1100 Q -100 960 300 1050 Q 700 980 1100 1060 Q 1500 1000 1800 1080 L 1800 1300 L -600 1300 Z" fill="#9AA07A" />
                </svg>
              </Capa>
              <Capa k={0.6}>
                <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
                  <rect x={-600} y={1150} width={2400} height={1200} fill="#B8A478" />
                  <path d="M -600 1250 Q 300 1210 540 1240 Q 800 1270 1800 1230 L 1800 1310 Q 800 1340 540 1320 Q 300 1300 -600 1330 Z" fill="#7A9AAA" />
                </svg>
                {/* refuerzos de Oriente en el horizonte */}
                {Array.from({ length: 10 }, (_, i) => {
                  const e = ent(f, tRefz - 6 + i * 2, tRefz + 10 + i * 2);
                  return e > 0 ? <svg key={i} style={{ position: "absolute", left: 1100 - i * 34, top: 1150, overflow: "visible", opacity: e }} width={1} height={1}><path d="M 0 0 L 0 -50 M -10 -40 L 10 -40" stroke="#4A3450" strokeWidth={6} /><circle cx={0} cy={-58} r={8} fill="#4A3450" /><path d="M -12 -48 L 12 -48 L 10 0 L -10 0 Z" fill="#5A2E5E" /></svg> : null;
                })}
              </Capa>
              <Capa k={1}>
                {/* Atila y su escolta, a la izquierda */}
                <div style={{ opacity: 1 - causas * 0.55 }}>
                  <Jinete x={120} y={1430} e={0.8} quieto silueta="#3A2A1E" />
                  <Jinete x={300} y={1470} e={1.05} quieto />
                </div>
                {/* León I y su cortejo, a la derecha */}
                <Fig quien="leon" x={760} suelo={1480} ancho={360} espejo giro={-0.4} mirada={[-0.6, 0]} brazoIzq={{ hombro: 60, codo: 20, mano: "abierta" }} semilla={2} />
                <Fig quien="prisco" x={940} suelo={1460} ancho={300} espejo giro={-0.3} semilla={6} opacidad={0.9} />
                {/* causas reales: soldados agotados y sacos vacíos */}
                <div style={{ opacity: causas }}>
                  <Fig quien="jinete" x={160} suelo={1560} ancho={300} sentado cabeza={14} ojos={0.4} semilla={8} brazoIzq={{ hombro: 6, codo: -60 }} brazoDer={{ hombro: 6, codo: -60 }} />
                  <Fig quien="jinete" x={420} suelo={1580} ancho={280} sentado cabeza={-12} ojos={0.3} semilla={9} brazoIzq={{ hombro: 10, codo: -70 }} brazoDer={{ hombro: 4, codo: -40 }} />
                  <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
                    {[560, 630].map((x) => <path key={x} d={`M ${x - 40} 1560 Q ${x - 46} 1500 ${x - 10} 1490 L ${x + 14} 1490 Q ${x + 46} 1500 ${x + 40} 1560 Z`} fill="#C8B48A" stroke="#6E5A3E" strokeWidth={4} />)}
                  </svg>
                </div>
              </Capa>
              {/* la leyenda: dos figuras con espadas en el cielo (relato medieval) */}
              <Capa k={0.8}>
                <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: fantasma }} width={1} height={1}>
                  {[600, 860].map((x, i) => (
                    <g key={x} transform={`translate(${x} ${560 + Math.sin(f / 20 + i) * 8})`} stroke="#FFF4C4" strokeWidth={5} fill="rgba(255,244,196,0.16)">
                      <circle cx={0} cy={-150} r={50} fill="none" strokeWidth={4} />
                      <circle cx={0} cy={-150} r={30} />
                      <path d="M -60 -100 Q -80 60 -70 160 L 70 160 Q 80 60 60 -100 Z" />
                      <path d={i ? "M -50 -60 L -150 -170" : "M 50 -60 L 150 -170"} strokeWidth={8} />
                    </g>
                  ))}
                </svg>
              </Capa>
            </Camara>
          </Fresco>
          <Etiqueta texto="PAPA LEÓN I · RÍO MINCIO" x={540} y={330} aparece={tLeon - 2} hasta={tLey - 6} tam={36} />
          <Etiqueta texto="LEYENDA: UN MILAGRO" x={540} y={330} aparece={tLey} hasta={tMot - 4} tam={38} color={HP.pergamino} />
          <Etiqueta texto="PESTE" x={300} y={420} aparece={tPes - 2} hasta={duracion + 20} tam={40} color={HP.bronce} />
          <Etiqueta texto="HAMBRE" x={560} y={420} aparece={tHam - 2} hasta={duracion + 20} tam={40} color={HP.bronce} />
          <Etiqueta texto="REFUERZOS DE ORIENTE" x={720} y={510} aparece={tRefz - 2} hasta={duracion + 20} tam={34} color="#5A2E5E" />
        </AbsoluteFill>
      ) : null}
      <Acabado fuerza={0.8} calido={0.8} />
      <Sfx archivo="viento" en={0} volumen={0.25} />
      <Sfx archivo="fuego" en={tAqu} volumen={0.35} />
      <Sfx archivo="remo" en={tRef + 4} volumen={0.35} />
      <Sfx archivo="mar" en={tRef} volumen={0.2} />
      <Sfx archivo="brillo" en={tVen} volumen={0.3} />
      <Sfx archivo="coro" en={tLey} volumen={0.15} />
      <Sfx archivo="tension" en={tMot} volumen={0.3} />
      <Sfx archivo="tambor" en={tRefz} volumen={0.35} />
    </AbsoluteFill>
  );
};

// ================= 9. MUERTE, TUMBA DEL TISZA Y FIN DEL IMPERIO =================
const Ataud: React.FC<{ x: number; y: number; abre: number; e?: number }> = ({ x, y, abre, e = 1 }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <g transform={`scale(${e})`}>
      {[
        { c: "#6A6E74", b: "#3A3E44", w: 150, h: 300, dy: -abre * 0 },
        { c: "#C8CCD2", b: "#7A7E84", w: 122, h: 262, dy: -abre * 90 },
        { c: "#D4AF37", b: "#8A6A1E", w: 96, h: 226, dy: -abre * 180 },
      ].map((a, i) => (
        <g key={i} transform={`translate(${abre * (i - 1) * 120} ${a.dy})`}>
          <path d={`M ${-a.w / 2} ${-a.h / 2} L ${a.w / 2} ${-a.h / 2} L ${a.w / 2 + 14} ${-a.h / 6} L ${a.w / 2} ${a.h / 2} L ${-a.w / 2} ${a.h / 2} L ${-a.w / 2 - 14} ${-a.h / 6} Z`} fill={a.c} stroke={a.b} strokeWidth={6} />
          <path d={`M 0 ${-a.h / 2 + 30} L 0 ${a.h / 2 - 30} M -24 ${-a.h / 6} L 24 ${-a.h / 6}`} stroke={a.b} strokeWidth={5} opacity={0.6} />
        </g>
      ))}
    </g>
  </svg>
);

const Muerte: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tBeber = useM(escena, "beber");
  const tAhog = useM(escena, "ahogado");
  const tDorm = useM(escena, "dormía");
  const tSeg = useM(escena, "Según");
  const tDesv = useM(escena, "desviaron");
  const tTisa = useM(escena, "Tisa");
  const tEnt = useM(escena, "enterraron");
  const tTri = useM(escena, "triple");
  const tDev = useM(escena, "devolvieron");
  const tEje = useM(escena, "ejecutaron");
  const tOcu = useM(escena, "ocultar");
  const tSin = useM(escena, "Sin él");
  const tHijos = useM(escena, "hijos");
  const t454 = useM(escena, "cincuenta y cuatro");
  const tReb = useM(escena, "rebelaron");
  const tDis = useM(escena, "disolviendo");
  const A = ventana(f, -10, tSeg - 4);
  const R = ventana(f, tSeg - 4, tSin - 4);
  const M = ventana(f, tSin - 4, duracion + 20);
  // A: la noche de bodas
  const cae = ent(f, tAhog - 30, tAhog + 26, Easing.in(Easing.quad));
  const vela = 1 - ent(f, tDorm + 4, tDorm + 18);
  const sombra = ent(f, tAhog - 10, tAhog + 30, Easing.in(Easing.cubic));
  // R: el río
  const desvio = ent(f, tDesv - 4, tDesv + 30);
  const seco = ent(f, tDesv + 10, tEnt);
  const baja = ent(f, tEnt - 4, tTri + 30);
  const abre = ventana(f, tTri - 2, tDev - 6, 12);
  const vuelve = ent(f, tDev - 4, tDev + 30);
  const antorchas = (i: number) => 1 - ent(f, tEje + i * 8, tEje + i * 8 + 10);
  const rio: P[] = React.useMemo(() => [[620, -200], [520, 300], [660, 700], [500, 1100], [600, 1500], [520, 2200]], []);
  const canal: P[] = React.useMemo(() => [[600, 560], [860, 760], [900, 1100], [760, 1380], [590, 1480]], []);
  const aguaVieja = 1 - seco + vuelve;
  // M: el imperio se disuelve
  const rompe = ent(f, tReb - 6, duracion - 10, Easing.inOut(Easing.quad));
  const idc = useIdLimpio();
  const cortes = [12, 20, 28, 36, 44];
  return (
    <AbsoluteFill style={{ background: "#080A12" }}>
      {A > 0 ? (
        <AbsoluteFill style={{ opacity: A }}>
          <Camara tomas={tomasSeguras([{ f: 0, x: 540, y: 960, z: 1.1 }, { f: tAhog, x: 560, y: 1000, z: 1.25 }, { f: tSeg, x: 600, y: 1080, z: 1.4 }])} vaiven={0.5}>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              <rect x={-400} y={-400} width={1900} height={2800} fill="#2A1C16" />
              <path d="M -400 300 Q 540 120 1500 300 L 1500 1400 L -400 1400 Z" fill="#3E2A1E" />
              <ellipse cx={540} cy={900} rx={700} ry={600} fill="#C27A3A" opacity={0.25 * vela} />
              <rect x={-400} y={1400} width={1900} height={1200} fill="#1E140E" />
              <path d="M 120 1330 L 960 1330 L 1000 1380 L 80 1380 Z" fill="#5A3A22" />
            </svg>
            {/* sombra de Atila en la pared de fieltro */}
            <svg style={{ position: "absolute", left: 640, top: 1200, overflow: "visible", opacity: 0.55 * vela }} width={1} height={1}>
              <g transform={`rotate(${-80 * sombra}) translate(0 ${sombra * 60})`}>
                <path d="M -80 0 L -70 -380 Q -60 -460 0 -470 Q 60 -470 70 -380 L 80 0 Z" fill="#0E0806" />
                <circle cx={0} cy={-540} r={70} fill="#0E0806" />
                <path d="M -64 -580 Q 0 -660 64 -580 Z" fill="#0E0806" />
                <path d={`M 60 -360 L ${150 - sombra * 60} ${-470 + sombra * 140}`} stroke="#0E0806" strokeWidth={40} strokeLinecap="round" />
              </g>
            </svg>
            <Fuego x={300} y={1320} e={0.35 * vela} />
            <Fuego x={860} y={1320} e={0.3 * vela} semilla={4} />
            <svg style={{ position: "absolute", left: 300, top: 1320, overflow: "visible", opacity: vela }} width={1} height={1}>
              <rect x={-14} y={-10} width={28} height={70} fill="#E8DCC4" />
            </svg>
            {/* el vaso de madera cae en cámara lenta */}
            <VasoMadera x={620 + cae * 120} y={1320 + cae * 300} e={1.1} rot={cae * 110} />
            {cae > 0.2
              ? Array.from({ length: 6 }, (_, i) => (
                  <svg key={i} style={{ position: "absolute", left: 640 + cae * 120 + i * 10, top: 1290 + cae * 260 + i * 16 * cae, overflow: "visible" }} width={1} height={1}>
                    <circle r={6 - i * 0.6} fill="#3A1A22" opacity={0.8} />
                  </svg>
                ))
              : null}
          </Camara>
          <Placa texto="453 D.C. · BODA CON ILDICO" aparece={tBeber - 10} hasta={tSeg - 6} y={232} />
          <AbsoluteFill style={{ background: "#000", opacity: (1 - vela) * 0.7 }} />
        </AbsoluteFill>
      ) : null}
      {R > 0 ? (
        <AbsoluteFill style={{ opacity: R }}>
          <Camara tomas={tomasSeguras([{ f: tSeg - 6, x: 600, y: 900, z: 1.0 }, { f: tEnt, x: 600, y: 1000, z: 1.2 }, { f: tTri + 20, x: 600, y: 1080, z: 1.55 }, { f: tEje, x: 620, y: 1000, z: 1.15 }, { f: tSin, x: 600, y: 960, z: 1.05 }])} vaiven={0.4}>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              <rect x={-500} y={-500} width={2100} height={3000} fill="#1E2A22" />
              {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={az(i) * 1500 - 200} cy={az(i + 9) * 2400 - 200} r={30 + az(i * 3) * 60} fill="#26342A" />)}
              {/* lecho viejo (arena) y agua */}
              <path d={caminoP(rio)} stroke="#6E6450" strokeWidth={170} fill="none" strokeLinecap="round" />
              <path d={caminoP(rio)} stroke="#2E4A66" strokeWidth={150} fill="none" strokeLinecap="round" opacity={Math.min(1, aguaVieja)} />
              <path d={caminoP(rio)} stroke="#4E6E8E" strokeWidth={40} fill="none" strokeLinecap="round" strokeDasharray="40 60" strokeDashoffset={-f * 3} opacity={0.5 * Math.min(1, aguaVieja)} />
              {/* canal de desvío */}
              <path d={caminoP(canal)} stroke="#4A4030" strokeWidth={130} fill="none" strokeLinecap="round" opacity={desvio} />
              <path d={caminoP(canal)} stroke="#2E4A66" strokeWidth={110} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - desvio} opacity={1 - vuelve} />
              {/* represa de troncos */}
              <path d="M 520 720 L 690 700" stroke="#5A3A22" strokeWidth={34} strokeLinecap="round" opacity={desvio * (1 - vuelve)} />
            </svg>
            <div style={{ opacity: 1 - vuelve * 0.92 }}>
              <Ataud x={600} y={1000 + 80 * baja - 200 * (1 - baja)} abre={abre} e={0.75 + 0.1 * (1 - baja)} />
            </div>
            {[
              [330, 820],
              [380, 1240],
              [830, 1300],
              [880, 900],
            ].map(([x, y], i) => (
              <React.Fragment key={i}>
                <Fuego x={x} y={y} e={0.22 * antorchas(i)} semilla={i} op={antorchas(i)} />
                <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
                  <rect x={-6} y={0} width={12} height={90} fill="#4A3018" />
                </svg>
              </React.Fragment>
            ))}
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: ent(f, tEje, tEje + 20) }} width={1} height={1}>
              {[[300, 1000, -30], [880, 1120, 20]].map(([x, y, r], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                  <rect x={-6} y={-90} width={12} height={150} fill="#5A3A22" />
                  <path d="M -26 60 L 26 60 L 20 110 L -20 110 Z" fill="#6A6E74" />
                </g>
              ))}
            </svg>
            <HiloDorado puntos={rio} progreso={ent(f, tSeg, tTisa + 30)} grosor={8} desde={ent(f, tDesv, tEnt) * 0.98} />
            <HiloDorado puntos={canal} progreso={desvio} grosor={6} desde={ent(f, tDev, tDev + 30)} />
          </Camara>
          <Placa texto="RÍO TISZA · 453 – 454 D.C." aparece={tSeg - 2} hasta={duracion + 20} y={232} />
          <Etiqueta texto="HUNGRÍA" x={540} y={340} aparece={tTisa} hasta={tTri - 6} tam={34} color={HP.pergamino} />
          <Etiqueta texto="TRIPLE ATAÚD: ORO · PLATA · HIERRO" x={540} y={340} aparece={tTri - 2} hasta={tEje - 6} tam={34} />
          <Etiqueta texto="EL DESVÍO DEL RÍO: TRADICIÓN POSTERIOR" x={540} y={340} aparece={tOcu - 4} hasta={tSin} tam={28} color={HP.pergamino} />
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0), rgba(0,0,10,0.55) 80%)" }} />
        </AbsoluteFill>
      ) : null}
      {M > 0 ? (
        <AbsoluteFill style={{ opacity: M }}>
          <Camara tomas={tomasSeguras([{ f: tSin - 6, ...xy(proy(28, 48)), z: 0.8 }, { f: duracion, ...xy(proy(28, 48)), z: 0.72 }])} vaiven={0.4}>
            <MapaEuropa id="m-fin" rios={["danubio", "tisza", "volga"]} tono="noche">
              <defs>
                {cortes.map((_, i) => {
                  const lon0 = i === 0 ? -20 : cortes[i - 1];
                  const lon1 = cortes[i];
                  const [x0] = proy(lon0, 50);
                  const [x1] = proy(lon1, 50);
                  return (
                    <clipPath key={i} id={`${idc}${i}`}>
                      <path d={`M ${x0 - (i ? 20 : 0)} -2000 L ${x1 + 30} -2000 L ${x1 - 20} 400 L ${x1 + 30} 900 L ${x1} 4000 L ${x0} 4000 L ${x0 + (i ? 30 : 0)} 900 L ${x0 - (i ? 20 : 0)} 400 Z`} />
                    </clipPath>
                  );
                })}
                <clipPath id={`${idc}u`}>
                  <rect x={proy(44, 50)[0] - 20} y={-2000} width={4000} height={6000} />
                </clipPath>
              </defs>
              {[...cortes.map((_, i) => `${idc}${i}`), `${idc}u`].map((c, i) => {
                const dx = (i - 2.5) * 70 * rompe;
                const dy = (az(i) - 0.5) * 120 * rompe;
                return (
                  <g key={c} clipPath={`url(#${c})`}>
                    <g transform={`translate(${dx} ${dy}) rotate(${(az(i + 4) - 0.5) * 8 * rompe} 1100 500)`}>
                      <Zona pts={ZONA_HUNA} color={HP.bronce} op={1 - rompe * 0.35} borde={HP.dorado} />
                    </g>
                  </g>
                );
              })}
              <NombreMapa lon={30} lat={51.6} texto="IMPERIO HUNO" op={1 - rompe} tam={70} color={HP.dorado} espacio={10} />
            </MapaEuropa>
            {[[16, 49], [22, 48], [28, 49]].map(([lo, la], i) => {
              const [x, y] = proy(lo, la);
              return <Estandarte key={i} x={x} y={y + 60} nombre="" color={[HP.bronce, HP.ocre, "#3E5A86"][i]} aparece={tHijos - 6 + i * 4} apagado={ent(f, tReb + i * 6, tReb + 20 + i * 6)} e={0.7} />;
            })}
            {Array.from({ length: 6 }, (_, i) => {
              const t = ent(f, tReb - 4 + i * 3, tReb + 26 + i * 3);
              const [x, y] = proy(14 + i * 6, 49 - (i % 2) * 2);
              const ang = (i / 6) * Math.PI * 2;
              return t > 0 ? (
                <svg key={i} style={{ position: "absolute", left: x, top: y, overflow: "visible", opacity: Math.min(1, t * 2) }} width={1} height={1}>
                  <path d={`M 0 0 L ${Math.cos(ang) * 130 * t} ${Math.sin(ang) * 90 * t}`} stroke={HP.pergamino} strokeWidth={10} strokeLinecap="round" />
                </svg>
              ) : null;
            })}
          </Camara>
          <Etiqueta texto="SUS HIJOS SE DISPUTAN EL PODER" x={540} y={360} aparece={tHijos - 2} hasta={t454 - 6} tam={32} color={HP.pergamino} />
          <AnioGrande texto="454 d.C." aparece={t454} hasta={duracion + 30} y={330} tam={120} sub={tReb > 0 && f > tReb ? "REBELIÓN DE LOS PUEBLOS SOMETIDOS" : undefined} />
          <Placa texto="RÍO TISZA · 453 – 454 D.C." aparece={-20} hasta={t454 - 6} y={232} />
          <AbsoluteFill style={{ background: HP.noche, opacity: ent(f, tDis + 10, duracion) * 0.5 }} />
        </AbsoluteFill>
      ) : null}
      <Acabado fuerza={0.9} calido={0.4} />
      <Sfx archivo="fuego" en={0} volumen={0.15} />
      <Sfx archivo="tension" en={tAhog - 20} volumen={0.3} />
      <Sfx archivo="madera" en={tAhog + 26} volumen={0.4} />
      <Sfx archivo="apagar" en={tDorm + 4} volumen={0.35} />
      <Sfx archivo="viento" en={tSeg - 6} volumen={0.2} />
      <Sfx archivo="agua" en={tDesv - 4} volumen={0.4} />
      <Sfx archivo="brillo" en={tTri} volumen={0.25} />
      <Sfx archivo="agua" en={tDev - 4} volumen={0.45} />
      <Sfx archivo="apagar" en={tEje} volumen={0.3} />
      <Sfx archivo="tambor" en={tHijos} volumen={0.3} />
      <Sfx archivo="marca" en={t454} volumen={0.3} />
      <Sfx archivo="trueno" en={tReb} volumen={0.35} />
    </AbsoluteFill>
  );
};
const caminoP = (pts: P[]) => {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const p0 = pts[Math.max(0, i - 2)];
    const p1 = pts[i - 1];
    const p2 = pts[i];
    const p3 = pts[Math.min(pts.length - 1, i + 1)];
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
};

// ================= 10. CIERRE DEL CANAL =================
export const EmblemaHilo: React.FC<{ p: number; cx: number; cy: number; r?: number }> = ({ p, cx, cy, r = 150 }) => {
  const anillo = React.useMemo(() => ovalo(cx, cy, r, r, 1.0, -90, 48), [cx, cy, r]);
  const lazo: P[] = React.useMemo(
    () => [[cx - r * 0.45, cy - r * 0.6], [cx + r * 0.45, cy - r * 0.6], [cx, cy], [cx + r * 0.45, cy + r * 0.6], [cx - r * 0.45, cy + r * 0.6], [cx, cy], [cx - r * 0.45, cy - r * 0.6]],
    [cx, cy, r],
  );
  return (
    <>
      <HiloDorado puntos={anillo} progreso={ent(p, 0, 0.6)} grosor={9} />
      <HiloDorado puntos={lazo} progreso={ent(p, 0.4, 1)} grosor={7} pasos={1} />
    </>
  );
};

const Cierre: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const cx = 540;
  const cy = 700;
  const hilos: P[][] = React.useMemo(
    () =>
      [
        [-60, 200],
        [1140, 260],
        [-80, 1300],
        [1160, 1200],
        [540, -80],
        [200, 1700],
        [900, 1720],
        [-80, 700],
      ].map(([x, y], i) => [[x, y], [x + (cx - x) * 0.5 + (i % 2 ? 120 : -120), y + (cy - y) * 0.5], [cx + Math.cos(i) * 150, cy + Math.sin(i) * 150]] as P[]),
    [],
  );
  const conv = ent(f, 0, 34, Easing.inOut(Easing.cubic));
  const emb = ent(f, 26, 66) * 1;
  const titulo = ent(f, 54, 74, Easing.out(Easing.cubic));
  const lema = ent(f, 72, 90);
  const pulso = 0.85 + 0.15 * Math.sin(f / 10);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, ${HP.noche2}, ${HP.noche} 70%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.08 }}>
        <filter id="cierre-perg">
          <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves={4} seed={5} />
          <feColorMatrix values="0 0 0 0 0.91  0 0 0 0 0.86  0 0 0 0 0.77  0 0 0 1 0" />
        </filter>
        <rect width={1080} height={1920} filter="url(#cierre-perg)" />
      </svg>
      {hilos.map((h, i) => (
        <HiloDorado key={i} puntos={h} progreso={conv} desde={ent(f, 30, 50)} grosor={5} />
      ))}
      <div style={{ position: "absolute", inset: 0, opacity: pulso }}>
        <EmblemaHilo p={emb} cx={cx} cy={cy} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: emb }}>
        <circle cx={cx} cy={cy} r={260} fill={HP.dorado} opacity={0.08 * pulso} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 930, textAlign: "center", opacity: titulo, translate: `0px ${(1 - titulo) * 40}px` }}>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 104, lineHeight: 1.0, letterSpacing: 2, color: "#FFFFFF", textShadow: "0 0 40px rgba(212,175,55,0.45), 0 8px 20px rgba(0,0,0,0.5)" }}>
          EL PASADO
          <br />
          <span style={{ color: HP.dorado }}>DEL PASADO</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 1180, textAlign: "center", opacity: lema, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 50, letterSpacing: 3, color: HP.pergamino }}>
        {escena.lema ?? "El hilo de la historia"}
      </div>
      <div style={{ position: "absolute", left: 340, right: 340, top: 1262, height: 3, background: HP.dorado, opacity: lema, scale: `${lema} 1` }} />
      <Brasas x={140} y={300} ancho={800} alto={1100} n={16} color={HP.doradoClaro} semilla={6} op={0.5} />
      <Sfx archivo="brillo" en={2} volumen={0.3} />
      <Sfx archivo="whoosh" en={6} volumen={0.25} />
      <Sfx archivo="brillo" en={56} volumen={0.35} />
    </AbsoluteFill>
  );
};

export const ESCENAS_ATILA_3 = { "atila/catalaunicos": Catalaunicos, "atila/italia": Italia, "atila/muerte": Muerte, "atila/cierre": Cierre };
