// "Constantino I" · capítulo 3: Edicto de Milán (313), Teodosio (380), victoria sobre Licinio (324),
// Concilio de Nicea (325) y el sólido de oro. Ilustraciones originales.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import { FUENTE_SERIFA, FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { Sfx, useMomento } from "../comun";
import { Camara, Capa, lerp } from "../jesus-12-30/escenarios";
import { Fig } from "../jesus-12-30/escenas";
import { azar } from "../ambiente";
import { HIS, Acabado, Columna, Escritura, Etiqueta, HiloDorado, LineaDeTiempo, Lienzo, Particulas, Placa, Rayos, Rollo, Sello, Solido, TituloGrande, cl } from "../historia/piezas";
import { caminoSuave, LUGAR, MapaRomano, PuntoCiudad, tomaEn } from "../historia/mapa";
import { crecientes, Escena, type PropsEscena } from "./base";

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mezclaHex = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * cl(t)).toString(16).padStart(2, "0")).join("");
};

// Sala de palacio con cortinas púrpura y columnas (fondo común).
const SalaPalacio: React.FC<{ luz?: number; tono?: "calido" | "noche" }> = ({ luz = 1, tono = "calido" }) => {
  const f = useCurrentFrame();
  const noche = tono === "noche";
  return (
    <>
      <Capa k={0.3}>
        <AbsoluteFill style={{ width: 1080, height: 1920, background: noche ? "linear-gradient(180deg,#0A0E1A 0%,#1A1424 60%,#120C14 100%)" : "linear-gradient(180deg,#2A1A22 0%,#5A3A30 45%,#3A2620 100%)" }} />
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[-120, 300, 780, 1200].map((x, i) => (
            <path key={x} d={`M ${x - 160} 300 Q ${x - 120 + Math.sin(f / 40 + i) * 8} 900 ${x - 170} 1500 L ${x + 170} 1500 Q ${x + 120 + Math.sin(f / 37 + i) * 8} 900 ${x + 160} 300 Z`} fill={noche ? "#2A0E22" : HIS.purpura} opacity={0.9} />
          ))}
          <rect x={-400} y={1500} width={1900} height={600} fill={noche ? "#141018" : "#6A5444"} />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M ${-400 + i * 170} 1500 L ${-300 + i * 170 - (i - 6) * 60} 2000`} stroke={noche ? "#2A2230" : "#8A7058"} strokeWidth={3} opacity={0.5} />
          ))}
        </svg>
      </Capa>
      <Capa k={0.6}>
        {[60, 1020].map((x) => (
          <Columna key={x} x={x} y={1560} alto={1400} ancho={130} tono={noche ? -1 : 0} luz={noche ? "#6A3040" : "#FFE0A8"} />
        ))}
      </Capa>
      <Rayos x={540} y={-100} n={6} apertura={26} largo={1900} fuerza={luz * (noche ? 0.3 : 1)} />
    </>
  );
};

// ---------- 13. Milán, 313 ----------
const Milan: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fLic = useMomento("Licinio", 0.12);
  const fPro = useMomento("promulgó", 0.38);
  const fHis = useMomento("histórico", 0.62);
  const fPer = useMomento("persecuciones", 0.82);
  const acerca = lerp(f, 0, fLic + 8, 0, 1, Easing.out(Easing.cubic));
  const mano = lerp(f, fLic, fLic + 14, 0, 1, Easing.out(Easing.cubic));
  const abre = lerp(f, fPro - 4, fPro + 26, 0, 1, Easing.inOut(Easing.cubic));
  const tomas = crecientes([
    { f: 0, x: 540, y: 1150, z: 1.15 },
    { f: fPro, x: 540, y: 1080, z: 1.0 },
    { f: duracion, x: 540, y: 1060, z: 1.04 },
  ]);
  const xC = 400 - (1 - acerca) * 140;
  const xL = 680 + (1 - acerca) * 140;
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.5}>
        <SalaPalacio />
        <Fig quien="constantino" x={xC} suelo={1580} ancho={300} caminando={1 - acerca} paso={f / 24} brazoDer={{ hombro: 10 + mano * 60, codo: mano * 10, mano: "abierta" }} giro={0.5} mirada={[4, 0]} semilla={1} />
        <Fig quien="licinio" x={xL} suelo={1580} ancho={300} caminando={1 - acerca} paso={f / 24 + 0.5} brazoIzq={{ hombro: 10 + mano * 60, codo: mano * 10, mano: "abierta" }} giro={-0.5} mirada={[-4, 0]} semilla={5} />
        <Etiqueta texto="CONSTANTINO" x={xC} y={980} aparece={4} hasta={fPro} tam={28} color={HIS.oro} />
        <Etiqueta texto="LICINIO · ORIENTE" x={xL} y={980} aparece={fLic} hasta={fPro} tam={28} />
      </Camara>
      <Rollo cx={540} y={430} w={820} h={560} apertura={abre}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 42, textAlign: "center", fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 46, color: HIS.tinta, letterSpacing: 3 }}>EDICTO DE MILÁN</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 104, textAlign: "center", fontFamily: FUENTE_SERIFA, fontSize: 32, color: "#6A5236", letterSpacing: 4 }}>· 313 D.C. ·</div>
        <Escritura x={70} y={180} ancho={680} n={7} paso={42} progreso={lerp(f, fPro + 10, fHis + 10, 0, 1)} />
      </Rollo>
      {f >= fHis - 10 ? <Sello x={790} y={930} r={64} golpe={fHis} /> : null}
      <Lienzo>
        <HiloDorado d="M 100 460 C 300 380 780 380 980 460" progreso={lerp(f, fPro - 6, fPro + 22, 0, 1)} desde={lerp(f, fPro + 16, fPro + 34, 0, 1)} grosor={6} />
      </Lienzo>
      <Placa texto="MILÁN · 313 D.C." aparece={2} y={320} />
      <Etiqueta texto="Fin de las persecuciones" x={540} y={1060} aparece={fPer} tam={34} color={HIS.oro} />
      <Particulas tipo="polvo" n={24} semilla={21} />
      <Acabado />
      <Sfx archivo="paso" en={6} volumen={0.3} />
      <Sfx archivo="paso" en={20} volumen={0.3} />
      <Sfx archivo="tela" en={fLic} volumen={0.3} />
      <Sfx archivo="pagina" en={fPro} volumen={0.45} />
      <Sfx archivo="marca" en={fHis} volumen={0.45} />
      <Sfx archivo="brillo" en={fHis + 2} volumen={0.2} />
    </Escena>
  );
};

// ---------- 14. Libertad religiosa y devolución de iglesias ----------
const Iglesia: React.FC<{ abre: number; tablas: number }> = ({ abre, tablas }) => (
  <g>
    <path d="M 150 1500 L 150 900 L 540 640 L 930 900 L 930 1500 Z" fill="#B8A07E" stroke="#6E5A40" strokeWidth={5} />
    <path d="M 110 920 L 540 610 L 970 920" stroke="#7A4A30" strokeWidth={36} fill="none" strokeLinejoin="round" />
    <circle cx={540} cy={850} r={56} fill="#3A2A1A" stroke="#6E5A40" strokeWidth={5} />
    {Array.from({ length: 4 }, (_, i) => (
      <rect key={i} x={190 + (i % 2) * 600} y={960 + Math.floor(i / 2) * 200} width={90} height={140} rx={45} fill="#3A2A1A" />
    ))}
    <rect x={380} y={1080} width={320} height={420} fill="#FFE2A0" />
    <path d={`M 380 1080 L ${380 + 160 * (1 - abre)} ${1080 + 30 * abre} L ${380 + 160 * (1 - abre)} ${1500 - 30 * abre} L 380 1500 Z`} fill="#5A3A22" stroke="#2E1E12" strokeWidth={4} />
    <path d={`M 700 1080 L ${700 - 160 * (1 - abre)} ${1080 + 30 * abre} L ${700 - 160 * (1 - abre)} ${1500 - 30 * abre} L 700 1500 Z`} fill="#5A3A22" stroke="#2E1E12" strokeWidth={4} />
    {[0, 1].map((i) => (
      <rect key={i} x={360} y={1180 + i * 180 + tablas * (i ? 300 : 340)} width={360} height={34} fill="#7A5A3A" stroke="#3A2A1A" strokeWidth={3} transform={`rotate(${(i ? -12 : 10) + tablas * (i ? -50 : 60)} 540 ${1197 + i * 180})`} opacity={1 - tablas} />
    ))}
  </g>
);

const Libertad: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fLib = useMomento("libertad", 0.1);
  const fDev = useMomento("devolver", 0.62);
  const tablas = lerp(f, fLib, fLib + 18, 0, 1, Easing.in(Easing.quad));
  const abre = lerp(f, fDev - 2, fDev + 20, 0, 1, Easing.inOut(Easing.cubic));
  const entra = lerp(f, fDev + 6, duracion, 0, 1, Easing.linear);
  const tomas = crecientes([{ f: 0, x: 540, y: 1150, z: 1.0 }, { f: fDev, x: 540, y: 1200, z: 1.12 }, { f: duracion, x: 540, y: 1250, z: 1.3 }]);
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.5}>
        <Capa k={0.2}>
          <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg,#1E2A44 0%,#6A5A6A 40%,#D9A070 62%,#4A3A2A 63%)" }} />
        </Capa>
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={-400} y={1500} width={1900} height={600} fill="#6A5A44" />
          <Iglesia abre={abre} tablas={tablas} />
          {Array.from({ length: 6 }, (_, i) => {
            const t = cl(entra * 1.5 - i * 0.12);
            const x = (i % 2 ? 300 : 780) + (540 - (i % 2 ? 300 : 780)) * t;
            const y = 1720 - t * 200;
            const e = 1 - t * 0.5;
            return t > 0 && t < 1 ? (
              <g key={i} transform={`translate(${x} ${y}) scale(${e})`} opacity={1 - Math.max(0, t - 0.8) * 5}>
                <path d="M -40 0 Q -46 -120 -24 -170 L 24 -170 Q 46 -120 40 0 Z" fill="#2A2028" />
                <circle cx={0} cy={-196} r={28} fill="#2A2028" />
              </g>
            ) : null;
          })}
        </svg>
        {abre > 0 ? <Rayos x={540} y={1300} n={9} apertura={70} largo={900} angulo={90} fuerza={abre * 2} color="#FFE2A0" /> : null}
      </Camara>
      <Placa texto="LIBERTAD RELIGIOSA" aparece={fLib} y={320} />
      <Etiqueta texto="Devolución de iglesias y bienes" x={540} y={420} aparece={fDev} tam={32} color={HIS.oro} />
      <Acabado />
      <Sfx archivo="madera" en={fLib + 8} volumen={0.4} />
      <Sfx archivo="puerta" en={fDev - 6} volumen={0.35} />
      <Sfx archivo="coro" en={fDev + 4} volumen={0.2} />
    </Escena>
  );
};

// ---------- 15. No fue religión oficial: Teodosio, 380 ----------
const Teodosio: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const fDes = useMomento("despenalizó", 0.08);
  const fNo = useMomento("declaró", 0.35);
  const fTeo = useMomento("Teodosio", 0.7);
  const p = lerp(f, fDes, fDes + 20, 0, 0.14) + lerp(f, fTeo - 6, fTeo + 34, 0, 0.86, Easing.inOut(Easing.cubic));
  return (
    <Escena entrada="fundido" fondo={HIS.noche}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, #1C3350 0%, ${HIS.noche} 70%)` }} />
      <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(232,220,196,0.03) 0 2px, transparent 2px 60px)" }} />
      <LineaDeTiempo
        x={150}
        y={1000}
        ancho={780}
        desde={305}
        hasta={390}
        progreso={p}
        marcas={[310, 320, 330, 340, 350, 360, 370, 380]}
        hitos={[
          { anio: 313, texto: "Constantino:\nlibertad de culto", aparece: fDes, arriba: true },
          { anio: 380, texto: "Teodosio I:\nreligión oficial", aparece: fTeo + 8, color: HIS.oro, arriba: false },
        ]}
      />
      <TituloGrande antes="¿Religión" destacado="oficial?" aparece={fNo - 4} hasta={fTeo - 4} y={300} tam={84} />
      <Etiqueta texto="Todavía no" x={540} y={520} aparece={fNo + 8} hasta={fTeo - 4} tam={44} color={HIS.carmesiClaro} />
      <TituloGrande destacado="Teodosio I" aparece={fTeo} y={300} tam={92} />
      <Placa texto="EDICTO DE TESALÓNICA · 380 D.C." aparece={fTeo + 10} y={460} tam={32} />
      <Particulas tipo="oro" n={18} semilla={31} opacidad={0.6} />
      <Acabado />
      <Sfx archivo="pagina" en={fDes} volumen={0.3} />
      <Sfx archivo="brillo" en={fTeo + 6} volumen={0.25} />
      <Sfx archivo="whoosh" en={fTeo - 4} volumen={0.25} />
    </Escena>
  );
};

