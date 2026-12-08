// Atila, el Azote de Dios — capítulo 1: gancho, origen de los hunos y retrato de Prisco.
// Ilustraciones originales del canal. Fuentes en producciones/2026-12-08-atila/fuentes.md.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import type { EscenaAnimada } from "../../video/tipos";
import { Sfx } from "../comun";
import { Camara, Capa } from "../jesus-12-30/escenarios";
import { Fig, manoDe } from "../jesus-12-30/escenas";
import { tomasSeguras, useM } from "../historia/tiempo";
import { MapaEuropa, NombreMapa, proy, RIOS, Zona, ZONA_HUNA, caminoLL } from "../historia/mapa";
import {
  Acabado,
  AnioGrande,
  barrido,
  Brasas,
  Destello,
  ent,
  Estandarte,
  Fuego,
  FUENTE_SERIFA,
  FUENTE_TITULO,
  HiloDorado,
  HP,
  Humo,
  Jinete,
  ovalo,
  P,
  Placa,
  PastoAlto,
  useIdLimpio,
  az,
} from "../historia/piezas";

export type PE = { escena: EscenaAnimada };

// ---------- objetos del gancho ----------
export const PlatoMadera: React.FC<{ x: number; y: number; e?: number; luz?: number }> = ({ x, y, e = 1, luz = 0 }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <g transform={`scale(${e})`}>
      <ellipse cx={0} cy={10} rx={120} ry={30} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={0} rx={112} ry={34} fill="#8A5E36" stroke="#4A3018" strokeWidth={4} />
      <ellipse cx={0} cy={-4} rx={88} ry={24} fill="#9C6C40" />
      {[-60, -30, 0, 30, 60].map((dx) => (
        <path key={dx} d={`M ${dx - 20} ${-18 + Math.abs(dx) * 0.08} Q ${dx} ${-4} ${dx + 18} ${16 - Math.abs(dx) * 0.08}`} stroke="#6E4824" strokeWidth={2.5} fill="none" opacity={0.6} />
      ))}
      <path d="M -40 -8 Q -46 -34 -6 -36 Q 36 -38 40 -14 Q 30 2 -6 4 Q -36 4 -40 -8 Z" fill="#6A3A22" stroke="#3A1E10" strokeWidth={3} />
      <path d="M -24 -22 Q 0 -30 24 -20" stroke="#8A5A3A" strokeWidth={4} fill="none" />
      <ellipse cx={0} cy={-4} rx={150} ry={60} fill="#FFE9A8" opacity={0.25 * luz} />
    </g>
  </svg>
);

export const VasoMadera: React.FC<{ x: number; y: number; e?: number; rot?: number }> = ({ x, y, e = 1, rot = 0 }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <g transform={`rotate(${rot}) scale(${e})`}>
      <path d="M -30 -80 L 30 -80 L 22 0 L -22 0 Z" fill="#8A5E36" stroke="#4A3018" strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={0} cy={-80} rx={30} ry={8} fill="#5A3A1E" stroke="#4A3018" strokeWidth={3} />
      <path d="M -26 -56 L 26 -56 M -24 -26 L 24 -26" stroke="#6E4824" strokeWidth={3} opacity={0.6} />
    </g>
  </svg>
);

// Corona de laurel y diadema imperial caídas (Roma de Occidente y de Oriente).
const Coronas: React.FC<{ x: number; y: number; luz: number }> = ({ x, y, luz }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <ellipse cx={20} cy={14} rx={210} ry={40} fill="#000" opacity={0.35} />
    <g transform="rotate(-8)">
      <ellipse cx={-60} cy={0} rx={92} ry={30} fill="none" stroke="#9A7A2A" strokeWidth={10} />
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2;
        const px = -60 + Math.cos(a) * 92;
        const py = Math.sin(a) * 30;
        return <ellipse key={i} cx={px} cy={py} rx={16} ry={7} fill={i % 2 ? "#D4AF37" : "#B8922A"} transform={`rotate(${(a * 180) / Math.PI + 60} ${px} ${py})`} />;
      })}
    </g>
    <g transform="translate(120 6) rotate(14)">
      <ellipse cx={0} cy={0} rx={80} ry={26} fill="none" stroke="#B8922A" strokeWidth={16} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 80} cy={Math.sin(a) * 26} r={6} fill="#F4EFE4" />;
      })}
      <rect x={-12} y={-40} width={24} height={24} rx={4} fill="#7A2A5A" stroke="#D4AF37" strokeWidth={4} />
    </g>
    <ellipse cx={20} cy={0} rx={260} ry={80} fill="#FFE9A8" opacity={0.22 * luz} />
  </svg>
);

