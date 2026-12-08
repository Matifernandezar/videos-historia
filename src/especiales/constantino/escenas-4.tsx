// "Constantino I" · capítulo 4: la nueva capital (330), la tragedia familiar (326), el bautismo (337) y el cierre.
// Topografía de Bizancio simplificada (península entre el Cuerno de Oro, el Bósforo y el mar de Mármara).
// Tragedia contada con sobriedad: lugares, objetos, sombras; sin violencia mostrada.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import { FUENTE_SERIFA, FUENTE_TITULO } from "../../marca/fuentes";
import { Sfx, useFinDePalabra, useMomento } from "../comun";
import { Camara, Capa, lerp } from "../jesus-12-30/escenarios";
import { Fig } from "../jesus-12-30/escenas";
import { azar } from "../ambiente";
import { HIS, Acabado, CabezaColosal, CierreMarca, Etiqueta, HiloDorado, Lienzo, Muralla, Particulas, Placa, Rayos, Sello, TituloGrande, cl } from "../historia/piezas";
import { caminoSuave, LUGAR, MapaRomano, PuntoCiudad, RotuloMapa, tomaEn } from "../historia/mapa";
import { crecientes, Escena, Nubes, type PropsEscena } from "./base";
import { ruta, type LL } from "./escenas-1";
import { SalaPalacio } from "./escenas-3";

// ---------- 20. Roma, demasiado lejos ----------
const RomaLejos: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fRom = useMomento("Roma", 0.08);
  const fOri = useMomento("Oriente", 0.5);
  const fDan = useMomento("Danubio", 0.85);
  const fPer = useMomento("Persia", 0.95);
  const tomas = crecientes([tomaEn(0, 13, 42, 0.75), tomaEn(fRom + 10, 13, 42, 0.68), tomaEn(fOri, 24, 40.5, 0.45), tomaEn(duracion, 24, 41, 0.44)]);
  const brilloOri = lerp(f, fOri - 4, fOri + 14, 0, 1);
  const romaGris = lerp(f, fRom + 10, fRom + 40, 0, 1);
  return (
    <Escena entrada="latigo">
      <MapaRomano
        tomas={tomas}
        zonas={[0, 0, 0, brilloOri * (0.7 + 0.3 * Math.sin(f / 8))]}
        coloresZonas={["#000000", "#000000", "#000000", "#C9A23A"]}
        imperio={0.5}
        colorImperio={HIS.pergaminoOsc}
        rios={[{ nombre: "Danubio", o: 0.6 + lerp(f, fDan - 4, fDan + 8, 0, 0.4), color: f > fDan - 4 ? HIS.carmesiClaro : "#5E8CA8" }, { nombre: "Eufrates", o: lerp(f, fPer - 4, fPer + 8, 0.4, 1), color: f > fPer - 4 ? HIS.carmesiClaro : "#5E8CA8" }, { nombre: "Tigris", o: lerp(f, fPer - 4, fPer + 8, 0.4, 1), color: f > fPer - 4 ? HIS.carmesiClaro : "#5E8CA8" }]}
        encima={(P) => {
          const [rx, ry] = P(LUGAR.roma[0], LUGAR.roma[1]);
          const [dx, dy] = P(22.5, 44.3);
          const [px, py] = P(40.5, 36.5);
          const linea = (x2: number, y2: number, desde: number) => (
            <path d={`M ${rx} ${ry} Q ${(rx + x2) / 2} ${Math.min(ry, y2) - 120} ${x2} ${y2}`} stroke={HIS.carmesiClaro} strokeWidth={4} strokeDasharray="14 12" fill="none" pathLength={1} style={{ strokeDasharray: `${lerp(f, desde, desde + 18, 0, 1)} 2` }} opacity={0.9} />
          );
          return (
            <>
              <Lienzo>
                {linea(dx, dy, fDan - 4)}
                {linea(px, py, fPer - 2)}
                {Array.from({ length: 14 }, (_, i) => {
                  const [cx, cy] = P(27 + azar(i) * 13, 31.5 + azar(i * 3) * 8);
                  return <circle key={i} cx={cx} cy={cy} r={9} fill={HIS.oro} stroke="#8A6418" strokeWidth={2} opacity={brilloOri * (0.5 + 0.5 * Math.sin(f / 6 + i))} />;
                })}
              </Lienzo>
              <PuntoCiudad P={P} lon={LUGAR.roma[0]} lat={LUGAR.roma[1]} nombre="ROMA" aparece={fRom - 6} lado="izq" tam={32} color={romaGris > 0.5 ? "#8A847A" : HIS.dorado} latido={romaGris < 0.5} />
              <RotuloMapa P={P} lon={33} lat={37.5} texto="ORIENTE" aparece={fOri} tam={42} />
              <RotuloMapa P={P} lon={24} lat={45.6} texto="DANUBIO" aparece={fDan - 2} tam={32} color={HIS.carmesiClaro} />
              <RotuloMapa P={P} lon={44} lat={34.5} texto="PERSIA" aparece={fPer - 2} tam={38} color={HIS.carmesiClaro} />
            </>
          );
        }}
      />
      <Placa texto="ROMA: LEJOS DE LAS FRONTERAS" aparece={fDan - 6} y={320} tam={34} />
      <Etiqueta texto="Las provincias ricas" x={540} y={330} aparece={fOri} hasta={fDan - 8} tam={34} color={HIS.oro} />
      <Acabado />
      <Sfx archivo="whoosh" en={0} volumen={0.25} />
      <Sfx archivo="brillo" en={fOri} volumen={0.2} />
      <Sfx archivo="tambor" en={fDan} volumen={0.25} />
    </Escena>
  );
};

