// "Constantino I" · capítulo 1: gancho, Tetrarquía, colapso, origen, escape y proclamación en York (305–306).
// Ilustraciones originales. Fronteras de la Tetrarquía aproximadas (rotuladas como tales).
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import { Sfx, useMomento } from "../comun";
import { Camara, Capa, lerp } from "../jesus-12-30/escenarios";
import { Fig } from "../jesus-12-30/escenas";
import { HIS, Acabado, CabezaColosal, Columna, CrismonHilo, Estandarte, Etiqueta, HiloDorado, Lienzo, Muralla, Particulas, Placa, Rayos, Soldado, TituloGrande, murallaContorno } from "../historia/piezas";
import { caminoSuave, LUGAR, MapaRomano, PuntoCiudad, RotuloMapa, tomaEn } from "../historia/mapa";
import { crecientes, Escena, Mosaico, Nubes, type PropsEscena } from "./base";

type LL = readonly [number, number];
const ruta = (P: (a: number, b: number) => [number, number], pts: readonly LL[]) => caminoSuave(pts.map(([a, b]) => P(a, b)));

// Límites entre las zonas de la Tetrarquía (aproximados).
const LIMITE_OESTE: LL[] = [[-1.8, 43.4], [3.2, 42.5], [7.5, 43.0], [7.0, 45.8], [9.5, 47.0], [13.5, 47.0], [13.8, 45.6], [14.5, 42], [18.5, 40.0], [19.0, 37.0], [19.5, 32.5]];
const LIMITE_ESTE: LL[] = [[29.7, 45.2], [27.0, 43.0], [24.0, 41.5], [22.0, 40.0], [23.5, 36.0]];

// ---------- 1. Gancho ----------
const Pasillo: React.FC<{ o: number }> = ({ o }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o }}>
    <defs>
      <linearGradient id="pasillo-rojo" x1="1" x2="0">
        <stop offset="0" stopColor={HIS.carmesi} stopOpacity={0.8} />
        <stop offset="0.6" stopColor="#1A0A10" stopOpacity={0.2} />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="#07050A" opacity={0.6} />
    {Array.from({ length: 7 }, (_, i) => {
      const s = Math.pow(0.74, i);
      const w = 980 * s;
      const h = 1500 * s;
      const x = 540 - w / 2;
      const y = 980 - h * 0.55;
      return (
        <path
          key={i}
          d={`M ${x} ${y + h} L ${x} ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} L ${x + w} ${y + h}`}
          fill="none"
          stroke={i % 2 ? "#3A1418" : "#5A1C22"}
          strokeWidth={60 * s}
          opacity={0.9 - i * 0.08}
        />
      );
    })}
    <rect width={1080} height={1920} fill="url(#pasillo-rojo)" style={{ mixBlendMode: "screen" }} />
  </svg>
);

