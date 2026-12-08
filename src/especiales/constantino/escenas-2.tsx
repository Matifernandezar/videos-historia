// "Constantino I" · capítulo 2: campaña de Italia y batalla del Puente Milvio (312).
// Visión y sueño según los relatos antiguos (Lactancio: sueño; Eusebio: cruz de luz en el cielo), presentados como testimonio.
// Batalla sin sangre ni cuerpos: líneas que se rompen, polvo, agua y objetos.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import { FUENTE_SERIFA, FUENTE_TEXTO } from "../../marca/fuentes";
import { Sfx, useMomento } from "../comun";
import { Camara, Capa, lerp } from "../jesus-12-30/escenarios";
import { azar } from "../ambiente";
import { HIS, Acabado, Escudo, Etiqueta, HiloDorado, Jinete, Lienzo, Muralla, Particulas, Placa, Rayos, Soldado, TituloGrande, cl, crismon } from "../historia/piezas";
import { LUGAR, MapaRomano, PuntoCiudad, RotuloMapa, tomaEn } from "../historia/mapa";
import { crecientes, Escena, Estrellas, Nubes, type PropsEscena } from "./base";
import { ruta, type LL } from "./escenas-1";

// ---------- 7. Los Alpes ----------
const RUTA_ITALIA: LL[] = [LUGAR.treveris, [6.2, 47.6], [6.6, 46.0], LUGAR.segusio, [7.68, 45.07], LUGAR.milan, LUGAR.verona, [11.34, 44.5], [12.4, 43.2], LUGAR.roma];
const ALPES: LL[] = [[6.4, 45.6], [7.0, 46.0], [7.8, 46.3], [8.7, 46.5], [9.6, 46.5], [10.5, 46.6], [11.5, 46.7], [12.5, 46.6], [7.1, 44.7], [13.4, 46.5]];
const Bloque: React.FC<{ x: number; y: number; cols: number; filas: number; color: string; o: number; paso?: number }> = ({ x, y, cols, filas, color, o, paso = 22 }) => (
  <g opacity={o}>
    {Array.from({ length: cols * filas }, (_, i) => (
      <rect key={i} x={x + (i % cols) * paso - (cols * paso) / 2} y={y + Math.floor(i / cols) * paso - (filas * paso) / 2} width={paso - 6} height={paso - 6} rx={3} fill={color} stroke="#1A1208" strokeWidth={1.5} />
    ))}
  </g>
);

const Alpes: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fCru = useMomento("cruzó", 0.2);
  const fIta = useMomento("Italia", 0.35);
  const fMaj = useMomento("Majencio", 0.5);
  const fNum = useMomento("numeroso", 0.8);
  const pRuta = lerp(f, fCru - 6, fMaj + 10, 0, 0.93, Easing.inOut(Easing.sin));
  const tomas = crecientes([tomaEn(0, 6.5, 48.2, 0.75), tomaEn(fCru, 7.0, 46.5, 0.85), tomaEn(fIta + 10, 10.2, 44.8, 0.7), tomaEn(fMaj + 6, 11.0, 43.6, 0.68), tomaEn(duracion, 11.3, 43.4, 0.72)]);
  return (
    <Escena entrada="latigo">
      <MapaRomano
        tomas={tomas}
        imperio={0.6}
        colorImperio={HIS.pergaminoOsc}
        rios={[{ nombre: "Po", o: 0.9 }, { nombre: "Rin", o: 0.7 }]}
        encima={(P) => (
          <>
            <Lienzo>
              {ALPES.map(([a, b], i) => {
                const [x, y] = P(a, b);
                const h = 54 + azar(i) * 26;
                return (
                  <g key={i}>
                    <path d={`M ${x - h * 0.8} ${y + h * 0.4} L ${x} ${y - h * 0.6} L ${x + h * 0.8} ${y + h * 0.4} Z`} fill="#8E8270" stroke="#4A3E2E" strokeWidth={2} />
                    <path d={`M ${x - h * 0.28} ${y - h * 0.24} L ${x} ${y - h * 0.6} L ${x + h * 0.28} ${y - h * 0.24} L ${x + h * 0.1} ${y - h * 0.16} L ${x - h * 0.06} ${y - h * 0.26} Z`} fill="#F4F0E6" />
                  </g>
                );
              })}
              <HiloDorado d={ruta(P, RUTA_ITALIA)} progreso={pRuta} grosor={7} />
              {(() => {
                const [rx, ry] = P(LUGAR.roma[0], LUGAR.roma[1]);
                const [vx, vy] = P(LUGAR.verona[0], LUGAR.verona[1]);
                const o1 = lerp(f, fNum - 6, fNum + 8, 0, 1);
                return (
                  <>
                    <Bloque x={rx + 10} y={ry - 110} cols={8} filas={5} color={HIS.carmesiClaro} o={o1} />
                    <Bloque x={vx + 30} y={vy - 90} cols={4} filas={3} color={HIS.dorado} o={o1} />
                  </>
                );
              })()}
            </Lienzo>
            <RotuloMapa P={P} lon={9.6} lat={47.25} texto="ALPES" aparece={fCru - 4} tam={40} />
            <RotuloMapa P={P} lon={12.6} lat={43.0} texto="ITALIA" aparece={fIta} tam={44} />
            <PuntoCiudad P={P} lon={LUGAR.roma[0]} lat={LUGAR.roma[1]} nombre={"ROMA\nMAJENCIO"} aparece={fMaj - 4} lado="abajo" tam={32} color={HIS.carmesiClaro} />
            <PuntoCiudad P={P} lon={LUGAR.treveris[0]} lat={LUGAR.treveris[1]} nombre="TRÉVERIS" aparece={0} hasta={fIta} lado="der" tam={28} latido={false} />
          </>
        )}
      />
      <Placa texto="OCTUBRE · 312 D.C." aparece={2} y={320} />
      <Etiqueta texto="Ejército de Majencio: más numeroso" x={540} y={1300} aparece={fNum} tam={30} color={HIS.pergamino} />
      <Acabado />
      <Sfx archivo="whoosh" en={0} volumen={0.3} />
      <Sfx archivo="galope" en={fCru} volumen={0.35} />
      <Sfx archivo="brillo" en={fCru + 4} volumen={0.15} />
      <Sfx archivo="tambor" en={fNum - 4} volumen={0.3} />
    </Escena>
  );
};