// ---------- topografía de Bizancio ----------
// Proyección local: lon 28.80..29.20, lat 40.94..41.16 → mundo 1600 × 1300 aprox.
const KX = 1600 / 0.4;
const KY = KX / Math.cos((41 * Math.PI) / 180);
const pb = (lon: number, lat: number): [number, number] => [(lon - 28.8) * KX * 0.755, (41.16 - lat) * KY * 0.755];
const poly = (pts: [number, number][]) => "M " + pts.map(([a, b]) => pb(a, b).map((v) => v.toFixed(0)).join(" ")).join(" L ") + " Z";
const COSTA_MARMARA: [number, number][] = [[28.8, 40.983], [28.86, 40.985], [28.922, 40.993], [28.95, 41.0], [28.965, 41.004], [28.977, 41.007], [28.985, 41.0135]];
const CUERNO_SUR: [number, number][] = [[28.985, 41.0135], [28.981, 41.018], [28.972, 41.0185], [28.96, 41.0235], [28.948, 41.032], [28.94, 41.04], [28.934, 41.048], [28.93, 41.058]];
const CUERNO_NORTE: [number, number][] = [[28.938, 41.062], [28.946, 41.052], [28.955, 41.042], [28.966, 41.032], [28.975, 41.0245], [28.983, 41.0255]];
const BOSFORO_EUROPA: [number, number][] = [[28.983, 41.0255], [28.995, 41.032], [29.007, 41.042], [29.025, 41.058], [29.038, 41.075], [29.05, 41.095], [29.058, 41.12], [29.06, 41.16]];
const ASIA: [number, number][] = [[29.075, 41.16], [29.07, 41.12], [29.06, 41.095], [29.045, 41.07], [29.025, 41.045], [29.014, 41.028], [29.008, 41.013], [29.018, 40.995], [29.026, 40.982], [29.05, 40.966], [29.2, 40.96], [29.2, 41.16]];
const EUROPA: [number, number][] = [...COSTA_MARMARA, ...CUERNO_SUR, ...CUERNO_NORTE, ...BOSFORO_EUROPA, [28.8, 41.16]];
const MURO_CONSTANTINO: [number, number][] = [[28.952, 41.03], [28.947, 41.02], [28.942, 41.01], [28.94, 40.999]];