const Gancho: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fEmp = useMomento("emperador", 0.12);
  const fCris = useMomento("cristianismo", 0.4);
  const fCap = useMomento("capital", 0.6);
  const fEje = useMomento("ejecución", 0.82);
  const tomas = crecientes([
    { f: 0, x: 540, y: 980, z: 1.0 },
    { f: fCris, x: 540, y: 930, z: 1.05 },
    { f: fEje, x: 540, y: 960, z: 1.1 },
    { f: duracion, x: 600, y: 900, z: 1.32 },
  ]);
  const luz = lerp(f, 0, 18, 0.75, 1);
  const rojo = lerp(f, fEje - 4, fEje + 16, 0, 1);
  const pCris = lerp(f, fCris, fCris + 40, 0, 1, Easing.inOut(Easing.cubic));
  const oCris = 1 - lerp(f, fCap, fCap + 14, 0, 1);
  const pMur = lerp(f, fCap + 2, fCap + 36, 0, 1, Easing.inOut(Easing.cubic));
  const oMur = 1 - lerp(f, fEje + 10, fEje + 34, 0, 1);
  const muro = murallaContorno(170, 600, 740, 110, 5);
  return (
    <Escena entrada="nada" salida="latigo" n={8}>
      <Camara tomas={tomas} vaiven={0.6}>
        <Capa k={0.3}>
          <AbsoluteFill style={{ width: 1080, height: 1920, background: `radial-gradient(ellipse 60% 45% at 50% 52%, #4A3A26 0%, #1A1612 45%, ${HIS.noche} 100%)` }} />
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            {[150, 930].map((x) => (
              <path key={x} d={`M ${x - 90} 1500 L ${x - 90} 760 A 90 90 0 0 1 ${x + 90} 760 L ${x + 90} 1500 Z`} fill="#0E0C0A" opacity={0.7} />
            ))}
          </svg>
        </Capa>
        <Capa k={0.6}>
          {[120, 330, 750, 960].map((x, i) => (
            <Columna key={x} x={x} y={1760} alto={1500} ancho={110} tono={-1} luz={i === 1 || i === 2 ? "#FFD9A0" : "#806A50"} />
          ))}
        </Capa>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <radialGradient id="gancho-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#FFD9A0" stopOpacity={0.55} />
              <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={540} cy={1000} r={620} fill="url(#gancho-halo)" opacity={luz * (1 - rojo * 0.6)} />
        </svg>
        <CabezaColosal x={540} y={1090} e={0.9} luz={luz} sombra={0.3 + rojo * 0.6} rojo={rojo * 0.85} brilloOjos={lerp(f, fEmp, fEmp + 10, 0, 1) * (1 - lerp(f, fEmp + 14, fEmp + 40, 0, 1))} />
        <Pasillo o={rojo * 0.75} />
        <Capa k={1.5}>
          <Columna x={-40} y={2000} alto={2300} ancho={200} tono={-1} desenfoque={12} luz="#6A5A48" />
          <Columna x={1120} y={2000} alto={2300} ancho={200} tono={-1} desenfoque={12} luz="#6A5A48" />
        </Capa>
      </Camara>
      <Particulas tipo="polvo" n={36} semilla={2} opacidad={1 - rojo * 0.5} />
      <Particulas tipo="ceniza" n={24} semilla={5} opacidad={rojo} />
      <Lienzo>
        <CrismonHilo cx={540} cy={430} r={135} p={pCris} grosor={9} opacidad={oCris} />
        <HiloDorado d={muro} progreso={pMur} grosor={6} color={rojo > 0.5 ? HIS.carmesiClaro : HIS.dorado} nucleo={rojo > 0.5 ? "#FFB0A0" : HIS.oroClaro} opacidad={oMur} />
      </Lienzo>
      <TituloGrande destacado="Constantino I" aparece={-12} hasta={fCris - 6} y={170} tam={108} />
      <Placa texto="SIGLO IV D.C." aparece={4} hasta={fCris - 6} y={318} />
      <Placa texto="CONSTANTINOPLA" aparece={fCap + 20} hasta={fEje - 2} y={760} tam={36} />
      <Acabado tinte={rojo > 0.3 ? "rgba(40,6,10,0.7)" : "rgba(13,27,42,0.6)"} />
      <Sfx archivo="trompeta" en={0} volumen={0.32} />
      <Sfx archivo="tambor" en={2} volumen={0.3} />
      <Sfx archivo="brillo" en={fCris} volumen={0.3} />
      <Sfx archivo="piedra" en={fCap + 4} volumen={0.3} />
      <Sfx archivo="tension" en={fEje - 2} volumen={0.35} />
      <Sfx archivo="whoosh" en={duracion - 10} volumen={0.35} />
    </Escena>
  );
};