// Ciudad amurallada en llamas, en silueta contra el horizonte.
export const CiudadEnLlamas: React.FC<{ y: number; semilla?: number }> = ({ y, semilla = 0 }) => {
  const torres = Array.from({ length: 16 }, (_, i) => ({ x: -200 + i * 95 + az(i + semilla) * 30, h: 50 + az(i * 3 + semilla) * 110, w: 40 + az(i * 5) * 50 }));
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: y, overflow: "visible" }} width={1} height={1}>
        <path d={`M -300 0 L -300 -40 ${torres.map((t) => `L ${t.x} -40 L ${t.x} ${-40 - t.h} L ${t.x + t.w} ${-40 - t.h} L ${t.x + t.w} -40`).join(" ")} L 1400 -40 L 1400 60 L -300 60 Z`} fill="#160D0A" />
        <path d="M 380 -40 L 380 -150 Q 450 -230 520 -150 L 520 -40 Z" fill="#160D0A" />
        {torres.map((t, i) => (i % 3 === 0 ? <rect key={i} x={t.x + t.w / 2 - 5} y={-40 - t.h * 0.6} width={10} height={16} fill="#F2A33A" opacity={0.8} /> : null))}
      </svg>
      {[60, 300, 640, 900].map((x, i) => (
        <React.Fragment key={i}>
          <Humo x={x} y={y - 90} n={9} alto={900} ancho={190} op={0.75} vel={0.7} semilla={i * 4 + semilla} color="#2A2220" />
          <Fuego x={x} y={y - 40} e={0.55 + 0.15 * (i % 2)} semilla={i + semilla} />
        </React.Fragment>
      ))}
    </>
  );
};