const Bosforo: React.FC<{ tres: number; muro: number; nombres: number; ciudad: number; hilo?: number }> = ({ tres, muro, nombres, ciudad, hilo = 0 }) => {
  const f = useCurrentFrame();
  const lado = (pts: [number, number][]) => caminoSuave(pts.map(([a, b]) => pb(a, b)));
  const [bx, by] = pb(28.975, 41.012);
  return (
    <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id="bosforo-desvanece" cx="0.46" cy="0.62" r="0.5">
          <stop offset="0.4" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="bosforo-mascara" maskContentUnits="objectBoundingBox">
          <rect x={0} y={0} width={1} height={1} fill="url(#bosforo-desvanece)" />
        </mask>
        <pattern id="bosforo-olas" width="50" height="28" patternUnits="userSpaceOnUse">
          <path d="M 0 16 Q 12 8 25 16 T 50 16" stroke="#E8DCC4" strokeWidth={1.4} fill="none" opacity={0.14} />
        </pattern>
      </defs>
      <rect x={-6000} y={-6000} width={14000} height={14000} fill="#36586A" />
      <rect x={-6000} y={-6000} width={14000} height={14000} fill="url(#bosforo-olas)" transform={`translate(${(f * 0.6) % 50} 0)`} />
      {/* La tierra se desvanece en los bordes del recorte (sin cortes rectos al alejarse) */}
      <g mask="url(#bosforo-mascara)">
        <path d={poly(EUROPA)} fill="#E3D3B0" stroke={HIS.sepia} strokeWidth={4} strokeLinejoin="round" />
        <path d={poly(ASIA)} fill="#D9C8A2" stroke={HIS.sepia} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {Array.from({ length: 40 }, (_, i) => {
        const [x, y] = pb(28.82 + azar(i) * 0.12, 41.03 + azar(i * 3) * 0.12);
        return <path key={i} d={`M ${x - 14} ${y + 8} L ${x} ${y - 10} L ${x + 14} ${y + 8}`} stroke="#A8946E" strokeWidth={3} fill="none" opacity={0.6} />;
      })}
      {ciudad > 0 ? (
        <g opacity={ciudad}>
          <path d={poly([[28.94, 40.999], [28.952, 41.03], [28.96, 41.0235], [28.972, 41.0185], [28.985, 41.0135], [28.977, 41.007], [28.965, 41.004], [28.95, 41.0]])} fill={HIS.dorado} opacity={0.3} />
          {Array.from({ length: 60 }, (_, i) => {
            const [x, y] = pb(28.945 + azar(i * 5) * 0.035, 41.003 + azar(i * 7) * 0.022);
            return <rect key={i} x={x - 6} y={y - 6} width={12} height={12} fill="#B8A07E" stroke="#6E5A40" strokeWidth={1.5} opacity={cl(ciudad * 3 - azar(i) * 2)} />;
          })}
        </g>
      ) : null}
      <circle cx={bx} cy={by} r={36} fill={HIS.dorado} opacity={0.35} />
      <circle cx={bx} cy={by} r={16} fill={HIS.dorado} stroke={HIS.oroClaro} strokeWidth={4} />
      <HiloDorado d={lado(COSTA_MARMARA.slice(2))} progreso={tres * 3} grosor={9} />
      <HiloDorado d={lado([[28.985, 41.0135], [28.99, 41.02], [28.995, 41.03]])} progreso={tres * 3 - 1} grosor={9} />
      <HiloDorado d={lado(CUERNO_SUR)} progreso={tres * 3 - 2} grosor={9} />
      <HiloDorado d={lado(MURO_CONSTANTINO)} progreso={muro} grosor={9} color={HIS.oro} />
      <HiloDorado d={`M -300 ${by} C 200 ${by - 200} 400 ${by - 60} ${bx} ${by}`} progreso={hilo} grosor={7} />
      <g opacity={nombres} fontFamily={FUENTE_SERIFA} fontWeight={700} textAnchor="middle">
        <text x={pb(28.86, 41.08)[0]} y={pb(28.86, 41.08)[1]} fontSize={64} fill={HIS.tinta} letterSpacing={14}>EUROPA</text>
        <text x={pb(29.13, 41.04)[0]} y={pb(29.13, 41.04)[1]} fontSize={64} fill={HIS.tinta} letterSpacing={14}>ASIA</text>
        <text x={pb(28.9, 40.965)[0]} y={pb(28.9, 40.965)[1]} fontSize={44} fill={HIS.pergamino} fontStyle="italic" letterSpacing={8}>MAR DE MÁRMARA</text>
      </g>
    </svg>
  );
};

// ---------- 21. Bizancio ----------
const Bizancio: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fBiz = useMomento("Bizancio", 0.12);
  const fEur = useMomento("Europa", 0.45);
  const fTre = useMomento("tres", 0.65);
  const fBos = useMomento("Bósforo", 0.82);
  const fCue = useMomento("Cuerno", 0.92);
  const mapa = lerp(f, 0, fBiz - 4, 0, 1);
  const [bx, by] = pb(28.975, 41.012);
  const tomas = crecientes([
    { f: 0, x: bx, y: by, z: 0.3 },
    { f: fBiz, x: bx, y: by, z: 0.55 },
    { f: fEur, x: bx + 60, y: by - 120, z: 0.42 },
    { f: fTre, x: bx - 40, y: by - 40, z: 0.85 },
    { f: duracion, x: bx, y: by - 60, z: 0.95 },
  ]);
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.5}>
        <Bosforo tres={lerp(f, fTre, fCue + 10, 0, 1)} muro={0} nombres={lerp(f, fEur - 4, fEur + 10, 0, 1)} ciudad={0} hilo={lerp(f, 0, fBiz + 6, 0, 1)} />
      </Camara>
      <AbsoluteFill style={{ opacity: 1 - mapa, background: HIS.noche }} />
      <Placa texto="BIZANCIO · COLONIA GRIEGA" aparece={fBiz} hasta={fTre - 4} y={320} tam={34} />
      <Placa texto="AGUA POR TRES LADOS" aparece={fTre} y={320} tam={34} />
      <Etiqueta texto="BÓSFORO" x={760} y={760} aparece={fBos - 2} tam={36} color={HIS.oro} />
      <Etiqueta texto="CUERNO DE ORO" x={330} y={640} aparece={fCue - 2} tam={34} color={HIS.oro} />
      <Etiqueta texto="BIZANCIO" x={540} y={1060} aparece={fBiz + 6} tam={34} />
      <Acabado />
      <Sfx archivo="mar" en={0} volumen={0.3} />
      <Sfx archivo="viento" en={fEur} volumen={0.2} />
      <Sfx archivo="brillo" en={fTre} volumen={0.25} />
    </Escena>
  );
};