// ---------- 2. Tetrarquía ----------
const CENTRO_IMPERIO = { lon: 17.5, lat: 41.5 };
const Tetrarquia: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fImp = useMomento("imperio", 0.25);
  const fCuatro = useMomento("cuatro", 0.35);
  const fAug = useMomento("Augustos", 0.62);
  const fCes = useMomento("Césares", 0.78);
  const tomas = crecientes([tomaEn(0, CENTRO_IMPERIO.lon, CENTRO_IMPERIO.lat, 0.56), tomaEn(16, CENTRO_IMPERIO.lon, CENTRO_IMPERIO.lat, 0.42), tomaEn(duracion, CENTRO_IMPERIO.lon, CENTRO_IMPERIO.lat, 0.45)]);
  const zonas = [0, 1, 2, 3].map((i) => lerp(f, fCuatro + i * 6, fCuatro + i * 6 + 10, 0, 1));
  const pLim = lerp(f, fCuatro + 4, fCuatro + 40, 0, 1);
  return (
    <Escena entrada="latigo">
      <MapaRomano
        tomas={tomas}
        imperio={lerp(f, fImp - 6, fImp + 12, 0, 1)}
        zonas={zonas}
        rios={[{ nombre: "Danubio", o: 0.9 }, { nombre: "Rin", o: 0.9 }]}
        encima={(P) => (
          <>
            <Lienzo>
              <HiloDorado d={ruta(P, LIMITE_OESTE)} progreso={pLim} grosor={5} />
              <HiloDorado d={ruta(P, LIMITE_ESTE)} progreso={pLim} grosor={5} />
            </Lienzo>
            <RotuloMapa P={P} lon={14} lat={35.4} texto="MARE NOSTRUM" aparece={6} tam={30} color={HIS.pergamino} italica />
            <PuntoCiudad P={P} lon={LUGAR.nicomedia[0]} lat={LUGAR.nicomedia[1]} nombre={"DIOCLECIANO\nAUGUSTO"} aparece={fAug - 4} lado="abajo" tam={30} color="#E0B04A" />
            <PuntoCiudad P={P} lon={LUGAR.milan[0]} lat={LUGAR.milan[1]} nombre={"MAXIMIANO\nAUGUSTO"} aparece={fAug + 6} lado="izq" tam={30} color={HIS.carmesiClaro} />
            <PuntoCiudad P={P} lon={LUGAR.sirmium[0]} lat={LUGAR.sirmium[1]} nombre={"GALERIO\nCÉSAR"} aparece={fCes - 4} lado="arriba" tam={30} color="#7A9AC0" />
            <PuntoCiudad P={P} lon={LUGAR.treveris[0]} lat={LUGAR.treveris[1]} nombre={"CONSTANCIO\nCÉSAR"} aparece={fCes + 6} lado="izq" tam={30} color={HIS.purpuraClaro} />
          </>
        )}
      />
      <TituloGrande antes="La" destacado="Tetrarquía" aparece={fCuatro - 2} y={200} tam={92} />
      <Placa texto="2 AUGUSTOS · 2 CÉSARES" aparece={fAug} y={350} tam={34} />
      <Etiqueta texto="Fronteras aproximadas" x={90} y={1300} aparece={fCuatro + 10} tam={24} ancla="izq" fondo={false} color={HIS.pergaminoOsc} />
      <Acabado />
      <Sfx archivo="pagina" en={4} volumen={0.4} />
      {[0, 1, 2, 3].map((i) => (
        <Sfx key={i} archivo="marca" en={fCuatro + i * 6} volumen={0.25} />
      ))}
      <Sfx archivo="brillo" en={fCuatro + 6} volumen={0.18} />
    </Escena>
  );
};

// ---------- 3. Colapso (305) ----------
const Choque: React.FC<{ x: number; y: number; desde: number; semilla?: number }> = ({ x, y, desde, semilla = 0 }) => {
  const f = useCurrentFrame();
  if (f < desde) return null;
  const c = ((f - desde + semilla * 7) % 22) / 22;
  return (
    <g opacity={1 - c}>
      <circle cx={x} cy={y} r={10 + c * 46} fill="none" stroke="#FF8A5A" strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + semilla;
        return <line key={i} x1={x + Math.cos(a) * (8 + c * 20)} y1={y + Math.sin(a) * (8 + c * 20)} x2={x + Math.cos(a) * (22 + c * 50)} y2={y + Math.sin(a) * (22 + c * 50)} stroke="#FFD08A" strokeWidth={3} />;
      })}
    </g>
  );
};