// ================= 1. GANCHO =================
const Gancho: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tAustero = useM(escena, "austero");
  const tPlatos = useM(escena, "platos");
  const tImperios = useM(escena, "dos imperios");
  const tAzote = useM(escena, "Azote");
  const tomas = tomasSeguras([
    { f: 0, x: 580, y: 860, z: 1.34 },
    { f: Math.max(24, tAustero - 8), x: 570, y: 880, z: 1.2 },
    { f: tPlatos - 6, x: 560, y: 900, z: 1.16 },
    { f: tPlatos + 28, x: 520, y: 1140, z: 1.3 },
    { f: tImperios + 46, x: 570, y: 1140, z: 1.3 },
    { f: tAzote - 26, x: 540, y: 960, z: 1.06 },
    { f: duracion, x: 540, y: 940, z: 1.12 },
  ]);
  // hilo en cuatro tramos (cada uno con estela que se apaga)
  const S1: P[] = React.useMemo(() => [[1180, 360], [1000, 520], ...ovalo(600, 820, 250, 320, 1.05, -25)], []);
  const S2: P[] = React.useMemo(() => [S1[S1.length - 1], [470, 1060], [330, 1200], ...ovalo(380, 1282, 140, 46, 1, 200)], [S1]);
  const S3: P[] = React.useMemo(() => [S2[S2.length - 1], [560, 1236], [700, 1250], ...ovalo(720, 1296, 200, 60, 0.9, 190)], [S2]);
  const S4: P[] = React.useMemo(() => [S3[S3.length - 1], [600, 1150], [220, 900], [120, 640], [150, 548], [400, 540], [700, 536], [980, 540]], [S3]);
  const p1 = ent(f, tAustero - 10, tAustero + 34);
  const p2 = ent(f, tPlatos - 8, tPlatos + 24);
  const p3 = ent(f, tImperios - 4, tImperios + 26);
  const p4 = ent(f, tAzote - 30, tAzote + 18, Easing.inOut(Easing.quad));
  const texto = ent(f, tAzote - 12, tAzote + 18);
  const emerge = ent(f, 0, 22, Easing.out(Easing.cubic));
  const destello = 1 - ent(f, 0, 8);
  const luzPlato = ent(f, tPlatos + 8, tPlatos + 26) * (1 - ent(f, tAzote, tAzote + 40) * 0.6);
  const luzCoronas = ent(f, tImperios + 6, tImperios + 26) * (1 - ent(f, tAzote, tAzote + 40) * 0.6);
  return (
    <AbsoluteFill style={{ background: HP.noche }}>
      <AbsoluteFill style={barrido(f, duracion - 9, duracion, 1)}>
        <Camara tomas={tomas} vaiven={1.2}>
          <Capa k={0.25}>
            <div style={{ position: "absolute", left: -600, top: -600, width: 2300, height: 1700, background: "linear-gradient(180deg,#0E0A0E 0%,#2A1412 38%,#6E2A18 62%,#C2602A 80%,#E08A3A 88%)" }} />
          </Capa>
          <Capa k={0.4}>
            <CiudadEnLlamas y={1010} />
          </Capa>
          <Capa k={0.65}>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              <path d="M -400 1420 Q 160 1110 520 1062 Q 600 1050 690 1064 Q 1050 1120 1500 1400 L 1500 2300 L -400 2300 Z" fill="#1E1410" />
              <path d="M -400 1420 Q 160 1110 520 1062 Q 600 1050 690 1064 Q 1050 1120 1500 1400" stroke="#C2602A" strokeWidth={5} fill="none" opacity={0.55} />
            </svg>
            <Humo x={560} y={1120} n={8} alto={420} ancho={240} op={0.3 * (1 - emerge * 0.6)} vel={0.5} color="#3A2E2A" semilla={20} />
            <div style={{ opacity: 0.88 + 0.12 * emerge, translate: `0px ${(1 - emerge) * 40}px` }}>
              <Jinete x={600} y={1066} e={1.32} quieto silueta="#0B0705" />
            </div>
          </Capa>
          <Capa k={1}>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              <path d="M -300 1250 Q 300 1196 600 1206 Q 950 1214 1400 1262 L 1400 2400 L -300 2400 Z" fill="#140D0A" />
              <path d="M -300 1250 Q 300 1196 600 1206 Q 950 1214 1400 1262" stroke="#8A4A24" strokeWidth={4} fill="none" opacity={0.6} />
            </svg>
            <div style={{ opacity: ent(f, tPlatos - 16, tPlatos + 4) }}>
              <PlatoMadera x={380} y={1282} luz={luzPlato} />
              <VasoMadera x={250} y={1286} e={0.8} />
            </div>
            <div style={{ opacity: ent(f, tImperios - 10, tImperios + 8) }}>
              <Coronas x={700} y={1296} luz={luzCoronas} />
            </div>
            <HiloDorado puntos={S1} progreso={p1} desde={Math.max(0, p1 - 0.55) + ent(f, tPlatos, tPlatos + 30) * 0.6} grosor={7} />
            <HiloDorado puntos={S2} progreso={p2} desde={ent(f, tImperios, tImperios + 30) * 0.9} grosor={7} cabeza={p3 <= 0} />
            <HiloDorado puntos={S3} progreso={p3} desde={ent(f, tAzote - 20, tAzote + 6) * 0.95} grosor={7} cabeza={p4 <= 0} />
            <HiloDorado puntos={S4} progreso={p4} desde={Math.max(0, p4 - 0.45)} grosor={7} />
            <Destello x={380} y={1270} en={tPlatos + 22} tam={70} />
            <Destello x={720} y={1280} en={tImperios + 22} tam={70} />
          </Capa>
          <Capa k={1.3}>
            <PastoAlto y={1690} color="#0A0705" alto={300} semilla={3} desenfoque={5} />
          </Capa>
        </Camara>
        <Brasas x={0} y={300} ancho={1080} alto={1500} n={46} semilla={2} />
        <AbsoluteFill style={{ background: "#FFC27A", opacity: destello * 0.12, mixBlendMode: "screen" }} />
        {/* FLAGELLUM DEI · AZOTE DE DIOS: el hilo lo graba en el aire */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 296, textAlign: "center", clipPath: `inset(-40px ${100 - texto * 100}% -40px -10px)` }}>
          <div style={{ fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 94, letterSpacing: 5, color: HP.dorado, textShadow: `0 0 26px rgba(212,175,55,0.7), 0 6px 14px rgba(0,0,0,0.8)` }}>FLAGELLUM DEI</div>
          <div style={{ marginTop: 6, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 62, letterSpacing: 8, color: "#FFFFFF", textShadow: "0 4px 16px rgba(0,0,0,0.9)" }}>· AZOTE DE DIOS ·</div>
        </div>
        <Acabado fuerza={1} calido={1} />
      </AbsoluteFill>
      <Sfx archivo="tambor" en={0} volumen={0.6} />
      <Sfx archivo="fuego" en={2} volumen={0.22} />
      <Sfx archivo="viento" en={4} volumen={0.2} />
      <Sfx archivo="brillo" en={tAustero - 6} volumen={0.22} />
      <Sfx archivo="madera" en={tPlatos + 18} volumen={0.3} />
      <Sfx archivo="marca" en={tImperios + 20} volumen={0.3} />
      <Sfx archivo="tambor" en={tAzote - 6} volumen={0.45} />
      <Sfx archivo="brillo" en={tAzote} volumen={0.3} />
      <Sfx archivo="whoosh" en={duracion - 10} volumen={0.4} />
    </AbsoluteFill>
  );
};