// ---------- 16. Único emperador (324) ----------
const Licinio: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fDer = useMomento("derrotar", 0.12);
  const fUni = useMomento("único", 0.6);
  const gana = lerp(f, fDer + 20, fUni, 0, 1);
  const tomas = crecientes([tomaEn(0, 26, 41.5, 0.75), tomaEn(fDer + 10, 28.0, 41.3, 0.9), tomaEn(fUni, 17.5, 41.5, 0.44), tomaEn(duracion, 17.5, 41.5, 0.46)]);
  const este = mezclaHex(HIS.carmesi, "#C9A23A", gana);
  const oro = "#C9A23A";
  return (
    <Escena entrada="fundido">
      <MapaRomano
        tomas={tomas}
        zonas={[1, 1, 1, 1]}
        coloresZonas={[oro, oro, oro, este]}
        imperio={lerp(f, fUni, fUni + 16, 0, 1)}
        colorImperio={HIS.oro}
        encima={(P) => {
          const pts = [LUGAR.adrianopolis, LUGAR.crisopolis].map(([a, b]) => P(a, b));
          return (
            <>
              <Lienzo>
                <HiloDorado d={caminoSuave([P(22, 43), pts[0], pts[1]])} progreso={lerp(f, fDer - 6, fDer + 24, 0, 1)} grosor={6} />
                {pts.map(([x, y], i) => {
                  const k = (((f - fDer - i * 10) % 24) + 24) % 24 / 24;
                  return f > fDer + i * 10 && f < fUni ? <circle key={i} cx={x} cy={y} r={14 + k * 50} fill="none" stroke="#FF9A6A" strokeWidth={4} opacity={1 - k} /> : null;
                })}
              </Lienzo>
              <PuntoCiudad P={P} lon={LUGAR.adrianopolis[0]} lat={LUGAR.adrianopolis[1]} nombre="ADRIANÓPOLIS" aparece={fDer} hasta={fUni} lado="arriba" tam={28} color={HIS.carmesiClaro} />
              <PuntoCiudad P={P} lon={LUGAR.crisopolis[0]} lat={LUGAR.crisopolis[1]} nombre="CRISÓPOLIS" aparece={fDer + 10} hasta={fUni} lado="abajo" tam={28} color={HIS.carmesiClaro} />
            </>
          );
        }}
      />
      <Placa texto="DERROTA DE LICINIO · 324 D.C." aparece={fDer} hasta={fUni - 2} y={320} tam={34} />
      <TituloGrande antes="Único" destacado="emperador" aparece={fUni} y={200} tam={92} />
      <Acabado />
      <Sfx archivo="choque" en={fDer + 2} volumen={0.35} />
      <Sfx archivo="trompeta" en={fUni} volumen={0.3} />
      <Sfx archivo="brillo" en={fUni + 4} volumen={0.25} />
    </Escena>
  );
};