// ---------- 22. Constantinopla (330) ----------
const Barco: React.FC<{ x: number; y: number; e?: number; vela?: string }> = ({ x, y, e = 1, vela = "#E8DCC4" }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <path d="M -90 0 L 90 0 L 70 34 L -70 34 Z" fill="#5A3E26" stroke="#2E1E12" strokeWidth={3} />
    <line x1={0} y1={0} x2={0} y2={-150} stroke="#3A2A1A" strokeWidth={6} />
    <path d="M -60 -140 L 60 -140 Q 70 -80 60 -24 L -60 -24 Q -50 -80 -60 -140 Z" fill={vela} stroke="#8A7A58" strokeWidth={3} />
  </g>
);

const Fundacion: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fObr = useMomento("obras", 0.06);
  const fSaq = useMomento("saqueando", 0.18);
  const fMay = useMomento("mayo", 0.38);
  const fCon = useMomento("Constantinopla", 0.5);
  const fRes = useMomento("resistiría", 0.62);
  const fCai = useMomento("caída", 0.9);
  const sube = lerp(f, fObr - 4, fMay, 0, 1, Easing.out(Easing.cubic));
  const columna = lerp(f, fSaq + 10, fMay + 6, 0, 1, Easing.out(Easing.cubic));
  const anio = Math.round(lerp(f, fRes, fCai + 4, 330, 1453, Easing.inOut(Easing.quad)));
  const oCont = lerp(f, fRes - 2, fRes + 8, 0, 1);
  const tomas = crecientes([
    { f: 0, x: 540, y: 1150, z: 1.15 },
    { f: fMay, x: 540, y: 1080, z: 1.0 },
    { f: fCon + 20, x: 540, y: 1100, z: 1.08 },
    { f: duracion, x: 540, y: 1120, z: 1.0 },
  ]);
  const oleadas = [[-200, 300], [1280, 380], [-200, 760], [1280, 820]];
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.6}>
        <Capa k={0.15}>
          <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg,#2A2A50 0%,#8A5A6A 30%,#F0A868 50%,#F7D08A 56%,#6A7A80 57%)" }} />
          <Nubes y={520} color="#7A4A5A" op={0.6} semilla={8} vel={0.2} />
        </Capa>
        <Capa k={0.4}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d="M -400 1060 Q 200 1020 700 1050 L 1500 1040 L 1500 1120 L -400 1120 Z" fill="#6A6A70" opacity={0.7} />
          </svg>
        </Capa>
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d="M -400 1200 Q 300 1120 900 1150 L 1500 1170 L 1500 1300 L -400 1300 Z" fill="#B8A07E" />
          <g transform={`translate(0 ${(1 - sube) * 260})`}>
            <Muralla x={-200} y={1260} w={1480} h={140} torres={8} sube={sube} color="#C9B48E" sombra="#7E6A4A" />
          </g>
          {/* hipódromo */}
          <g opacity={sube}>
            <path d="M 120 1130 L 620 1130 Q 690 1130 690 1090 Q 690 1050 620 1050 L 120 1050 Z" fill="#B8A07E" stroke="#6E5A40" strokeWidth={4} transform={`translate(0 ${(1 - sube) * 120})`} />
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x={130 + i * 40} y={1056 + (1 - sube) * 120} width={18} height={22} rx={8} fill="#6E5A40" />
            ))}
          </g>
          {/* columna de Constantino (pórfido) */}
          <g transform={`translate(0 ${(1 - columna) * 500})`} opacity={columna}>
            <rect x={790} y={700} width={64} height={420} fill="#7A3A4A" stroke="#4A1A2A" strokeWidth={4} />
            {Array.from({ length: 7 }, (_, i) => (
              <rect key={i} x={784} y={720 + i * 58} width={76} height={10} fill="#C9A24A" />
            ))}
            <rect x={772} y={1110} width={100} height={40} fill="#B8A07E" />
            <circle cx={822} cy={660} r={22} fill="#C9A24A" />
            <path d="M 806 684 L 838 684 L 832 700 L 812 700 Z" fill="#C9A24A" />
          </g>
          {/* palacio y edificios */}
          {Array.from({ length: 9 }, (_, i) => {
            const k = cl(sube * 1.6 - i * 0.08);
            const x = 60 + i * 110;
            const h = 70 + azar(i * 4) * 120;
            return <rect key={i} x={x} y={1200 - h * k} width={90} height={h * k} fill={i % 2 ? "#D9C8A2" : "#C9B48E"} stroke="#7E6A4A" strokeWidth={2} />;
          })}
          <path d="M -400 1300 L 1500 1300 L 1500 2200 L -400 2200 Z" fill="#3E6276" />
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M ${((azar(i) * 1700 + f * 0.8) % 1700) - 300} ${1350 + (i % 8) * 60} q 30 -6 60 0`} stroke="#E8DCC4" strokeWidth={3} fill="none" opacity={0.3} />
          ))}
          <Barco x={-200 + ((f * 1.2) % 1600)} y={1420} e={0.6} />
          <Barco x={1300 - ((f * 0.9) % 1700)} y={1560} e={0.8} vela="#D9B880" />
        </svg>
        <Etiqueta texto="Columna de Constantino" x={822} y={620} aparece={fMay - 4} hasta={fCon + 20} tam={24} />
        <Etiqueta texto="Hipódromo" x={400} y={1010} aparece={fObr + 20} hasta={fCon} tam={24} />
      </Camara>
      <Lienzo>
        {oleadas.map(([x, y], i) => (
          <HiloDorado key={i} d={`M ${x} ${y} Q 540 ${(y + 900) / 2 - 200} 560 ${1000 + i * 20}`} progreso={lerp(f, fSaq + i * 5, fSaq + 30 + i * 5, 0, 1)} desde={lerp(f, fSaq + 24 + i * 5, fSaq + 44 + i * 5, 0, 1)} grosor={5} />
        ))}
      </Lienzo>
      <Etiqueta texto="Obras de arte traídas de todo el imperio" x={540} y={430} aparece={fSaq} hasta={fMay - 6} tam={30} />
      <Placa texto="MAYO · 330 D.C." aparece={fMay - 2} hasta={fCon - 2} y={320} />
      <Placa texto="CONSTANTINOPLA · 330 D.C." aparece={fCon} hasta={fRes - 2} y={320} />
      <TituloGrande destacado="Constantinopla" aparece={fCon} hasta={fRes - 4} y={170} tam={92} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", opacity: oCont }}>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 140, color: anio >= 1453 ? HIS.carmesiClaro : HIS.oro, textShadow: "0 6px 20px rgba(0,0,0,0.8)", letterSpacing: 4 }}>{anio}</div>
      </div>
      <Placa texto="CAE ANTE LOS OTOMANOS · 1453" aparece={fCai + 4} y={360} tam={32} color={HIS.carmesiClaro} />
      <Etiqueta texto="(en 1204 la saquearon los cruzados)" x={540} y={440} aparece={fCai + 14} tam={26} fondo={false} color={HIS.pergaminoOsc} />
      <Acabado />
      <Sfx archivo="piedra" en={fObr} volumen={0.35} />
      <Sfx archivo="cincel" en={fObr + 12} volumen={0.25} />
      <Sfx archivo="mar" en={0} volumen={0.2} />
      <Sfx archivo="trompeta" en={fCon - 2} volumen={0.3} />
      <Sfx archivo="tambor" en={fRes} volumen={0.22} />
      <Sfx archivo="tension" en={fCai - 8} volumen={0.22} />
    </Escena>
  );
};

// ---------- 23. La otra cara ----------
const Crueldad: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fCru = useMomento("crueldad", 0.7);
  const rojo = lerp(f, 0, fCru + 6, 0.2, 1);
  const tomas = crecientes([{ f: 0, x: 540, y: 980, z: 1.0 }, { f: duracion, x: 620, y: 900, z: 1.25 }]);
  return (
    <Escena entrada="fundido" fondo="#05070C">
      <Camara tomas={tomas} vaiven={0.4}>
        <AbsoluteFill style={{ width: 1080, height: 1920, background: "radial-gradient(ellipse at 70% 50%, #3A0E14 0%, #0A0610 60%, #05070C 100%)" }} />
        <CabezaColosal x={540} y={1060} e={0.95} luz={0.85} sombra={0.85} rojo={rojo} />
      </Camara>
      <Lienzo>
        <HiloDorado d="M -40 1500 C 300 1300 700 1500 1120 1200" progreso={lerp(f, 0, duracion, 0, 1)} grosor={6} color={HIS.carmesiClaro} nucleo="#FFC0B0" />
      </Lienzo>
      <TituloGrande antes="La otra" destacado="cara" aparece={fCru - 6} y={190} tam={96} color={HIS.carmesiClaro} />
      <Particulas tipo="ceniza" n={30} semilla={61} opacidad={0.7} />
      <Acabado tinte="rgba(40,6,10,0.75)" />
      <Sfx archivo="tension" en={0} volumen={0.3} />
    </Escena>
  );
};

// ---------- 24. Crispo (326) ----------
const Crispo: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fTra = useMomento("trama", 0.25);
  const fTrai = useMomento("traición", 0.45);
  const fRom = useMomento("romance", 0.55);
  const fEje = useMomento("ejecutar", 0.72);
  const fCri = useMomento("Crispo", 0.95);
  const apaga = lerp(f, fEje + 6, fEje + 30, 0, 1);
  const susurro = lerp(f, fTra - 4, fTra + 12, 0, 1);
  const tomas = crecientes([
    { f: 0, x: 540, y: 1100, z: 1.0 },
    { f: fTra, x: 560, y: 1080, z: 1.08 },
    { f: fEje, x: 540, y: 1150, z: 1.25 },
    { f: duracion, x: 540, y: 1150, z: 1.32 },
  ]);
  return (
    <Escena entrada="fundido" fondo="#05070C">
      <Camara tomas={tomas} vaiven={0.4}>
        <SalaPalacio tono="noche" luz={1 - apaga} />
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {Array.from({ length: 5 }, (_, i) => {
            const s = Math.pow(0.72, i);
            return <path key={i} d={`M ${540 - 380 * s} ${1560} L ${540 - 380 * s} ${1560 - 1000 * s} A ${380 * s} ${380 * s} 0 0 1 ${540 + 380 * s} ${1560 - 1000 * s} L ${540 + 380 * s} 1560`} fill="none" stroke="#2A1420" strokeWidth={40 * s} opacity={0.9} />;
          })}
          <rect x={400} y={1440} width={280} height={24} fill="#3A2A1E" />
          <rect x={420} y={1464} width={18} height={100} fill="#2A1E14" />
          <rect x={642} y={1464} width={18} height={100} fill="#2A1E14" />
          <rect x={460} y={1404} width={160} height={40} rx={8} fill="#D9C8A2" />
        </svg>
        {f >= fEje - 10 ? <div style={{ position: "absolute", left: 0, top: 0 }}><Sello x={540} y={1420} r={36} golpe={fEje} color={HIS.carmesi} /></div> : null}
        <div style={{ position: "absolute", left: 0, top: 0, filter: `brightness(${0.32 - apaga * 0.18}) saturate(0.6)` }}>
          <Fig quien="crispo" x={300} suelo={1580} ancho={300} giro={0.6} mirada={[5, 1]} brazoIzq={{ hombro: 6, codo: -10 }} brazoDer={{ hombro: 6, codo: -10 }} semilla={3} />
        </div>
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: susurro * (1 - apaga * 0.6) }}>
          {[[820, 1520], [930, 1540]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.9 - i * 0.1})`}>
              <path d="M -60 0 Q -66 -200 -40 -280 L 40 -280 Q 66 -200 60 0 Z" fill="#0A0610" />
              <circle cx={0} cy={-316} r={40} fill="#0A0610" />
            </g>
          ))}
        </svg>
        <Etiqueta texto="CRISPO" x={300} y={980} aparece={8} tam={30} color={HIS.carmesiClaro} />
      </Camara>
      <AbsoluteFill style={{ background: "#000", opacity: apaga * 0.55 }} />
      <Placa texto="326 D.C." aparece={2} y={320} color={HIS.carmesiClaro} />
      <Etiqueta texto="Causa nunca aclarada" x={540} y={430} aparece={fTra + 6} hasta={fTrai - 4} tam={32} />
      <Etiqueta texto="¿Traición?" x={340} y={470} aparece={fTrai - 2} hasta={fEje} tam={38} color={HIS.pergamino} />
      <Etiqueta texto="¿Romance prohibido?" x={700} y={560} aparece={fRom - 2} hasta={fEje} tam={38} color={HIS.pergamino} />
      <Etiqueta texto="Hijo mayor y heredero militar" x={540} y={470} aparece={fCri - 10} tam={30} color={HIS.carmesiClaro} />
      <Acabado tinte="rgba(20,4,8,0.8)" />
      <Sfx archivo="tension" en={0} volumen={0.25} />
      <Sfx archivo="tela" en={fTra} volumen={0.2} />
      <Sfx archivo="marca" en={fEje} volumen={0.4} />
      <Sfx archivo="puerta" en={fEje + 6} volumen={0.4} />
    </Escena>
  );
};