// ================= 2. ORIGEN Y ASCENSO =================
const Origen: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tAsia = useM(escena, "Asia Central");
  const tInvad = useM(escena, "invadieron");
  const tEmpuj = useM(escena, "empujaron");
  const tFront = useM(escena, "fronteras");
  const t434 = useM(escena, "treinta y cuatro");
  const tBleda = useM(escena, "hermano Bleda");
  const t445 = useM(escena, "cuarenta y cinco");
  const tAsesin = useM(escena, "asesinado");
  const tUnico = useM(escena, "único");
  const tAlem = useM(escena, "Alemania");
  const tCasp = useM(escena, "Caspio");
  const [px, py] = proy(20.5, 47.2);
  const tomas = tomasSeguras([
    { f: 0, ...xy(proy(47, 47)), z: 1.05 },
    { f: tInvad - 6, ...xy(proy(44, 47.5)), z: 1.0 },
    { f: tEmpuj + 10, ...xy(proy(24, 48)), z: 0.98 },
    { f: tFront + 30, ...xy(proy(17, 48.5)), z: 1.02 },
    { f: t434 - 6, x: px, y: py, z: 1.55 },
    { f: tAsesin + 24, x: px, y: py + 10, z: 1.62 },
    { f: tUnico, ...xy(proy(28, 48)), z: 0.9 },
    { f: tCasp + 20, ...xy(proy(30, 47.5)), z: 0.66 },
    { f: duracion, ...xy(proy(30, 47.5)), z: 0.64 },
  ]);
  const llegada: P[] = React.useMemo(() => [proy(64, 45), proy(57, 47.2), proy(52, 48.4), proy(46.5, 48.8), proy(40, 48.3), proy(34, 47.4), proy(29.5, 46.8), proy(25, 46.6), proy(21.5, 47.0)], []);
  const pLlegada = ent(f, tAsia - 14, tInvad + 50);
  const empuje = ent(f, tEmpuj - 4, tFront + 14);
  const limes = ent(f, tEmpuj, tFront + 20);
  const zona = ent(f, tUnico, tCasp + 10);
  const extiendeO: P[] = React.useMemo(() => [proy(21.5, 47.0), proy(17, 48.8), proy(13, 49.8), proy(9.5, 50.2)], []);
  const extiendeE: P[] = React.useMemo(() => [proy(21.5, 47.0), proy(28, 48.6), proy(36, 49.6), proy(43, 49.0), proy(48.5, 47.0)], []);
  const pExt = ent(f, tUnico - 4, tCasp + 6);
  const flechasG = [
    { a: proy(10, 54), b: proy(8.4, 50.6) },
    { a: proy(16, 54.5), b: proy(13.5, 48.9) },
    { a: proy(22, 52.5), b: proy(21.5, 45.4) },
    { a: proy(30, 49.5), b: proy(27.5, 44.6) },
  ];
  const rojo = ent(f, tAsesin - 4, tAsesin + 4) * (1 - ent(f, tAsesin + 10, tAsesin + 26));
  return (
    <AbsoluteFill style={{ background: HP.pergamino2 }}>
      <AbsoluteFill style={{ ...barrido(f, 0, 10, 1, true) }}>
        <Camara tomas={tomas} vaiven={0.6}>
          <MapaEuropa id="m-origen" rios={["danubio", "rin", "volga", "don", "tisza"]}>
            <Zona pts={ZONA_HUNA} color={HP.ocre} op={zona} borde={HP.bronce} rayado />
            {/* frontera de Roma (limes del Rin y el Danubio) */}
            <path d={caminoLL(RIOS.rin, false)} stroke={HP.bronce} strokeWidth={10} fill="none" strokeDasharray="22 14" opacity={limes} pathLength={1} />
            <path d={caminoLL(RIOS.danubio, false)} stroke={HP.bronce} strokeWidth={10} fill="none" strokeDasharray="22 14" opacity={limes} />
            {flechasG.map((fl, i) => {
              const t = ent(f, tEmpuj - 4 + i * 6, tFront + 6 + i * 6);
              if (t <= 0) return null;
              const x = fl.a[0] + (fl.b[0] - fl.a[0]) * t;
              const y = fl.a[1] + (fl.b[1] - fl.a[1]) * t;
              const ang = (Math.atan2(fl.b[1] - fl.a[1], fl.b[0] - fl.a[0]) * 180) / Math.PI;
              return (
                <g key={i} opacity={Math.min(1, t * 3)}>
                  <path d={`M ${fl.a[0]} ${fl.a[1]} L ${x} ${y}`} stroke="#6E4F32" strokeWidth={16} strokeLinecap="round" opacity={0.75} />
                  <path d="M -34 -30 L 26 0 L -34 30 Z" fill="#6E4F32" transform={`translate(${x} ${y}) rotate(${ang})`} />
                </g>
              );
            })}
            <NombreMapa lon={15} lat={55.2} texto="PUEBLOS GERMÁNICOS" op={empuje * (1 - ent(f, t434 - 14, t434))} tam={44} color={HP.ocre} />
            <NombreMapa lon={14} lat={43.4} texto="IMPERIO ROMANO" op={limes * (1 - ent(f, t434 - 14, t434) * 0.85)} tam={46} color={HP.bronce} espacio={6} />
            <NombreMapa lon={57.5} lat={44.5} texto="ASIA CENTRAL →" op={ent(f, tAsia - 10, tAsia + 6) * (1 - ent(f, tFront, tFront + 20))} tam={44} ancla="end" />
            <NombreMapa lon={9.4} lat={51.6} texto="ACTUAL ALEMANIA" op={ent(f, tAlem - 6, tAlem + 8)} tam={58} color={HP.tinta} />
            <NombreMapa lon={50.6} lat={42.2} texto="MAR CASPIO" op={ent(f, tCasp - 6, tCasp + 8)} tam={58} color={HP.tinta} />
            <NombreMapa lon={30} lat={51.6} texto="IMPERIO HUNO" op={zona} tam={78} color={HP.bronce} espacio={10} />
            <NombreMapa lon={30} lat={45.2} texto="FRONTERAS APROXIMADAS" op={zona * 0.8} tam={30} color={HP.tinta} />
          </MapaEuropa>
          <HiloDorado puntos={llegada} progreso={pLlegada} grosor={9} desde={ent(f, tFront, tFront + 30) * 0.7} />
          <HiloDorado puntos={extiendeO} progreso={pExt} grosor={9} />
          <HiloDorado puntos={extiendeE} progreso={pExt} grosor={9} />
          <Estandarte x={px - 46} y={py + 70} nombre="ATILA" color={HP.dorado} aparece={t434} e={0.62} />
          <Estandarte x={px + 46} y={py + 70} nombre="BLEDA" color="#3E5A86" aparece={tBleda - 4} apagado={ent(f, tAsesin, tAsesin + 18)} e={0.62} />
          <svg style={{ position: "absolute", left: px + 46, top: py - 40, overflow: "visible" }} width={1} height={1}>
            <circle r={140 * rojo + 20} fill={HP.bronce} opacity={0.6 * rojo} />
          </svg>
          <Destello x={px - 46} y={py - 120} en={t434 + 6} tam={50} />
        </Camara>
        <Placa texto="IMPERIO HUNO · 434 – 445 D.C." aparece={t434 - 10} hasta={duracion - 20} y={232} />
        <AnioGrande texto="434 d.C." aparece={t434} hasta={t445 - 8} y={330} tam={120} />
        <AnioGrande texto="445 d.C." aparece={t445} hasta={tUnico + 10} y={330} tam={120} />
        <AbsoluteFill style={{ background: HP.bronce, opacity: rojo * 0.22, mixBlendMode: "multiply" }} />
        <Acabado fuerza={0.8} calido={0.6} />
      </AbsoluteFill>
      <Sfx archivo="whoosh" en={0} volumen={0.3} />
      <Sfx archivo="tambor" en={tAsia - 10} volumen={0.35} />
      <Sfx archivo="galope" en={tInvad - 10} volumen={0.3} />
      <Sfx archivo="marca" en={tEmpuj} volumen={0.3} />
      <Sfx archivo="brillo" en={t434} volumen={0.25} />
      <Sfx archivo="tela" en={tBleda} volumen={0.3} />
      <Sfx archivo="brillo" en={t445} volumen={0.25} />
      <Sfx archivo="tension" en={tAsesin - 6} volumen={0.35} />
      <Sfx archivo="expansion" en={tUnico} volumen={0.35} />
    </AbsoluteFill>
  );
};
const xy = (p: P) => ({ x: p[0], y: p[1] });