// ---------- sala del concilio (fondo común de Nicea y el Credo) ----------
const Obispos: React.FC<{ fila: number; n: number; y: number; e: number; radio: number; semilla: number; gesto?: number }> = ({ n, y, e, radio, semilla, gesto = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const t = n === 1 ? 0.5 : i / (n - 1);
        const a = Math.PI * (0.08 + 0.84 * t);
        const x = 540 - Math.cos(a) * radio;
        const yy = y - Math.sin(a) * radio * 0.28;
        const tono = ["#E9E1CF", "#D9CBAE", "#C9B48E", "#B8A07E"][Math.floor(azar(i + semilla) * 4)];
        const manto = ["#8A6B47", "#4A3A5A", "#2F4A72", "#6E3A2A"][Math.floor(azar(i * 3 + semilla) * 4)];
        const mov = gesto ? Math.sin(f / 6 + i) * 6 * gesto : 0;
        return (
          <g key={i} transform={`translate(${x} ${yy}) scale(${e})`}>
            <path d="M -42 0 Q -48 -110 -30 -150 L 30 -150 Q 48 -110 42 0 Z" fill={tono} />
            <path d="M -42 0 Q -46 -80 -30 -150 L -6 -150 L -14 0 Z" fill={manto} />
            <circle cx={0} cy={-176} r={27} fill="#B98260" />
            <path d="M -24 -166 Q 0 -120 24 -166 L 22 -150 Q 0 -128 -22 -150 Z" fill={azar(i * 7 + semilla) > 0.5 ? "#D8D2C6" : "#4A3A2E"} />
            <path d={`M 30 -120 L ${54 + mov} ${-150 - mov}`} stroke={tono} strokeWidth={14} strokeLinecap="round" opacity={gesto} />
          </g>
        );
      })}
    </g>
  );
};