// ---------- valle del Tíber (fondo común) ----------
// Mundo 1080×1920: cielo arriba, murallas de Roma a lo lejos, río con el Puente Milvio de piedra y el puente de barcas.
const Cielo: React.FC<{ hora?: number }> = ({ hora = 0 }) => (
  <AbsoluteFill
    style={{
      width: 1080,
      height: 1920,
      background: `linear-gradient(180deg, ${hora > 0.5 ? "#141A33" : "#2A2550"} 0%, ${hora > 0.5 ? "#3A2E52" : "#7A4A6A"} 32%, #D9855A 52%, #F2C27A 60%, #6A5A48 61%)`,
    }}
  />
);

const Colinas: React.FC<{ y: number; color: string; semilla?: number; amp?: number }> = ({ y, color, semilla = 0, amp = 60 }) => {
  let d = `M -400 ${y}`;
  for (let i = 0; i <= 20; i++) d += ` L ${-400 + i * 100} ${y - amp * (0.4 + 0.6 * azar(i + semilla * 31))}`;
  d += ` L 1600 ${y} L 1600 2100 L -400 2100 Z`;
  return <path d={d} fill={color} />;
};

const PuenteMilvio: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => {
  const n = 5;
  const a = w / n;
  return (
    <g>
      <rect x={x} y={y - 46} width={w} height={46} fill="#B9A786" stroke="#6E604A" strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M ${x + i * a + 14} ${y + 70} L ${x + i * a + 14} ${y + 10} A ${a / 2 - 14} ${a / 2 - 22} 0 0 1 ${x + (i + 1) * a - 14} ${y + 10} L ${x + (i + 1) * a - 14} ${y + 70}`} fill="#2A3A44" stroke="#6E604A" strokeWidth={3} />
      ))}
      <rect x={x} y={y - 60} width={w} height={14} fill="#CDBB98" />
    </g>
  );
};

// Puente de barcas. `roto` 0..1: el centro se abre, las tablas giran y las barcas se hunden.
export const PuenteBarcas: React.FC<{ x: number; y: number; w: number; roto?: number; n?: number }> = ({ x, y, w, roto = 0, n = 9 }) => {
  const f = useCurrentFrame();
  const paso = w / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const centro = Math.abs(i - (n - 1) / 2) / ((n - 1) / 2);
        const k = cl(roto * 1.6 - centro * 0.8);
        const lado = i < (n - 1) / 2 ? -1 : 1;
        const bx = x + i * paso + paso / 2 + lado * k * 40;
        const by = y + k * 120 + Math.sin(f / 9 + i) * 4;
        const rot = lado * k * 28;
        return (
          <g key={i} transform={`rotate(${rot} ${bx} ${by})`} opacity={1 - k * 0.7}>
            <path d={`M ${bx - paso * 0.45} ${by} Q ${bx} ${by + 46} ${bx + paso * 0.45} ${by} Z`} fill="#5A3E26" stroke="#2E1E12" strokeWidth={2} />
            <rect x={bx - paso * 0.52} y={by - 16} width={paso * 1.04} height={14} fill="#9A6A3E" stroke="#5A3E26" strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};

const Rio: React.FC<{ y: number; alto?: number }> = ({ y, alto = 260 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={`M -400 ${y} Q 300 ${y - 40} 1500 ${y + 30} L 1500 ${y + alto} Q 300 ${y + alto - 30} -400 ${y + alto} Z`} fill="#2E4A5A" />
      {Array.from({ length: 14 }, (_, i) => {
        const yy = y + 30 + (i % 7) * (alto / 8);
        const xx = ((azar(i) * 1800 + f * 1.4) % 1800) - 400;
        return <path key={i} d={`M ${xx} ${yy} q 40 -8 80 0`} stroke="#F2C27A" strokeWidth={3} fill="none" opacity={0.35} />;
      })}
    </g>
  );
};

const MurallasRoma: React.FC<{ brillo?: number }> = ({ brillo = 0 }) => (
  <g>
    <Muralla x={-200} y={1100} w={1480} h={110} torres={9} color="#8E7A62" sombra="#5A4A3A" />
    <path d="M 500 1100 L 500 1045 A 40 40 0 0 1 580 1045 L 580 1100 Z" fill="#2A2018" />
    {brillo > 0 ? <rect x={-200} y={950} width={1480} height={150} fill={HIS.oro} opacity={0.18 * brillo} style={{ mixBlendMode: "screen" }} /> : null}
  </g>
);

// ---------- 8. Junto al Tíber ----------
const Tiber: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fMur = useMomento("murallas", 0.15);
  const fSal = useMomento("salir", 0.55);
  const fTib = useMomento("Tíber", 0.75);
  const fMil = useMomento("Milvio", 0.92);
  const marcha = lerp(f, fSal - 6, duracion, 0, 1, Easing.linear);
  const tomas = crecientes([
    { f: 0, x: 540, y: 1040, z: 1.45 },
    { f: fSal, x: 540, y: 1100, z: 1.25 },
    { f: fTib, x: 540, y: 1180, z: 1.05 },
    { f: duracion, x: 540, y: 1200, z: 1.0 },
  ]);
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.5}>
        <Capa k={0.2}>
          <Cielo />
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx={760} cy={1000} r={70} fill="#FFE2A0" opacity={0.9} />
          </svg>
          <Nubes y={700} color="#5A3A5A" op={0.6} semilla={2} vel={0.2} />
        </Capa>
        <Capa k={0.4}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Colinas y={1110} color="#4A3A40" semilla={1} amp={90} />
            <MurallasRoma brillo={lerp(f, fMur, fMur + 10, 0, 1) * (1 - lerp(f, fMur + 30, fMur + 50, 0, 1))} />
          </svg>
          <Etiqueta texto="ROMA" x={540} y={900} aparece={fMur} tam={30} fondo={false} color={HIS.pergamino} />
        </Capa>
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={-400} y={1100} width={1900} height={1000} fill="#5A5038" />
          <path d={`M 560 1100 Q 520 1180 420 1260`} stroke="#8A7A58" strokeWidth={40} fill="none" />
          {Array.from({ length: 22 }, (_, i) => {
            const t = cl(marcha * 1.4 - i * 0.04);
            if (t <= 0) return null;
            const x = 540 - t * 260 + (i % 3) * 24;
            const y = 1110 + t * 180 + (i % 3) * 8;
            return <Soldado key={i} x={x} y={y} e={0.18 + t * 0.12} escudo={HIS.carmesi} color="#1E1E24" tono="#3A3A44" />;
          })}
          <Rio y={1300} alto={300} />
          <PuenteMilvio x={140} y={1330} w={420} />
          <PuenteBarcas x={620} y={1420} w={520} />
        </svg>
        <Etiqueta texto="RÍO TÍBER" x={880} y={1560} aparece={fTib} tam={28} />
        <Etiqueta texto="PUENTE MILVIO" x={350} y={1215} aparece={fMil - 4} tam={28} color={HIS.oro} />
        <Capa k={1.4}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "blur(8px)" }}>
            <path d="M -200 1900 Q 100 1700 300 1760 Q 600 1820 900 1700 L 1300 1720 L 1300 2200 L -200 2200 Z" fill="#2A2418" />
            {Array.from({ length: 30 }, (_, i) => (
              <path key={i} d={`M ${-100 + i * 45} 1820 q ${8 + azar(i) * 10} -${60 + azar(i * 2) * 60} ${20} -${90 + azar(i * 3) * 60}`} stroke="#3A3424" strokeWidth={6} fill="none" />
            ))}
          </svg>
        </Capa>
      </Camara>
      <Particulas tipo="polvo" n={20} semilla={4} />
      <Placa texto="PUENTE MILVIO · 312 D.C." aparece={fMil - 2} y={320} />
      <Etiqueta texto="Majencio sale de la ciudad" x={540} y={330} aparece={fSal} hasta={fMil - 8} tam={30} />
      <Acabado />
      <Sfx archivo="tambor" en={fSal} volumen={0.3} />
      <Sfx archivo="multitud" en={fSal + 6} volumen={0.2} />
      <Sfx archivo="agua" en={fTib} volumen={0.15} />
    </Escena>
  );
};

// ---------- 9. La visión (relato de Eusebio) ----------
const Codice: React.FC<{ x: number; y: number; autor: string; obra: string; o: number }> = ({ x, y, autor, obra, o }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 420, translate: `-50% ${(1 - o) * 40}px`, opacity: o, padding: "26px 24px", background: "linear-gradient(180deg,#EADCBE,#CDB68C)", borderRadius: 10, boxShadow: "0 18px 40px rgba(0,0,0,0.55)", border: `3px solid ${HIS.dorado}`, textAlign: "center" }}>
    <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 34, color: HIS.tinta, letterSpacing: 2 }}>{autor}</div>
    <div style={{ fontFamily: FUENTE_SERIFA, fontSize: 24, color: "#6A5236", marginTop: 8, fontStyle: "italic" }}>{obra}</div>
  </div>
);

const SiluetaEspalda: React.FC<{ x: number; y: number; e?: number; capa?: string }> = ({ x, y, e = 1, capa = "#1A1020" }) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}>
    <path d="M -120 0 Q -130 -200 -96 -300 Q -60 -360 0 -366 Q 60 -360 96 -300 Q 130 -200 120 0 Z" fill={capa} />
    <rect x={-34} y={-400} width={68} height={50} rx={20} fill="#120C10" />
    <ellipse cx={0} cy={-440} rx={50} ry={58} fill="#120C10" />
    <path d="M -52 -450 Q 0 -500 52 -450" stroke="#2A1E22" strokeWidth={6} fill="none" />
  </g>
);

const Vision: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fLac = useMomento("Lactancio", 0.1);
  const fEus = useMomento("Eusebio", 0.16);
  const fTar = useMomento("tarde", 0.3);
  const fCruz = useMomento("cruz", 0.48);
  const fGri = useMomento("griego", 0.6);
  const fLat = useMomento("latín", 0.75);
  const fVen = useMomento("vencerás", 0.92);
  const oCod = lerp(f, fLac - 4, fLac + 10, 0, 1) * (1 - lerp(f, fTar - 2, fTar + 10, 0, 1));
  const pCruz = lerp(f, fCruz - 2, fCruz + 26, 0, 1, Easing.inOut(Easing.cubic));
  const resplandor = lerp(f, fCruz + 10, fCruz + 40, 0, 1);
  const tomas = crecientes([
    { f: 0, x: 540, y: 960, z: 1.0 },
    { f: fTar, x: 540, y: 980, z: 1.0 },
    { f: fCruz, x: 540, y: 880, z: 1.08 },
    { f: duracion, x: 540, y: 840, z: 1.15 },
  ]);
  const cy = 700;
  const sx = 540;
  const sy = 860;
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.4}>
        <Capa k={0.15}>
          <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg, #1C1A3A 0%, #4A2F5A 30%, #C0704E 52%, #F2B46A 58%, #3A2E2A 60%)" }} />
          <Estrellas n={40} alto={600} op={0.6} />
        </Capa>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <radialGradient id="vision-sol" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#FFF4D0" stopOpacity={1} />
              <stop offset="0.3" stopColor="#FFD58A" stopOpacity={0.7} />
              <stop offset="1" stopColor="#FFB060" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={sx} cy={sy} r={260 + resplandor * 200} fill="url(#vision-sol)" opacity={0.75 + resplandor * 0.25} />
          <circle cx={sx} cy={sy} r={70} fill="#FFF2C8" />
        </svg>
        <Rayos x={sx} y={sy} n={12} apertura={360} largo={1200} fuerza={0.6 + resplandor * 1.4} angulo={-90} />
        <Lienzo>
          <HiloDorado d={`M ${sx} ${cy + 130} L ${sx} ${cy - 250}`} progreso={pCruz * 1.6} grosor={11} />
          <HiloDorado d={`M ${sx - 150} ${cy - 110} L ${sx + 150} ${cy - 110}`} progreso={pCruz * 1.6 - 0.6} grosor={11} />
        </Lienzo>
        <Capa k={0.6}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Colinas y={1180} color="#2A2030" semilla={3} amp={80} />
            {Array.from({ length: 7 }, (_, i) => (
              <path key={i} d={`M ${-60 + i * 190} 1250 L ${10 + i * 190} 1150 L ${80 + i * 190} 1250 Z`} fill="#1E1620" stroke="#3A2A2E" strokeWidth={3} />
            ))}
          </svg>
        </Capa>
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={-400} y={1240} width={1900} height={900} fill="#18121A" />
          <SiluetaEspalda x={540} y={1620} e={0.9} capa="#2A1030" />
        </svg>
      </Camara>
      <Codice x={300} y={560} autor="LACTANCIO" obra="Sobre la muerte de los perseguidores" o={oCod} />
      <Codice x={780} y={820} autor="EUSEBIO DE CESAREA" obra="Vida de Constantino" o={lerp(f, fEus - 4, fEus + 10, 0, 1) * (1 - lerp(f, fTar - 2, fTar + 10, 0, 1))} />
      <Placa texto="TESTIMONIOS ANTIGUOS" aparece={fLac - 4} hasta={fTar} y={320} />
      <Placa texto="RELATO DE EUSEBIO" aparece={fCruz + 6} y={300} tam={32} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", opacity: lerp(f, fGri - 2, fGri + 12, 0, 1), fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 82, letterSpacing: 10, color: HIS.oro, textShadow: `0 0 30px ${HIS.dorado}, 0 0 60px rgba(255,200,100,0.6)` }}>ΕΝ ΤΟΥΤΩ ΝΙΚΑ</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, textAlign: "center", opacity: lerp(f, fLat - 2, fLat + 12, 0, 1), fontFamily: FUENTE_SERIFA, fontWeight: 700, fontSize: 60, letterSpacing: 6, color: HIS.pergamino, textShadow: "0 0 20px rgba(0,0,0,0.9), 0 0 30px rgba(212,175,55,0.6)" }}>IN HOC SIGNO VINCES</div>
      <Etiqueta texto="«Con este signo vencerás»" x={540} y={1170} aparece={fVen - 2} tam={36} color={HIS.oro} />
      <Particulas tipo="oro" n={30} semilla={6} opacidad={resplandor} />
      <Acabado />
      <Sfx archivo="pagina" en={fLac - 2} volumen={0.35} />
      <Sfx archivo="viento" en={fTar} volumen={0.2} />
      <Sfx archivo="coro" en={fCruz - 4} volumen={0.3} />
      <Sfx archivo="brillo" en={fCruz + 4} volumen={0.3} />
      <Sfx archivo="brillo" en={fGri} volumen={0.2} />
    </Escena>
  );
};

// ---------- 10. El sueño y los escudos ----------
const Escudos: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const fSue = useMomento("sueño", 0.08);
  const fOrd = useMomento("ordenó", 0.45);
  const fPin = useMomento("pintar", 0.55);
  const fCri = useMomento("Crismón", 0.62);
  const fJi = useMomento("Ji", 0.8);
  const fRo = useMomento("Ro", 0.86);
  const fEsc = useMomento("escudos", 0.95);
  const pSue = lerp(f, fSue, fSue + 40, 0, 1);
  const noche = 1 - lerp(f, fOrd - 6, fOrd + 6, 0, 1);
  const pPinta = lerp(f, fPin, fRo + 10, 0, 1, Easing.inOut(Easing.cubic));
  const atras = lerp(f, fEsc - 4, fEsc + 24, 0, 1, Easing.inOut(Easing.cubic));
  const c = crismon(540, 980, 190);
  const pJi = lerp(f, fJi - 2, fJi + 8, 0, 1) * (1 - atras);
  const pRo = lerp(f, fRo - 2, fRo + 8, 0, 1) * (1 - atras);
  return (
    <Escena entrada="fundido">
      {noche > 0 ? (
        <AbsoluteFill style={{ opacity: noche }}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #070B1C 0%, #14183A 55%, #1A1A28 70%)" }} />
          <Estrellas n={110} alto={1300} op={1} semilla={3} />
          <Lienzo>
            <circle cx={540} cy={640} r={240} fill={HIS.dorado} opacity={0.08 * pSue} />
            <g stroke={HIS.oro} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.75 * pSue} style={{ filter: "blur(1.5px)" }}>
              <path d={crismon(540, 640, 150).x1} />
              <path d={crismon(540, 640, 150).x2} />
              <path d={crismon(540, 640, 150).ro} />
            </g>
            {Array.from({ length: 5 }, (_, i) => (
              <path key={i} d={`M ${40 + i * 240} 1360 L ${140 + i * 240} 1180 L ${240 + i * 240} 1360 Z`} fill="#0E0E18" stroke="#2A2A3A" strokeWidth={3} />
            ))}
            <path d="M 470 1360 L 570 1150 L 670 1360 Z" fill="#3A2A1A" />
            <path d="M 545 1360 L 570 1250 L 595 1360 Z" fill="#FFB45A" opacity={0.75 + 0.2 * Math.sin(f / 4)} />
            <rect x={0} y={1360} width={1080} height={600} fill="#0A0A10" />
          </Lienzo>
          <Placa texto="EL SUEÑO · SEGÚN LACTANCIO" aparece={fSue} y={320} tam={34} />
        </AbsoluteFill>
      ) : null}
      {noche < 1 ? (
        <AbsoluteFill style={{ opacity: 1 - noche }}>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, #3A2A1E 0%, #120C08 100%)" }} />
          <AbsoluteFill style={{ transform: `scale(${1 - atras * 0.72}) translateY(${-atras * 160}px)`, transformOrigin: "540px 980px" }}>
            <Lienzo>
              <Escudo cx={540} cy={980} rx={330} ry={440} color={HIS.carmesi} borde="#C9A24A" />
              <ellipse cx={540} cy={980} rx={250} ry={340} fill="none" stroke="#5A1418" strokeWidth={6} opacity={0.6} />
              <HiloDorado d={c.x1} progreso={pPinta * 3} grosor={22} chispa />
              <HiloDorado d={c.x2} progreso={pPinta * 3 - 1} grosor={22} chispa />
              <HiloDorado d={c.ro} progreso={pPinta * 3 - 2} grosor={22} chispa />
              <g opacity={pJi}>
                <path d={c.x1} stroke="#FFFFFF" strokeWidth={34} strokeLinecap="round" opacity={0.35} />
                <path d={c.x2} stroke="#FFFFFF" strokeWidth={34} strokeLinecap="round" opacity={0.35} />
              </g>
              <path d={c.ro} stroke="#FFFFFF" strokeWidth={34} strokeLinecap="round" fill="none" opacity={0.35 * pRo} />
            </Lienzo>
          </AbsoluteFill>
          {atras > 0 ? (
            <Lienzo style={{ opacity: atras }}>
              {Array.from({ length: 3 }, (_, fila) =>
                Array.from({ length: 6 - fila }, (_, i) => {
                  const x = 120 + i * (840 / (5 - fila)) + (fila % 2) * 40;
                  return <Soldado key={`${fila}-${i}`} x={x} y={1500 + fila * 170} e={0.85 + fila * 0.25} escudo={HIS.carmesi} crismonP={1} color="#1A1A20" tono="#3A3A44" />;
                }),
              )}
            </Lienzo>
          ) : null}
          <TituloGrande destacado="Crismón" aparece={fCri - 2} y={180} tam={100} />
          <Etiqueta texto="Χ = JI" x={300} y={560} aparece={fJi - 2} hasta={fEsc - 6} tam={44} color={HIS.oro} />
          <Etiqueta texto="Ρ = RO" x={780} y={560} aparece={fRo - 2} hasta={fEsc - 6} tam={44} color={HIS.oro} />
          <Etiqueta texto="Monograma de Cristo: las dos primeras letras de ΧΡΙΣΤΟΣ" x={540} y={1300} aparece={fCri + 10} hasta={fEsc - 6} tam={26} />
        </AbsoluteFill>
      ) : null}
      <Acabado />
      <Sfx archivo="grillos" en={0} volumen={0.2} />
      <Sfx archivo="coro" en={fSue} volumen={0.22} />
      <Sfx archivo="marca" en={fPin} volumen={0.35} />
      <Sfx archivo="marca" en={fJi} volumen={0.35} />
      <Sfx archivo="marca" en={fRo} volumen={0.35} />
      <Sfx archivo="brillo" en={fRo + 6} volumen={0.2} />
      <Sfx archivo="tambor" en={fEsc} volumen={0.3} />
    </Escena>
  );
};

// ---------- 11. La carga de caballería ----------
const Carga: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fCab = useMomento("caballería", 0.35);
  const fDes = useMomento("destrozó", 0.6);
  const avance = lerp(f, 0, duracion, 0, 1, Easing.linear);
  const rompe = lerp(f, fDes, fDes + 16, 0, 1, Easing.out(Easing.cubic));
  const tomas = crecientes([
    { f: 0, x: 500, y: 1000, z: 1.1 },
    { f: fDes, x: 600, y: 990, z: 1.18 },
    { f: duracion, x: 660, y: 1000, z: 1.12 },
  ]);
  const tiembla = f > fDes && f < fDes + 20 ? Math.sin(f * 2.1) * 8 : 0;
  return (
    <Escena entrada="latigo" n={7}>
      <AbsoluteFill style={{ transform: `translate(${tiembla}px, ${tiembla * 0.4}px)` }}>
        <Camara tomas={tomas} vaiven={1.2}>
          <Capa k={0.15}>
            <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg, #3A2A3A 0%, #A0603E 45%, #D9955A 55%, #5A4A38 56%)" }} />
            <Nubes y={760} color="#4A3040" op={0.7} semilla={6} vel={1.2} />
          </Capa>
          <Capa k={0.5}>
            <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <Colinas y={1080} color="#4A3A30" semilla={7} amp={50} />
              <rect x={-400} y={1070} width={1900} height={1000} fill="#6A5A40" />
              {Array.from({ length: 16 }, (_, i) => {
                const k = cl(rompe * 1.4 - Math.abs(i - 9) * 0.06);
                return (
                  <g key={i} transform={`translate(${k * (i - 9) * 18} ${-k * 30}) rotate(${k * (i % 2 ? 22 : -18)} ${300 + i * 60} 1220)`} opacity={1 - k * 0.85}>
                    <Soldado x={300 + i * 60} y={1220} e={0.4} escudo={HIS.carmesi} color="#1E1E24" tono="#3A3A44" />
                  </g>
                );
              })}
            </svg>
          </Capa>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {[0, 1, 2, 3].map((i) => (
              <Jinete key={i} x={-300 + avance * 1300 + i * 170 - (i % 2) * 60} y={1400 + (i % 2) * 70} e={0.75 + (i % 2) * 0.1} fase={f / 14 + i * 0.3} crismonP={1} escudo={HIS.purpura} capa={HIS.carmesi} />
            ))}
          </svg>
          <Capa k={1.5}>
            <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", filter: "blur(9px)" }}>
              <Jinete x={-500 + avance * 2100} y={1980} e={1.7} fase={f / 12} silueta />
              <path d="M -400 1950 Q 200 1880 700 1940 Q 1100 1990 1500 1930 L 1500 2300 L -400 2300 Z" fill="#2A2018" />
            </svg>
          </Capa>
        </Camara>
      </AbsoluteFill>
      <Particulas tipo="polvo" n={60} semilla={11} opacidad={0.9} />
      <Particulas tipo="ceniza" n={30} semilla={12} opacidad={0.7} />
      <Placa texto="CABALLERÍA DE CONSTANTINO" aparece={fCab - 4} y={320} tam={34} />
      <Acabado />
      <Sfx archivo="galope" en={0} volumen={0.45} />
      <Sfx archivo="galope" en={60} volumen={0.4} />
      <Sfx archivo="choque" en={fDes} volumen={0.4} />
      <Sfx archivo="choque" en={fDes + 7} volumen={0.3} />
    </Escena>
  );
};

// ---------- 12. El puente de barcas ----------
const Puente: React.FC<PropsEscena> = () => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const fHui = useMomento("huir", 0.1);
  const fCol = useMomento("colapsó", 0.38);
  const fAho = useMomento("ahogado", 0.72);
  const roto = lerp(f, fCol - 4, fCol + 30, 0, 1, Easing.in(Easing.quad));
  const cascoY = lerp(f, fAho - 10, duracion, 1330, 1640, Easing.inOut(Easing.cubic));
  const oscuro = lerp(f, fAho - 10, fAho + 30, 0, 1);
  const tomas = crecientes([
    { f: 0, x: 540, y: 1150, z: 1.0 },
    { f: fCol, x: 560, y: 1200, z: 1.15 },
    { f: fAho, x: 560, y: 1380, z: 1.35 },
    { f: duracion, x: 560, y: 1440, z: 1.42 },
  ]);
  const huyen = lerp(f, fHui - 8, fCol + 6, 0, 1, Easing.linear);
  return (
    <Escena entrada="fundido">
      <Camara tomas={tomas} vaiven={0.6}>
        <Capa k={0.2}>
          <Cielo hora={0.7} />
        </Capa>
        <Capa k={0.45}>
          <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Colinas y={1140} color="#2A2230" semilla={4} amp={70} />
          </svg>
        </Capa>
        <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={-400} y={1130} width={1900} height={140} fill="#3A3028" />
          <Rio y={1230} alto={700} />
          <PuenteBarcas x={-100} y={1300} w={1280} roto={roto} n={11} />
          {Array.from({ length: 9 }, (_, i) => {
            const t = cl(huyen * 1.3 - i * 0.07);
            const x = -80 + t * 760 + (i % 2) * 30;
            const cae = cl(roto * 1.5 - Math.abs(x - 540) / 600);
            return t > 0 ? (
              <g key={i} opacity={(1 - cae) * (t < 1 ? 1 : 0)}>
                <Soldado x={x} y={1290 + cae * 60} e={0.36} escudo={HIS.carmesi} color="#1A1A20" tono="#33333D" />
              </g>
            ) : null;
          })}
          {roto > 0.2
            ? Array.from({ length: 8 }, (_, i) => {
                const k = ((f - fCol + i * 3) % 24) / 24;
                const x = 380 + i * 50;
                return <ellipse key={i} cx={x} cy={1320 - k * 70} rx={14 + k * 30} ry={8 + k * 10} fill="#D8E4EA" opacity={(1 - k) * 0.7 * (1 - oscuro * 0.6)} />;
              })
            : null}
          {f > fAho - 12 ? (
            <g>
              <path d={`M 520 ${cascoY} Q 520 ${cascoY - 70} 570 ${cascoY - 72} Q 620 ${cascoY - 70} 620 ${cascoY} Z`} fill="#C9973F" stroke="#7A5A1E" strokeWidth={4} />
              <path d={`M 540 ${cascoY - 66} Q 570 ${cascoY - 120} 600 ${cascoY - 66}`} stroke={HIS.purpura} strokeWidth={14} fill="none" />
              {Array.from({ length: 6 }, (_, i) => {
                const k = ((f + i * 9) % 50) / 50;
                return <circle key={i} cx={560 + Math.sin(i * 2 + f / 8) * 30} cy={cascoY - 90 - k * 260} r={5 + azar(i) * 6} fill="none" stroke="#D8E4EA" strokeWidth={2} opacity={1 - k} />;
              })}
            </g>
          ) : null}
        </svg>
        <AbsoluteFill style={{ width: 1080, height: 1920, background: "linear-gradient(180deg, rgba(10,16,30,0) 60%, rgba(10,16,30,0.85) 85%)", opacity: oscuro }} />
      </Camara>
      <Placa texto="28 DE OCTUBRE DE 312" aparece={4} y={320} hasta={fAho} />
      <Etiqueta texto="Puente de barcas" x={540} y={420} aparece={fCol - 6} hasta={fAho - 4} tam={32} />
      <Placa texto="MAJENCIO MUERE EN EL TÍBER" aparece={fAho + 4} y={320} tam={34} color={HIS.carmesiClaro} />
      <Acabado />
      <Sfx archivo="multitud" en={fHui} volumen={0.25} />
      <Sfx archivo="madera" en={fCol} volumen={0.45} />
      <Sfx archivo="tabla" en={fCol + 6} volumen={0.4} />
      <Sfx archivo="agua" en={fCol + 4} volumen={0.4} />
      <Sfx archivo="tension" en={fAho - 6} volumen={0.25} />
    </Escena>
  );
};

export const ESCENAS_CONSTANTINO_2 = {
  "constantino/alpes": Alpes,
  "constantino/tiber": Tiber,
  "constantino/vision": Vision,
  "constantino/escudos": Escudos,
  "constantino/carga": Carga,
  "constantino/puente": Puente,
};
export { Cielo, Colinas, Rio };