// ================= 3. EL RETRATO DE PRISCO =================
const CopaOro: React.FC<{ x: number; y: number; e?: number; brillo?: number }> = ({ x, y, e = 1, brillo = 0 }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <g transform={`scale(${e})`}>
      <path d="M -34 -70 Q -34 -20 0 -14 Q 34 -20 34 -70 Z" fill="#D4AF37" stroke="#8A6A1E" strokeWidth={3} />
      <rect x={-5} y={-16} width={10} height={26} fill="#B8922A" />
      <ellipse cx={0} cy={12} rx={22} ry={6} fill="#B8922A" />
      <ellipse cx={0} cy={-70} rx={34} ry={8} fill="#F6E08A" stroke="#8A6A1E" strokeWidth={2} />
      <circle cx={-12} cy={-44} r={6} fill="#8F241E" />
      <circle cx={12} cy={-40} r={5} fill="#3E5A86" />
      <circle cx={-14} cy={-60} r={30} fill="#FFF4C4" opacity={0.5 * brillo} />
    </g>
  </svg>
);

const Prisco: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tPrisco = useM(escena, "Prisco");
  const tBaja = useM(escena, "baja estatura");
  const tGener = useM(escena, "generales");
  const tOro = useM(escena, "oro saqueado");
  const tRopas = useM(escena, "ropas simples");
  const tPlatos = useM(escena, "platos");
  const tAutor = useM(escena, "autoridad");
  const SUELO = 1380;
  const tomas = tomasSeguras([
    { f: 0, x: 330, y: 900, z: 1.3 },
    { f: tPrisco + 20, x: 360, y: 880, z: 1.25 },
    { f: tBaja - 4, x: 560, y: 980, z: 1.45 },
    { f: tGener - 4, x: 560, y: 960, z: 1.4 },
    { f: tOro + 6, x: 560, y: 820, z: 1.06 },
    { f: tRopas - 4, x: 560, y: 840, z: 1.08 },
    { f: tPlatos - 2, x: 560, y: 1040, z: 1.5 },
    { f: tAutor + 4, x: 560, y: 1150, z: 1.95 },
    { f: duracion, x: 560, y: 1120, z: 1.8 },
  ]);
  const brillo = ent(f, tOro - 4, tOro + 10) * (1 - ent(f, tRopas, tRopas + 20) * 0.7);
  const anillo = ent(f, tPlatos - 6, tPlatos + 26);
  const bGen1 = { hombro: 20, codo: 70, mano: "abierta" as const };
  const bGen2 = { hombro: 24, codo: 76, mano: "abierta" as const };
  const m1 = manoDe(230, SUELO - 120, 400, bGen1, 1);
  const m2 = manoDe(880, SUELO - 120, 400, bGen2, -1);
  const brasero = 0.6 + 0.4 * Math.sin(f / 5) * Math.sin(f / 7.3);
  const id = useIdLimpio();
  return (
    <AbsoluteFill style={{ background: "#1A120C" }}>
      <Camara tomas={tomas} vaiven={0.8}>
        {/* fondo: carpa de fieltro con colgaduras */}
        <Capa k={0.4}>
          <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
            <defs>
              <radialGradient id={`${id}l`} cx="50%" cy="60%" r="60%">
                <stop offset="0%" stopColor="#A8683A" />
                <stop offset="100%" stopColor="#2A1A10" />
              </radialGradient>
            </defs>
            <path d="M -500 300 Q 540 80 1580 300 L 1580 1600 L -500 1600 Z" fill={`url(#${id}l)`} />
            {[-260, 120, 540, 960, 1340].map((x, i) => (
              <g key={i}>
                <path d={`M ${x - 120} 420 L ${x + 120} 420 L ${x + 110} 1060 L ${x - 110} 1060 Z`} fill={i % 2 ? HP.bronce : "#5A3A22"} opacity={0.85} />
                {Array.from({ length: 6 }, (_, k) => (
                  <path key={k} d={`M ${x - 100} ${480 + k * 100} L ${x} ${440 + k * 100} L ${x + 100} ${480 + k * 100}`} stroke={HP.dorado} strokeWidth={5} fill="none" opacity={0.35} />
                ))}
              </g>
            ))}
            {[-60, 340, 740, 1140].map((x) => <rect key={x} x={x} y={200} width={34} height={1300} fill="#3A2414" />)}
          </svg>
        </Capa>
        {/* generales con oro saqueado */}
        <Capa k={0.72}>
          <Fig quien="general" x={230} suelo={SUELO - 120} ancho={400} giro={0.3} brazoDer={bGen1} semilla={2} boca={{ curva: 10 }} />
          <Fig quien="general2" x={880} suelo={SUELO - 120} ancho={400} giro={-0.3} espejo brazoIzq={bGen2} semilla={5} boca={{ curva: 8 }} />
          <CopaOro x={m1.x} y={m1.y - 10} e={1.1} brillo={brillo} />
          <CopaOro x={m2.x} y={m2.y - 10} e={1.1} brillo={brillo} />
          <Destello x={m1.x - 10} y={m1.y - 70} en={tOro + 2} tam={60} />
          <Destello x={m2.x + 10} y={m2.y - 70} en={tOro + 8} tam={60} />
          {/* cofre con botín */}
          <svg style={{ position: "absolute", left: 980, top: SUELO - 220, overflow: "visible" }} width={1} height={1}>
            <rect x={-120} y={0} width={220} height={110} rx={10} fill="#5A3A22" stroke="#2A1A10" strokeWidth={4} />
            {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-100 + i * 24} cy={-6 + Math.sin(i) * 8} r={16} fill="#D4AF37" stroke="#8A6A1E" strokeWidth={2} />)}
          </svg>
        </Capa>
        {/* Atila: sentado, ropa simple, plato y vaso de madera */}
        <Capa k={1}>
          <Fig quien="atila" x={560} suelo={SUELO} ancho={470} sentado giro={-0.15} mirada={[-0.3, 0]} semilla={1} boca={{ curva: 2 }} cejas={{ y: 2, rot: -2 }} brazoIzq={{ hombro: 14, codo: -40 }} brazoDer={{ hombro: 16, codo: -58 }} />
          <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
            <path d={`M 250 ${SUELO - 150} L 870 ${SUELO - 150} L 900 ${SUELO - 110} L 220 ${SUELO - 110} Z`} fill="#6E4824" stroke="#3A2414" strokeWidth={4} />
            <rect x={240} y={SUELO - 110} width={30} height={130} fill="#4A3018" />
            <rect x={850} y={SUELO - 110} width={30} height={130} fill="#4A3018" />
          </svg>
          <PlatoMadera x={560} y={SUELO - 160} e={0.9} luz={anillo} />
          <VasoMadera x={730} y={SUELO - 150} e={0.75} />
          <HiloDorado puntos={React.useMemo(() => ovalo(560, SUELO - 166, 150, 52, 1.1, 200), [])} progreso={anillo} grosor={5} desde={Math.max(0, anillo - 0.85)} />
        </Capa>
        {/* primer plano: Prisco (de perfil, mira a Atila) y poste desenfocado */}
        <Capa k={1.25}>
          <div style={{ filter: "blur(1.5px)" }}>
            <Fig quien="prisco" x={30} suelo={SUELO + 520} ancho={700} giro={0.6} mirada={[0.6, 0]} semilla={3} brazoIzq={{ hombro: 6, codo: -30 }} brazoDer={{ hombro: 10, codo: -50 }} />
          </div>
          <div style={{ position: "absolute", left: 1090, top: 0, width: 90, height: 2400, background: "#120A06", filter: "blur(8px)" }} />
        </Capa>
      </Camara>
      <Brasas x={0} y={900} ancho={1080} alto={900} n={18} semilla={7} op={0.6 * brasero} />
      <Placa texto="PRISCO · EMBAJADA BIZANTINA · 449 D.C." aparece={tPrisco - 6} hasta={tGener} y={232} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 70%, rgba(255,170,90,0.10), rgba(0,0,0,0) 60%)", opacity: brasero }} />
      <Acabado fuerza={1} calido={1} />
      <Sfx archivo="fuego" en={0} volumen={0.18} />
      <Sfx archivo="pagina" en={tPrisco - 4} volumen={0.3} />
      <Sfx archivo="monedas" en={tOro - 2} volumen={0.4} />
      <Sfx archivo="brillo" en={tOro + 4} volumen={0.2} />
      <Sfx archivo="madera" en={tPlatos} volumen={0.35} />
      <Sfx archivo="brillo" en={tPlatos + 12} volumen={0.22} />
    </AbsoluteFill>
  );
};

export const ESCENAS_ATILA_1 = { "atila/gancho": Gancho, "atila/origen": Origen, "atila/prisco": Prisco };