const SalaNicea: React.FC<{ luzTrono?: number; discusion?: number }> = ({ luzTrono = 0, discusion = 0 }) => (
  <>
    <Capa k={0.25}>
      <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg,#1A1410 0%,#3A2A1E 40%,#5A4632 70%,#2A1E16 100%)" }} />
      <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M -300 1100 L -300 520 Q 540 120 1380 520 L 1380 1100 Z" fill="#2A2018" />
        <path d="M 240 1080 L 240 640 A 300 300 0 0 1 840 640 L 840 1080 Z" fill="#B8902C" opacity={0.35} />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={-260 + i * 200} y={560} width={56} height={540} fill="#6A5A44" opacity={0.7} />
        ))}
      </svg>
    </Capa>
    <Rayos x={540} y={300} n={8} apertura={34} largo={1500} fuerza={0.8 + luzTrono} />
    <Capa k={0.5}>
      <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <Obispos fila={0} n={24} y={1080} e={0.42} radio={520} semilla={1} gesto={discusion} />
        <Obispos fila={1} n={20} y={1180} e={0.55} radio={560} semilla={2} gesto={discusion} />
      </svg>
    </Capa>
    <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={430} y={980} width={220} height={40} fill="#C9A24A" />
      <path d="M 450 980 L 450 760 Q 540 700 630 760 L 630 980 Z" fill={HIS.purpura} stroke="#C9A24A" strokeWidth={6} />
      <circle cx={540} cy={860} r={160} fill={HIS.oro} opacity={0.12 * (0.5 + luzTrono)} />
    </svg>
    <Fig quien="constantino3" x={540} suelo={1010} ancho={200} sentado brazoIzq={{ hombro: 10, codo: -60 }} brazoDer={{ hombro: 24 + luzTrono * 30, codo: -30, mano: "abierta" }} semilla={7} />
    <Capa k={0.85}>
      <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <Obispos fila={2} n={14} y={1420} e={0.85} radio={640} semilla={3} gesto={discusion} />
      </svg>
    </Capa>
    <Capa k={1.35}>
      <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "blur(7px)" }}>
        <Obispos fila={3} n={7} y={1950} e={1.5} radio={760} semilla={4} />
      </svg>
      <Columna x={-60} y={2100} alto={2400} ancho={200} desenfoque={10} luz="#D9B880" />
      <Columna x={1140} y={2100} alto={2400} ancho={200} desenfoque={10} luz="#D9B880" />
    </Capa>
  </>
);