// ---------- 25. Fausta ----------
const Fausta: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fVap = useMomento("vapor", 0.35);
  const fFau = useMomento("Fausta", 0.9);
  const vapor = lerp(f, 0, fVap + 20, 0.3, 1);
  const corona = 1 - lerp(f, fFau - 4, duracion, 0, 1);
  const tomas = crecientes([{ f: 0, x: 540, y: 1100, z: 1.0 }, { f: duracion, x: 540, y: 1180, z: 1.25 }]);
  return (
    <Escena entrada="fundido" fondo="#05070C">
      <Camara tomas={tomas} vaiven={0.3}>
        <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg,#0E1422 0%,#1E2434 50%,#14101A 100%)" }} />
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${-20 + i * 380} 1400 L ${-20 + i * 380} 800 A 170 170 0 0 1 ${320 + i * 380} 800 L ${320 + i * 380} 1400`} fill="#0A0A12" stroke="#3A3A4A" strokeWidth={22} />
          ))}
          <rect x={-200} y={1400} width={1480} height={600} fill="#2A2A36" />
          <path d="M 100 1480 L 980 1480 L 1040 1640 L 40 1640 Z" fill="#2E4A5A" />
          <rect x={360} y={1430} width={360} height={30} fill="#B8B0A2" />
          <g opacity={corona} transform={`translate(540 1404)`}>
            <path d="M -70 0 L -70 -40 L -40 -18 L 0 -56 L 40 -18 L 70 -40 L 70 0 Z" fill={HIS.dorado} stroke="#8A6418" strokeWidth={3} />
            {[-46, 0, 46].map((x) => (
              <circle key={x} cx={x} cy={-8} r={7} fill="#FBF6EA" />
            ))}
          </g>
        </svg>
        <Etiqueta texto="FAUSTA" x={540} y={1300} aparece={fFau - 4} tam={30} color={HIS.carmesiClaro} />
      </Camara>
      <AbsoluteFill style={{ opacity: vapor }}>
        <Particulas tipo="vapor" n={26} semilla={71} y={400} alto={1500} />
        <Particulas tipo="vapor" n={18} semilla={72} y={600} alto={1300} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 70%, rgba(220,220,230,0.25) 0%, rgba(220,220,230,0) 60%)", opacity: vapor }} />
      <Placa texto="LA EMPERATRIZ FAUSTA · 326 D.C." aparece={fFau - 6} y={320} tam={34} color={HIS.carmesiClaro} />
      <Etiqueta texto="Según autores antiguos; hay historiadores que lo discuten" x={540} y={420} aparece={fFau + 4} tam={24} fondo={false} color={HIS.pergaminoOsc} />
      <Acabado tinte="rgba(10,10,20,0.8)" />
      <Sfx archivo="vapor" en={0} volumen={0.4} />
      <Sfx archivo="puerta" en={fVap - 10} volumen={0.3} />
    </Escena>
  );
};

// ---------- 26. El bautismo (337) ----------
const Bautismo: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fBau = useMomento("bautizó", 0.45);
  const fMor = useMomento("morir", 0.92);
  const vierte = lerp(f, fBau - 10, fBau + 10, 0, 1, Easing.inOut(Easing.cubic));
  const tomas = crecientes([{ f: 0, x: 540, y: 1150, z: 1.0 }, { f: fBau, x: 560, y: 1100, z: 1.18 }, { f: duracion, x: 560, y: 1100, z: 1.24 }]);
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.3}>
        <Capa k={0.3}>
          <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg,#2A2A36 0%,#6A6460 50%,#4A4038 100%)" }} />
        </Capa>
        <Rayos x={600} y={-200} n={7} apertura={22} largo={2000} fuerza={2.2} color="#FFF4D8" />
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={-300} y={1500} width={1700} height={600} fill="#5A5048" />
          <rect x={120} y={1300} width={140} height={260} fill="#4A3A2A" />
          <path d="M 110 1300 Q 190 1200 270 1300 L 260 1560 L 120 1560 Z" fill={HIS.purpura} opacity={0.95} />
          <path d="M 150 1310 Q 190 1260 230 1310" stroke="#C9A24A" strokeWidth={6} fill="none" />
        </svg>
        <Fig quien="constantino2" x={520} suelo={1560} ancho={300} sentado cabeza={8} ojos={0.4} brazoIzq={{ hombro: 6, codo: -70 }} brazoDer={{ hombro: 6, codo: -70 }} semilla={2} />
        <Fig quien="obispo" x={780} suelo={1560} ancho={310} giro={-0.6} mirada={[-4, 2]} brazoIzq={{ hombro: 40 + vierte * 50, codo: 30 + vierte * 20, mano: "abierta" }} semilla={8} />
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {vierte > 0.5
            ? Array.from({ length: 10 }, (_, i) => {
                const k = ((f + i * 4) % 30) / 30;
                return <ellipse key={i} cx={560 + Math.sin(i * 3) * 10} cy={860 + k * 160} rx={4} ry={9} fill="#CFE6F2" opacity={(1 - k) * 0.9} />;
              })
            : null}
        </svg>
        <Etiqueta texto="Manto púrpura, a un lado" x={300} y={1230} aparece={8} hasta={fBau} tam={24} />
      </Camara>
      <Particulas tipo="polvo" n={30} semilla={81} />
      <Placa texto="MAYO · 337 D.C." aparece={fBau - 4} y={320} />
      <Etiqueta texto="Lo bautizó Eusebio de Nicomedia" x={540} y={420} aparece={fBau + 10} tam={28} />
      <Etiqueta texto="Muere el 22 de mayo de 337" x={540} y={480} aparece={fMor - 4} tam={28} color={HIS.oro} />
      <Acabado />
      <Sfx archivo="campanilla" en={4} volumen={0.1} />
      <Sfx archivo="bautismo" en={fBau} volumen={0.45} />
      <Sfx archivo="coro" en={fBau + 6} volumen={0.15} />
    </Escena>
  );
};

// ---------- 27. Por qué esperó + el hilo recoge su vida + cierre de marca ----------
const TRAYECTORIA: { ll: LL; t: string }[] = [
  { ll: LUGAR.york, t: "YORK 306" },
  { ll: LUGAR.roma, t: "PUENTE MILVIO 312" },
  { ll: LUGAR.milan, t: "MILÁN 313" },
  { ll: LUGAR.nicea, t: "NICEA 325" },
  { ll: LUGAR.bizancio, t: "CONSTANTINOPLA 330" },
  { ll: LUGAR.nicomedia, t: "NICOMEDIA 337" },
];

const Final: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fEpo = useMomento("época", 0.04);
  const fPec = useMomento("mortales", 0.4);
  const fEje = useMomento("ejecuciones", 0.5);
  const fGue = useMomento("guerra", 0.58);
  const fSac = useMomento("sacramento", 0.72);
  const fVez = useFinDePalabra("vez", 0.86);
  const fin = Math.min(duracion - 60, fVez + 10);
  const pRuta = lerp(f, fEpo, fSac + 20, 0, 1, Easing.inOut(Easing.sin));
  const tomas = crecientes([tomaEn(0, 6, 48, 0.5), tomaEn(fGue, 14, 44, 0.5), tomaEn(fSac + 10, 21, 42, 0.62), tomaEn(Math.max(fSac + 11, fin), 21, 42, 0.64)]);
  return (
    <Escena entrada="fundido">
      <MapaRomano
        tomas={tomas}
        imperio={0.5}
        colorImperio={HIS.pergaminoOsc}
        tono={0.6}
        encima={(P) => (
          <>
            <Lienzo>
              <HiloDorado d={ruta(P, TRAYECTORIA.map((x) => x.ll))} progreso={pRuta} grosor={7} />
            </Lienzo>
            {TRAYECTORIA.map((x, i) => (
              <PuntoCiudad key={x.t} P={P} lon={x.ll[0]} lat={x.ll[1]} nombre={x.t} aparece={fEpo + (i / (TRAYECTORIA.length - 1)) * (fSac + 20 - fEpo) - 6} lado={i === 0 ? "der" : i === 1 ? "izq" : i === 2 ? "izq" : i === 3 ? "abajo" : i === 4 ? "izq" : "der"} tam={i >= 3 ? 22 : 26} latido={false} />
            ))}
          </>
        )}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(13,27,42,0.85) 0%, rgba(13,27,42,0) 30%, rgba(13,27,42,0) 70%, rgba(13,27,42,0.8) 100%)" }} />
      <TituloGrande antes="¿Por qué" destacado="esperó?" aparece={fEpo - 4} hasta={fPec - 4} y={200} tam={92} />
      <Etiqueta texto="Ordenar ejecuciones" x={330} y={330} aparece={fEje - 2} hasta={fin - 10} tam={30} color={HIS.carmesiClaro} />
      <Etiqueta texto="Ir a la guerra" x={760} y={330} aparece={fGue - 2} hasta={fin - 10} tam={30} color={HIS.carmesiClaro} />
      <Etiqueta texto="El bautismo «limpiaba» los pecados una sola vez" x={540} y={420} aparece={fSac} hasta={fin - 10} tam={28} color={HIS.oro} />
      <Acabado />
      <CierreMarca inicio={fin} />
      <Sfx archivo="pagina" en={fEpo} volumen={0.3} />
      <Sfx archivo="brillo" en={fSac} volumen={0.2} />
      <Sfx archivo="whoosh" en={fin} volumen={0.3} />
      <Sfx archivo="brillo" en={fin + 34} volumen={0.3} />
      <Sfx archivo="trompeta" en={fin + 40} volumen={0.22} />
    </Escena>
  );
};

export const ESCENAS_CONSTANTINO_4 = {
  "constantino/roma-lejos": RomaLejos,
  "constantino/bizancio": Bizancio,
  "constantino/fundacion": Fundacion,
  "constantino/crueldad": Crueldad,
  "constantino/crispo": Crispo,
  "constantino/fausta": Fausta,
  "constantino/bautismo": Bautismo,
  "constantino/final": Final,
};