const Colapso: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fAbd = useMomento("abdicación", 0.3);
  const fPel = useMomento("pelear", 0.75);
  const fra = lerp(f, fPel, fPel + 18, 0, 1, Easing.out(Easing.back(1.6)));
  const tiembla = f > fPel ? Math.sin(f * 1.7) * 6 * (1 - lerp(f, fPel + 10, fPel + 50, 0, 1)) : 0;
  const tomas = crecientes([
    tomaEn(0, CENTRO_IMPERIO.lon, CENTRO_IMPERIO.lat, 0.45),
    tomaEn(fAbd, CENTRO_IMPERIO.lon + 3, CENTRO_IMPERIO.lat, 0.5),
    tomaEn(fPel, CENTRO_IMPERIO.lon, CENTRO_IMPERIO.lat, 0.44),
    tomaEn(duracion, CENTRO_IMPERIO.lon, CENTRO_IMPERIO.lat, 0.48),
  ]);
  const rojo = lerp(f, fPel - 4, fPel + 10, 0, 1);
  return (
    <Escena entrada="fundido">
      <AbsoluteFill style={{ transform: `translate(${tiembla}px, ${tiembla * 0.5}px)` }}>
        <MapaRomano
          tomas={tomas}
          zonas={[1, 1, 1, 1 - lerp(f, fAbd, fAbd + 20, 0, 0.35)]}
          fractura={fra}
          rios={[{ nombre: "Danubio", o: 0.6 }, { nombre: "Rin", o: 0.6 }]}
          encima={(P) => (
            <>
              <Lienzo>
                <HiloDorado d={ruta(P, LIMITE_OESTE)} progreso={1} grosor={5} color={rojo > 0.5 ? HIS.carmesiClaro : HIS.dorado} nucleo={rojo > 0.5 ? "#FFC0B0" : HIS.oroClaro} chispa={false} opacidad={0.5 + 0.5 * Math.abs(Math.sin(f / 4)) * rojo + (1 - rojo) * 0.5} />
                <HiloDorado d={ruta(P, LIMITE_ESTE)} progreso={1} grosor={5} color={rojo > 0.5 ? HIS.carmesiClaro : HIS.dorado} nucleo={rojo > 0.5 ? "#FFC0B0" : HIS.oroClaro} chispa={false} opacidad={0.5 + 0.5 * Math.abs(Math.cos(f / 5)) * rojo + (1 - rojo) * 0.5} />
                {([[7.2, 45.0], [13.6, 46.2], [17.0, 40.6], [27.0, 43.0], [23.0, 40.6]] as const).map(([a, b], i) => {
                  const [x, y] = P(a, b);
                  return <Choque key={i} x={x} y={y} desde={fPel + i * 4} semilla={i} />;
                })}
              </Lienzo>
              <PuntoCiudad P={P} lon={LUGAR.nicomedia[0]} lat={LUGAR.nicomedia[1]} nombre={"DIOCLECIANO\nABDICA"} aparece={fAbd - 2} lado="abajo" tam={30} color="#9A9488" latido={false} />
            </>
          )}
        />
      </AbsoluteFill>
      <Placa texto="ABDICACIÓN · 305 D.C." aparece={fAbd} hasta={fPel - 4} y={330} />
      <TituloGrande destacado="Guerra civil" aparece={fPel + 2} y={200} tam={96} color={HIS.carmesiClaro} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(139,30,36,0) 40%, rgba(139,30,36,0.55) 100%)`, opacity: rojo }} />
      <Acabado />
      <Sfx archivo="campanilla" en={fAbd} volumen={0.15} />
      <Sfx archivo="tension" en={fPel - 6} volumen={0.3} />
      <Sfx archivo="choque" en={fPel} volumen={0.35} />
      <Sfx archivo="choque" en={fPel + 9} volumen={0.25} />
      <Sfx archivo="tambor" en={fPel + 2} volumen={0.3} />
    </Escena>
  );
};

// ---------- 4. Origen: Constancio Cloro y Helena ----------
const Origen: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fCon = useMomento("Cloro", 0.2);
  const fHel = useMomento("Helena", 0.55);
  const fHum = useMomento("humilde", 0.72);
  const fSan = useMomento("Santa", 0.88);
  const entraC = lerp(f, fCon - 14, fCon + 4, 0, 1, Easing.out(Easing.cubic));
  const entraH = lerp(f, fHel - 14, fHel + 4, 0, 1, Easing.out(Easing.cubic));
  const nimbo = lerp(f, fSan, fSan + 16, 0, 1);
  const pLaz = lerp(f, fHel + 8, fHel + 34, 0, 1);
  const tomas = crecientes([
    { f: 0, x: 540, y: 1000, z: 1.12 },
    { f: fCon, x: 470, y: 990, z: 1.05 },
    { f: fHel, x: 600, y: 990, z: 1.05 },
    { f: duracion, x: 540, y: 980, z: 1.0 },
  ]);
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.5}>
        <Capa k={0.4}>
          <Mosaico x={-200} y={160} w={1480} h={1300} color="#8A6A22" brillo={0.6} tesela={22} />
          <AbsoluteFill style={{ width: 1080, height: 1920, background: "radial-gradient(ellipse 70% 40% at 50% 45%, rgba(20,12,6,0.15) 0%, rgba(20,12,6,0.75) 100%)" }} />
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d="M -200 160 L 1280 160 L 1280 1460 L 1100 1460 L 1100 640 A 560 560 0 0 0 -20 640 L -20 1460 L -200 1460 Z" fill="#2A1A14" opacity={0.85} />
            <rect x={-200} y={1300} width={1480} height={700} fill="#4A3424" />
            <rect x={-200} y={1300} width={1480} height={14} fill="#8A6A3A" />
          </svg>
        </Capa>
        <Fig quien="constantinoJoven" x={540} suelo={1340} ancho={300} brazoIzq={{ hombro: 8, codo: -20 }} brazoDer={{ hombro: 8, codo: -20 }} semilla={2} />
        <div style={{ position: "absolute", left: 0, top: 0, opacity: entraC, translate: `${(1 - entraC) * -260}px 0` }}>
          <Fig quien="constancio" x={250} suelo={1350} ancho={330} giro={0.4} mirada={[3, 0]} brazoDer={{ hombro: 20, codo: -30 }} semilla={4} />
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: entraH, translate: `${(1 - entraH) * 260}px 0` }}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx={830} cy={884} r={104} fill={HIS.dorado} opacity={0.18 * nimbo} />
            <circle cx={830} cy={884} r={104} fill="none" stroke={HIS.oro} strokeWidth={7} opacity={nimbo} />
          </svg>
          <Fig quien="helena" x={830} suelo={1350} ancho={310} giro={-0.4} mirada={[-3, 0]} brazoIzq={{ hombro: 14, codo: -40 }} semilla={6} />
        </div>
        <Etiqueta texto="CONSTANTINO" x={540} y={770} aparece={4} tam={30} color={HIS.oro} />
        <Etiqueta texto="CONSTANCIO CLORO" x={250} y={720} aparece={fCon} tam={28} />
        <Etiqueta texto="HELENA" x={830} y={720} aparece={fHel} hasta={fSan} tam={28} />
        <Etiqueta texto="SANTA HELENA" x={830} y={720} aparece={fSan + 4} tam={28} color={HIS.oro} />
        <Etiqueta texto="origen humilde" x={830} y={1380} aparece={fHum} hasta={fSan + 30} tam={26} fondo={false} color={HIS.pergamino} />
        <Capa k={1.45}>
          <Columna x={-70} y={2000} alto={2200} ancho={190} desenfoque={10} luz="#E8C890" />
          <Columna x={1150} y={2000} alto={2200} ancho={190} desenfoque={10} luz="#E8C890" />
        </Capa>
        <Lienzo>
          <HiloDorado d="M 330 720 C 400 640 470 680 500 760" progreso={pLaz} grosor={4} />
          <HiloDorado d="M 780 720 C 700 640 610 680 580 760" progreso={pLaz} grosor={4} />
        </Lienzo>
      </Camara>
      <Particulas tipo="oro" n={22} semilla={3} opacidad={0.7} />
      <Acabado />
      <Sfx archivo="tela" en={fCon - 10} volumen={0.3} />
      <Sfx archivo="tela" en={fHel - 10} volumen={0.3} />
      <Sfx archivo="brillo" en={fSan} volumen={0.25} />
    </Escena>
  );
};

// ---------- 5. Rehén y escape ----------
const RUTA_ESCAPE: LL[] = [LUGAR.nicomedia, [26.6, 41.7], LUGAR.serdica, LUGAR.sirmium, [14.5, 46.05], [9.6, 47.6], LUGAR.treveris, LUGAR.bononia, [0.2, 51.6], LUGAR.york];
const Cadena: React.FC<{ x: number; y: number; rota: number }> = ({ x, y, rota }) => (
  <g>
    {[-1, 1].map((s) => (
      <ellipse key={s} cx={x + s * (22 + rota * 40)} cy={y - 34 + rota * 30 * (s > 0 ? 1 : 0.6)} rx={20} ry={12} fill="none" stroke={HIS.oro} strokeWidth={6} transform={`rotate(${s * (20 + rota * 50)} ${x + s * (22 + rota * 40)} ${y - 34})`} opacity={1 - rota} />
    ))}
  </g>
);

const Escape: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fReh = useMomento("rehén", 0.15);
  const fLea = useMomento("lealtad", 0.45);
  const fEsc = useMomento("escapar", 0.62);
  const fBri = useMomento("Britania", 0.85);
  const pRuta = lerp(f, fEsc, Math.max(fEsc + 30, fBri), 0, 1, Easing.inOut(Easing.sin));
  const tomas = crecientes([
    tomaEn(0, 27, 42, 0.62),
    tomaEn(fReh, 28.5, 41.2, 0.8),
    tomaEn(fLea, 18, 45, 0.42),
    tomaEn(fEsc, 24, 43, 0.5),
    tomaEn(fEsc + (fBri - fEsc) * 0.5, 13, 47, 0.46),
    tomaEn(fBri, 2, 51.5, 0.62),
    tomaEn(duracion, 0.5, 52.2, 0.7),
  ]);
  return (
    <Escena entrada="fundido">
      <MapaRomano
        tomas={tomas}
        zonas={[0.45, 0.3, 0.3, 0.45]}
        rios={[{ nombre: "Danubio", o: 0.8 }, { nombre: "Rin", o: 0.8 }, { nombre: "Tamesis", o: 0.6 }]}
        encima={(P) => {
          const [nx, ny] = P(LUGAR.nicomedia[0], LUGAR.nicomedia[1]);
          const [tx, ty] = P(LUGAR.treveris[0], LUGAR.treveris[1]);
          return (
            <>
              <Lienzo>
                <path d={`M ${nx} ${ny} Q ${(nx + tx) / 2} ${Math.min(ny, ty) - 160} ${tx} ${ty}`} stroke={HIS.oro} strokeWidth={3} strokeDasharray="10 14" fill="none" opacity={lerp(f, fLea, fLea + 12, 0, 0.8) * (1 - lerp(f, fEsc, fEsc + 10, 0, 1))} />
                <HiloDorado d={ruta(P, RUTA_ESCAPE)} progreso={pRuta} grosor={6} />
                {f >= fReh ? <Cadena x={nx} y={ny} rota={lerp(f, fEsc - 2, fEsc + 12, 0, 1)} /> : null}
              </Lienzo>
              <PuntoCiudad P={P} lon={LUGAR.nicomedia[0]} lat={LUGAR.nicomedia[1]} nombre={"NICOMEDIA\nCORTE ORIENTAL"} aparece={fReh - 8} lado="abajo" tam={30} color="#E0B04A" />
              <PuntoCiudad P={P} lon={LUGAR.treveris[0]} lat={LUGAR.treveris[1]} nombre={"CONSTANCIO\n(su padre)"} aparece={fLea} lado="der" tam={28} color={HIS.purpuraClaro} latido={false} />
              <PuntoCiudad P={P} lon={LUGAR.york[0]} lat={LUGAR.york[1]} nombre="EBORACUM (YORK)" aparece={fBri - 6} lado="der" tam={30} />
              <RotuloMapa P={P} lon={-2.2} lat={52.4} texto="BRITANIA" aparece={fBri} tam={40} />
              <RotuloMapa P={P} lon={2.6} lat={47.2} texto="GALIA" aparece={fEsc + 30} tam={34} />
            </>
          );
        }}
      />
      <Placa texto="REHÉN POLÍTICO" aparece={fReh} hasta={fEsc - 4} y={330} color={HIS.carmesiClaro} />
      <Placa texto="BRITANIA · ACTUAL INGLATERRA" aparece={fBri} y={330} tam={34} />
      <Acabado />
      <Sfx archivo="cadena" en={fEsc} volumen={0.3} />
      <Sfx archivo="galope" en={fEsc + 2} volumen={0.35} />
      <Sfx archivo="brillo" en={fBri} volumen={0.2} />
    </Escena>
  );
};

// ---------- 6. York, 306 ----------
const York: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fMur = useMomento("murió", 0.12);
  const fPro = useMomento("proclamaron", 0.45);
  const fEmp = useMomento("emperador", 0.55);
  const fGue = useMomento("guerra", 0.75);
  const alza = lerp(f, fPro - 4, fPro + 16, 0.15, 1, Easing.out(Easing.back(1.4)));
  const lanza = lerp(f, fPro, fPro + 14, 0, 1);
  const luz = lerp(f, fEmp, fEmp + 20, 0, 1) * (1 - lerp(f, fGue, fGue + 20, 0, 0.7));
  const rojo = lerp(f, fGue, fGue + 20, 0, 1);
  const brazo = lerp(f, fEmp - 2, fEmp + 12, 0, 1, Easing.out(Easing.cubic));
  const tomas = crecientes([
    { f: 0, x: 540, y: 930, z: 1.0 },
    { f: fPro, x: 540, y: 960, z: 1.06 },
    { f: fEmp + 10, x: 540, y: 980, z: 1.22 },
    { f: fGue, x: 540, y: 960, z: 1.12 },
    { f: duracion, x: 540, y: 940, z: 1.04 },
  ]);
  return (
    <Escena entrada="zoom">
      <Camara tomas={tomas} vaiven={0.8}>
        <Capa k={0.15}>
          <AbsoluteFill style={{ width: 1080, height: 1920, background: `linear-gradient(180deg, #2A3444 0%, #55606E 45%, #8A8C88 62%, #4A4A40 63%)` }} />
          <Nubes y={420} color="#232C3A" op={0.9} semilla={1} vel={0.5} />
          <Nubes y={620} color="#3A4454" op={0.8} semilla={4} vel={0.35} />
        </Capa>
        <Rayos x={540} y={-200} n={7} apertura={30} largo={1800} fuerza={luz * 2.2} />
        <Capa k={0.45}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Muralla x={-300} y={1220} w={1680} h={150} torres={7} color="#7E7666" sombra="#4A4438" />
          </svg>
          <Etiqueta texto="EBORACUM" x={540} y={990} aparece={fMur} hasta={fPro} tam={26} fondo={false} color="#D8D0C0" />
        </Capa>
        <Capa k={0.75}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x={-400} y={1220} width={1900} height={900} fill="#3A3A30" />
            {Array.from({ length: 26 }, (_, i) => (
              <Soldado key={i} x={-180 + i * 58} y={1330} e={0.42} escudo={i % 3 === 0 ? "#6E1A1E" : "#7A2428"} lanza={lanza} color="#1E1E24" tono="#3A3A44" />
            ))}
            {[-60, 300, 780, 1140].map((x, i) => (
              <Estandarte key={x} x={x} y={1290} alto={420} alza={alza} semilla={i} color={i % 2 ? HIS.carmesi : "#7A2428"} />
            ))}
          </svg>
        </Capa>
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {Array.from({ length: 14 }, (_, i) => (i === 6 || i === 7 ? null : <Soldado key={i} x={-110 + i * 95} y={1520} e={0.72} lanza={lanza} escudo={HIS.carmesi} color="#24242C" tono="#44444F" />))}
          <path d="M 380 1395 L 700 1395 L 730 1440 L 350 1440 Z" fill="#6A6254" />
        </svg>
        <Fig quien="constantino" x={540} suelo={1400} ancho={250} brazoDer={{ hombro: 10 + brazo * 140, codo: brazo * 10, mano: "abierta" }} brazoIzq={{ hombro: 10, codo: -20 }} mirada={[0, -2 * brazo]} semilla={3} />
        <Capa k={1.4}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "blur(6px)" }}>
            <Soldado x={60} y={2020} e={1.6} lanza={lanza} escudo="#5A1418" color="#101014" tono="#1E1E26" />
            <Soldado x={1030} y={2020} e={1.6} lanza={lanza} escudo="#5A1418" color="#101014" tono="#1E1E26" />
          </svg>
        </Capa>
      </Camara>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(139,30,36,0.5), rgba(13,27,42,0.2))", opacity: rojo, mixBlendMode: "multiply" }} />
      <Particulas tipo="ceniza" n={30} semilla={8} opacidad={0.4 + rojo * 0.5} />
      <Placa texto="YORK · BRITANIA · 306 D.C." aparece={fMur} hasta={fGue - 2} y={300} />
      <TituloGrande destacado="Guerra civil" aparece={fGue} y={170} tam={88} color={HIS.carmesiClaro} hasta={duracion + 10} />
      <Placa texto="306 → 324 · CASI 20 AÑOS" aparece={fGue + 12} y={300} tam={34} color={HIS.carmesiClaro} />
      <Acabado />
      <Sfx archivo="viento" en={0} volumen={0.25} />
      <Sfx archivo="multitud" en={fPro} volumen={0.35} />
      <Sfx archivo="trompeta" en={fPro + 4} volumen={0.3} />
      <Sfx archivo="tambor" en={fGue} volumen={0.3} />
    </Escena>
  );
};

export const ESCENAS_CONSTANTINO_1 = {
  "constantino/gancho": Gancho,
  "constantino/tetrarquia": Tetrarquia,
  "constantino/colapso": Colapso,
  "constantino/origen": Origen,
  "constantino/escape": Escape,
  "constantino/york": York,
};
export { ruta, type LL };