// ---------- 17. El Concilio de Nicea (325) ----------
const Nicea: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fDiv = useMomento("dividida", 0.15);
  const fArr = useMomento("arrianismo", 0.35);
  const fCon = useMomento("convocó", 0.62);
  const fPri = useMomento("primer", 0.85);
  const sala = lerp(f, fCon - 6, fCon + 10, 0, 1);
  const grieta = lerp(f, fDiv - 4, fDiv + 20, 0, 1);
  const gesto = lerp(f, fDiv, fDiv + 10, 0, 1);
  const tomas = crecientes([
    { f: 0, x: 540, y: 1250, z: 1.25 },
    { f: fCon, x: 540, y: 1200, z: 1.2 },
    { f: fCon + 30, x: 540, y: 1060, z: 1.0 },
    { f: duracion, x: 540, y: 1000, z: 1.08 },
  ]);
  return (
    <Escena entrada="fundido">
      {sala < 1 ? (
        <AbsoluteFill style={{ opacity: 1 - sala }}>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #3A2A1E 0%, #0E0A08 100%)" }} />
          <Lienzo>
            <g transform={`translate(${-grieta * 60} 0)`}>
              <Obispos fila={0} n={4} y={1500} e={1.2} radio={300} semilla={5} gesto={gesto} />
            </g>
            <g transform={`translate(${780 + grieta * 60} 0) scale(-1 1) translate(-540 0)`}>
              <Obispos fila={0} n={4} y={1500} e={1.2} radio={300} semilla={9} gesto={gesto} />
            </g>
            <HiloDorado d="M 540 700 L 520 900 L 560 1050 L 525 1200 L 545 1500" progreso={grieta} grosor={6} color={HIS.carmesiClaro} nucleo="#FFC0B0" />
          </Lienzo>
          <TituloGrande destacado="Arrianismo" aparece={fArr - 4} y={260} tam={92} color={HIS.carmesiClaro} />
          <Etiqueta texto="¿Es Jesús plenamente divino?" x={540} y={470} aparece={fArr + 10} tam={34} />
          <Placa texto="DISPUTAS TEOLÓGICAS" aparece={fDiv} hasta={fArr - 6} y={300} />
        </AbsoluteFill>
      ) : null}
      {sala > 0 ? (
        <AbsoluteFill style={{ opacity: sala }}>
          <Camara tomas={tomas} vaiven={0.4}>
            <SalaNicea luzTrono={lerp(f, fCon, fCon + 20, 0, 0.6)} />
          </Camara>
          <Placa texto="NICEA · 325 D.C." aparece={fCon} y={320} />
          <TituloGrande antes="Concilio de" destacado="Nicea" aparece={fPri - 6} y={170} tam={84} />
          <Etiqueta texto="Primer concilio ecuménico" x={540} y={440} aparece={fPri + 4} tam={32} color={HIS.oro} />
        </AbsoluteFill>
      ) : null}
      <Particulas tipo="polvo" n={26} semilla={41} />
      <Acabado />
      <Sfx archivo="multitud" en={fDiv} volumen={0.22} />
      <Sfx archivo="tension" en={fArr - 4} volumen={0.22} />
      <Sfx archivo="eco" en={fCon} volumen={0.4} />
      <Sfx archivo="trompeta" en={fCon + 6} volumen={0.22} />
    </Escena>
  );
};

// ---------- 18. Más de 300 obispos y el Credo ----------
const Credo: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fReu = useMomento("Reunió", 0.02);
  const fPre = useMomento("presidió", 0.25);
  const fCre = useMomento("Credo", 0.45);
  const fRez = useMomento("reza", 0.62);
  const fPas = useMomento("Pascua", 0.95);
  const abre = lerp(f, fCre - 4, fCre + 22, 0, 1, Easing.inOut(Easing.cubic));
  const cuenta = Math.round(lerp(f, fReu, fReu + 40, 0, 300, Easing.out(Easing.cubic)));
  const tomas = crecientes([
    { f: 0, x: 540, y: 1020, z: 1.05 },
    { f: fPre, x: 540, y: 980, z: 1.35 },
    { f: fCre, x: 540, y: 1060, z: 1.0 },
    { f: duracion, x: 540, y: 1080, z: 0.98 },
  ]);
  return (
    <Escena entrada="nada">
      <Camara tomas={tomas} vaiven={0.4}>
        <SalaNicea luzTrono={lerp(f, fPre, fPre + 12, 0, 1) * (1 - lerp(f, fCre, fCre + 20, 0, 0.6))} />
      </Camara>
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, textAlign: "center", opacity: lerp(f, fReu, fReu + 8, 0, 1) * (1 - lerp(f, fCre - 6, fCre + 4, 0, 1)) }}>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 120, color: HIS.oro, textShadow: "0 6px 20px rgba(0,0,0,0.8)" }}>+{cuenta}</div>
        <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 44, color: HIS.pergamino, letterSpacing: 6, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>OBISPOS</div>
        <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 34, color: HIS.pergamino, marginTop: 10, textShadow: "0 2px 8px rgba(0,0,0,0.95)" }}>las cifras antiguas van de 250 a 318</div>
      </div>
      <Etiqueta texto="Constantino abre el concilio" x={540} y={1240} aparece={fPre} hasta={fCre - 4} tam={32} color={HIS.oro} />
      <Rollo cx={540} y={380} w={800} h={640} apertura={abre}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 48, color: HIS.tinta, letterSpacing: 3 }}>CREDO DE NICEA</div>
        <div style={{ position: "absolute", left: 40, right: 40, top: 120, textAlign: "center", fontFamily: FUENTE_SERIFA, fontSize: 34, color: "#5A2A1A", lineHeight: 1.35 }}>Πιστεύομεν εἰς ἕνα Θεὸν
          <br />
          Πατέρα παντοκράτορα…</div>
        <Escritura x={80} y={260} ancho={640} n={7} paso={44} progreso={lerp(f, fCre + 12, fPas, 0, 1)} color="#7A5A3A" />
      </Rollo>
      <Lienzo>
        <HiloDorado d="M 80 1060 C 300 1120 780 1120 1000 1060" progreso={lerp(f, fCre, fCre + 24, 0, 1)} desde={lerp(f, fCre + 20, fCre + 40, 0, 1)} grosor={6} />
      </Lienzo>
      <Etiqueta texto="Hoy se reza en su versión ampliada del año 381" x={540} y={1100} aparece={fRez} hasta={fPas - 6} tam={26} />
      <Etiqueta texto="Fecha común de la Pascua" x={540} y={1100} aparece={fPas - 4} tam={34} color={HIS.oro} />
      <Acabado />
      <Sfx archivo="eco" en={0} volumen={0.3} />
      <Sfx archivo="multitud" en={fReu + 4} volumen={0.15} />
      <Sfx archivo="pagina" en={fCre} volumen={0.45} />
      <Sfx archivo="brillo" en={fCre + 8} volumen={0.2} />
      <Sfx archivo="campanilla" en={fPas} volumen={0.12} />
    </Escena>
  );
};

// ---------- 19. El sólido de oro ----------
const Solido19: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fHip = useMomento("hiperinflación", 0.2);
  const fSol = useMomento("Sólido", 0.32);
  const fGra = useMomento("gramos", 0.5);
  const fSet = useMomento("setecientos", 0.75);
  const fDol = useMomento("dólar", 0.92);
  const grafico = lerp(f, 2, 16, 0, 1) * (1 - lerp(f, fSol - 4, fSol + 8, 0, 1));
  const moneda = lerp(f, fSol - 4, fSol + 14, 0, 1, Easing.out(Easing.back(1.4)));
  const giro = lerp(f, fSol - 4, fSol + 40, -1.5, 0, Easing.out(Easing.cubic)) + Math.sin(f / 30) * 0.06;
  const subir = lerp(f, fSet - 10, fSet + 10, 0, 1, Easing.inOut(Easing.cubic));
  const linea = `M 140 ${1200} L 940 ${1200}`;
  const precios: [number, number][] = Array.from({ length: 30 }, (_, i) => [140 + i * 28, 1250 - Math.pow(i / 29, 3) * 650 - azar(i) * 30]);
  return (
    <Escena entrada="zoom" fondo={HIS.noche}>
      <AbsoluteFill style={{ opacity: 0.32 * lerp(f, fSet, fSet + 20, 0.4, 1), filter: "blur(1px)" }}>
        <MapaRomano
          tomas={[tomaEn(0, 22, 38, 0.5), tomaEn(Math.max(1, duracion), 22, 38, 0.55)]}
          imperio={0.4}
          encima={(P) => {
            const puertos = [LUGAR.bizancio, LUGAR.alejandria, LUGAR.cartago, LUGAR.roma, LUGAR.antioquia, LUGAR.atenas];
            return (
              <Lienzo>
                {puertos.slice(1).map(([a, b], i) => (
                  <HiloDorado key={i} d={caminoSuave([P(puertos[0][0], puertos[0][1]), P((a + puertos[0][0]) / 2, (b + puertos[0][1]) / 2 - 2), P(a, b)])} progreso={lerp(f, fSol + i * 6, fSol + 40 + i * 6, 0, 1)} grosor={5} chispa={false} />
                ))}
              </Lienzo>
            );
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, rgba(13,27,42,0.2) 0%, rgba(13,27,42,0.85) 80%)` }} />
      {grafico > 0 ? (
        <AbsoluteFill style={{ opacity: grafico }}>
          <Lienzo>
            <line x1={140} y1={1260} x2={960} y2={1260} stroke={HIS.pergaminoOsc} strokeWidth={3} />
            <line x1={140} y1={1260} x2={140} y2={560} stroke={HIS.pergaminoOsc} strokeWidth={3} />
            <path d={caminoSuave(precios)} pathLength={1} stroke={HIS.carmesiClaro} strokeWidth={10} fill="none" strokeLinecap="round" style={{ strokeDasharray: `${lerp(f, 8, fHip + 26, 0, 1, Easing.in(Easing.quad))} 2` }} />
            {Array.from({ length: 7 }, (_, i) => (
              <g key={i} transform={`translate(${220 + i * 110} ${1360 + (i % 2) * 20}) rotate(${i * 23})`}>
                <circle r={40} fill="#7A6A52" stroke="#4A3E2E" strokeWidth={4} />
                <path d="M -20 -10 L 10 5 L -5 20" stroke="#4A3E2E" strokeWidth={3} fill="none" />
              </g>
            ))}
          </Lienzo>
          <TituloGrande antes="Reforma" destacado="económica" aparece={2} hasta={fHip - 8} y={250} tam={76} />
          <Etiqueta texto="PRECIOS" x={160} y={540} aparece={4} tam={28} ancla="izq" fondo={false} color={HIS.pergaminoOsc} />
          <TituloGrande destacado="Hiperinflación" aparece={fHip - 4} y={250} tam={84} color={HIS.carmesiClaro} />
        </AbsoluteFill>
      ) : null}
      {moneda > 0 ? (
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-90 - subir * 80}px) scale(${0.3 + 0.62 * moneda - subir * 0.17})`, transformOrigin: "540px 900px", opacity: Math.min(1, moneda * 1.5) }}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <circle cx={540} cy={900} r={420} fill={HIS.dorado} opacity={0.12} />
          </svg>
          <Solido cx={540} cy={900} r={300} giro={giro} brillo={0.5 + 0.5 * Math.sin(f / 12)} />
        </div>
      ) : null}
      <Particulas tipo="oro" n={40} semilla={51} opacidad={moneda} />
      <TituloGrande antes="El" destacado="Sólido" aparece={fSol} hasta={fSet - 6} y={200} tam={100} />
      <Placa texto="4,5 GRAMOS DE ORO" aparece={fGra - 2} hasta={fSet - 6} y={1235} tam={40} />
      <Etiqueta texto="1/72 de libra romana" x={540} y={1305} aparece={fGra + 10} hasta={fSet - 6} tam={26} fondo={false} color={HIS.pergaminoOsc} />
      <Lienzo>
        <HiloDorado d={linea} progreso={lerp(f, fSet - 4, fSet + 30, 0, 1)} grosor={8} />
      </Lienzo>
      <Etiqueta texto="SIGLO IV" x={140} y={1260} aparece={fSet - 2} tam={28} ancla="izq" />
      <Etiqueta texto="SIGLO XI" x={940} y={1260} aparece={fSet + 26} tam={28} ancla="der" />
      <Placa texto="MÁS DE 700 AÑOS SIN DEVALUARSE" aparece={fSet + 6} y={1120} tam={34} />
      <TituloGrande antes="El «dólar» de la" destacado="Edad Media" aparece={fDol - 4} y={200} tam={76} />
      <Acabado />
      <Sfx archivo="marca" en={0} volumen={0.3} />
      <Sfx archivo="tension" en={fHip - 6} volumen={0.2} />
      <Sfx archivo="moneda" en={fSol} volumen={0.5} />
      <Sfx archivo="moneda" en={fGra} volumen={0.3} />
      <Sfx archivo="brillo" en={fSet} volumen={0.25} />
    </Escena>
  );
};

export const ESCENAS_CONSTANTINO_3 = {
  "constantino/milan": Milan,
  "constantino/libertad": Libertad,
  "constantino/teodosio": Teodosio,
  "constantino/licinio": Licinio,
  "constantino/nicea": Nicea,
  "constantino/credo": Credo,
  "constantino/solido": Solido19,
};
export { SalaPalacio, mezclaHex };
