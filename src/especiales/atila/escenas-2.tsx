// Atila — capítulo 2: el ejército y el terror, la extorsión a Oriente y el anillo de Honoria.
import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { useEscena } from "../../video/contexto";
import { Sfx } from "../comun";
import { Camara, Capa } from "../jesus-12-30/escenarios";
import { Fig } from "../jesus-12-30/escenas";
import { tomasSeguras, useM } from "../historia/tiempo";
import { CIUDADES, MapaEuropa, NombreMapa, PuntoCiudad, proy, Zona, ZONA_OCCIDENTE } from "../historia/mapa";
import {
  Acabado,
  az,
  Brasas,
  Destello,
  Documento,
  ent,
  Etiqueta,
  Flecha,
  Fuego,
  FUENTE_TEXTO,
  FUENTE_TITULO,
  HiloDorado,
  HP,
  Humo,
  Jinete,
  Muralla,
  P,
  Placa,
  PastoAlto,
  Polvareda,
  Solido,
  useIdLimpio,
} from "../historia/piezas";
import type { PE } from "./escenas-1";

const ventana = (f: number, a: number, b: number, fundido = 8) => ent(f, a - fundido, a) * (1 - ent(f, b - fundido, b));
const xy = (p: P) => ({ x: p[0], y: p[1] });

// Cielo y estepa al atardecer (fondo común).
const Estepa: React.FC<{ desplaza: number; humo?: number }> = ({ desplaza, humo = 0 }) => (
  <>
    <div style={{ position: "absolute", left: -600, top: -400, width: 2400, height: 1700, background: "linear-gradient(180deg,#1B2436 0%,#5A4A4A 40%,#C28A4A 74%,#E8B86A 86%)" }} />
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
      <g transform={`translate(${-((desplaza * 0.2) % 1200)} 0)`}>
        {[0, 1200, 2400].map((o) => (
          <path key={o} d={`M ${o - 600} 1090 Q ${o - 300} 990 ${o} 1060 Q ${o + 300} 1000 ${o + 600} 1080 L ${o + 600} 1200 L ${o - 600} 1200 Z`} fill="#6E5A4A" opacity={0.8} />
        ))}
      </g>
      <g transform={`translate(${-((desplaza * 0.55) % 1400)} 0)`}>
        {[0, 1400, 2800].map((o) => (
          <path key={o} d={`M ${o - 700} 1160 Q ${o - 200} 1100 ${o + 200} 1150 Q ${o + 500} 1120 ${o + 700} 1160 L ${o + 700} 2400 L ${o - 700} 2400 Z`} fill="#8A6E4A" />
        ))}
      </g>
      <rect x={-600} y={1240} width={2400} height={1400} fill="#7A6040" />
    </svg>
    {humo > 0 ? <Humo x={820} y={1100} n={10} alto={900} ancho={220} op={0.5 * humo} vel={0.6} color="#4A3E3A" /> : null}
  </>
);

// Arco compuesto asimétrico (diagrama técnico). `tensa` 0→1 tira de la cuerda.
const ArcoDiagrama: React.FC<{ x: number; y: number; tensa: number; e?: number; capas: number }> = ({ x, y, tensa, e = 1, capas }) => {
  const arriba = -470; // rama superior más larga
  const abajo = 320; // rama inferior más corta
  const curva = 60 + tensa * 70;
  const cuerdaX = -40 - tensa * 230;
  const pathArco = `M 22 ${arriba} Q ${-10 + curva * 0.2} ${arriba + 40} ${curva} ${arriba * 0.55} Q ${30} ${-60} 0 0 Q ${30} 60 ${curva * 0.8} ${abajo * 0.55} Q ${-6} ${abajo - 30} 20 ${abajo}`;
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <g transform={`scale(${e})`}>
        <path d={pathArco} stroke="#5A3A1E" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d={pathArco} stroke="#C8A070" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9 * capas} />
        <path d={pathArco} stroke="#E8DCC4" strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="30 20" opacity={capas} />
        <rect x={-8} y={-40} width={30} height={80} rx={8} fill="#2E1F14" />
        <path d={`M 22 ${arriba} L ${cuerdaX} 0 L 20 ${abajo}`} stroke="#F3EAD6" strokeWidth={4} fill="none" />
      </g>
    </svg>
  );
};

// Coraza metálica (escamas) que recibe el impacto.
const Coraza: React.FC<{ x: number; y: number; golpe: number }> = ({ x, y, golpe }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <g transform={`translate(${golpe * 14} 0) rotate(${golpe * 3})`}>
      <path d="M -110 -170 Q 0 -200 110 -170 L 120 120 Q 0 160 -120 120 Z" fill="#7A7E84" stroke="#2E3034" strokeWidth={5} />
      {Array.from({ length: 7 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => <path key={`${r}${c}`} d={`M ${-100 + c * 38} ${-150 + r * 38} q 19 30 38 0`} stroke="#4A4E54" strokeWidth={3} fill="none" />),
      )}
      <path d="M -60 -190 Q 0 -160 60 -190" stroke="#2E3034" strokeWidth={8} fill="none" />
      {golpe > 0 ? <circle cx={-110} cy={-10} r={14 + 10 * golpe} fill="#2E3034" opacity={0.7} /> : null}
    </g>
  </svg>
);

const TorreAsedio: React.FC<{ x: number; y: number; e?: number }> = ({ x, y, e = 1 }) => {
  const f = useCurrentFrame();
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <g transform={`scale(${e})`}>
        <path d="M -90 -40 L -70 -520 L 70 -520 L 90 -40 Z" fill="#6E4F32" stroke="#2E1F14" strokeWidth={5} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -86 ${-60 - i * 58} L 86 ${-60 - i * 58}`} stroke="#3A2818" strokeWidth={4} />)}
        <path d="M -80 -100 L 80 -440 M 80 -100 L -80 -440" stroke="#3A2818" strokeWidth={6} />
        <rect x={-80} y={-580} width={160} height={70} fill="#8A6A48" stroke="#2E1F14" strokeWidth={4} />
        {[-60, 60].map((wx) => (
          <g key={wx} transform={`translate(${wx} -20) rotate(${f * 4})`}>
            <circle r={34} fill="#4A3018" stroke="#2E1F14" strokeWidth={5} />
            <path d="M -30 0 L 30 0 M 0 -30 L 0 30" stroke="#2E1F14" strokeWidth={4} />
          </g>
        ))}
      </g>
    </svg>
  );
};

// Máquina de lanzamiento (brazo que se tensa y dispara una piedra).
const Lanzadora: React.FC<{ x: number; y: number; brazo: number; e?: number }> = ({ x, y, brazo, e = 1 }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <g transform={`scale(${e})`}>
      <path d="M -150 0 L 150 0 L 150 -40 L -150 -40 Z" fill="#6E4F32" stroke="#2E1F14" strokeWidth={4} />
      <path d="M -40 -40 L 0 -150 L 40 -40" stroke="#5A3A22" strokeWidth={18} fill="none" />
      <g transform={`translate(0 -140) rotate(${-70 + brazo * 100})`}>
        <rect x={-10} y={-230} width={20} height={240} rx={8} fill="#8A6A48" stroke="#2E1F14" strokeWidth={4} />
        <circle cx={0} cy={-236} r={22} fill="#3A2818" />
      </g>
      {[-110, 110].map((wx) => <circle key={wx} cx={wx} cy={0} r={30} fill="#4A3018" stroke="#2E1F14" strokeWidth={4} />)}
    </g>
  </svg>
);

// ================= 4. EJÉRCITO, ARCO Y TERROR =================
const Ejercito: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tCab = useM(escena, "caballería");
  const tArco = useM(escena, "arco compuesto");
  const tPerf = useM(escena, "perforar");
  const tMetros = useM(escena, "metros");
  const tIng = useM(escena, "ingenieros");
  const tTorres = useM(escena, "torres");
  const tCron = useM(escena, "cronistas");
  const tFlag = useM(escena, "Flagellum");
  const tCast = useM(escena, "castigo");
  const tRepu = useM(escena, "reputación");
  const tRind = useM(escena, "rindieran");
  const A = ventana(f, -10, tArco - 6);
  const B = ventana(f, tArco - 6, tIng - 6);
  const Cc = ventana(f, tIng - 6, tCron - 6);
  const D = ventana(f, tCron - 6, tRepu - 4);
  const E = ventana(f, tRepu - 4, duracion + 20);
  // --- B: arco
  const tensa = ent(f, tArco + 4, tPerf - 12) * (1 - ent(f, tPerf - 10, tPerf - 7));
  const vuelo = ent(f, tPerf - 8, tPerf + 14, Easing.in(Easing.quad));
  const golpe = ent(f, tPerf + 14, tPerf + 18) * (1 - ent(f, tPerf + 24, tPerf + 40) * 0.6);
  const capas = ent(f, tArco + 2, tArco + 20);
  const fx0 = 330;
  const fx1 = 840;
  const flechaX = fx0 + (fx1 - fx0) * vuelo;
  // --- C: asedio
  const torreX = -140 + 470 * ent(f, tIng - 6, tTorres + 30, Easing.out(Easing.cubic));
  const brazo = ent(f, tIng + 6, tIng + 20) * (1 - ent(f, tIng + 22, tIng + 26, Easing.out(Easing.quad)));
  const piedra = ent(f, tIng + 22, tIng + 50, Easing.linear);
  // --- E: rendición
  const abre = ent(f, tRind - 10, tRind + 40);
  const tomasE = tomasSeguras([
    { f: tRepu - 10, x: 640, y: 1040, z: 1.0 },
    { f: tRind - 8, x: 700, y: 1040, z: 1.12 },
    { f: duracion, x: 760, y: 1060, z: 1.35 },
  ]);
  return (
    <AbsoluteFill style={{ background: HP.noche }}>
      {/* A — caballería ligera al galope */}
      {A > 0 ? (
        <AbsoluteFill style={{ opacity: A }}>
          <Camara tomas={[{ f: 0, x: 540, y: 1060, z: 1.08 }, { f: tArco, x: 560, y: 1080, z: 1.2 }]} vaiven={1.8}>
            <Estepa desplaza={f * 9} />
            <Capa k={0.8}>
              <Polvareda x={-200} y={1170} ancho={1300} op={0.5} />
              {[0, 1, 2].map((i) => <Jinete key={i} x={120 + i * 330 + Math.sin(f / 30 + i) * 20} y={1150} e={0.55} fase={i * 1.7} vel={1.1} silueta="#3A2A1E" />)}
            </Capa>
            <Capa k={1}>
              {[0, 1].map((i) => <Jinete key={i} x={260 + i * 470 + Math.sin(f / 25 + i * 2) * 26} y={1340 + i * 40} e={1.0} fase={i * 2.3} vel={1.25} />)}
              <Polvareda x={-200} y={1420} ancho={1400} op={0.7} semilla={4} />
            </Capa>
            <Capa k={1.35}>
              <div style={{ transform: `translateX(${-((f * 26) % 500)}px)` }}>
                <PastoAlto y={1660} x={-300} ancho={2200} color="#2A1E12" alto={260} semilla={8} desenfoque={6} />
              </div>
            </Capa>
          </Camara>
          <Etiqueta texto="CABALLERÍA LIGERA" x={540} y={420} aparece={tCab - 4} hasta={tArco - 10} />
        </AbsoluteFill>
      ) : null}
      {/* B — diagrama del arco compuesto asimétrico */}
      {B > 0 ? (
        <AbsoluteFill style={{ opacity: B, background: `radial-gradient(ellipse at 40% 50%, ${HP.noche2}, ${HP.noche} 75%)` }}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M 0 ${i * 80} L 1080 ${i * 80} M ${i * 80} 0 L ${i * 80} 1920`} stroke="#E8DCC4" strokeOpacity={0.05} strokeWidth={2} />)}
          </svg>
          <div style={{ position: "absolute", inset: 0, scale: String(1 + 0.04 * ent(f, tArco, tMetros + 30)) }}>
            <ArcoDiagrama x={250} y={980} tensa={tensa} capas={capas} />
            {/* rótulos técnicos */}
            {[
              { t: "MADERA FLEXIBLE", y: 640, d: 0 },
              { t: "HUESO O ASTA", y: 760, d: 6 },
              { t: "TENDÓN ANIMAL", y: 880, d: 12 },
            ].map((r) => (
              <div key={r.t} style={{ position: "absolute", left: 340, top: r.y, opacity: ent(f, tArco + 8 + r.d, tArco + 18 + r.d) * (1 - vuelo), fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 36, color: HP.pergamino, letterSpacing: 3, display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 60, height: 3, background: HP.dorado }} />
                {r.t}
              </div>
            ))}
            <div style={{ position: "absolute", left: 120, top: 480, opacity: capas * (1 - vuelo), fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 30, color: HP.dorado, letterSpacing: 3, rotate: "-90deg", transformOrigin: "0 0", translate: "0px 520px", whiteSpace: "nowrap" }}>RAMA SUPERIOR MÁS LARGA</div>
            <Etiqueta texto="ARCO COMPUESTO ASIMÉTRICO" x={540} y={330} aparece={tArco - 2} hasta={tPerf - 8} tam={40} />
            <Etiqueta texto="120 – 150 CM" x={540} y={420} aparece={tArco + 16} hasta={tPerf - 8} tam={34} color={HP.pergamino} />
            {/* regla de distancia */}
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: ent(f, tPerf - 6, tPerf + 6) }}>
              <path d={`M ${fx0} 1160 L ${fx0 + (fx1 - fx0) * vuelo} 1160`} stroke={HP.dorado} strokeWidth={4} />
              {Array.from({ length: 11 }, (_, i) => (fx0 + i * 51 <= fx0 + (fx1 - fx0) * vuelo ? <path key={i} d={`M ${fx0 + i * 51} 1146 L ${fx0 + i * 51} 1174`} stroke={HP.dorado} strokeWidth={3} /> : null))}
            </svg>
            {vuelo > 0 && vuelo < 1 ? <Flecha x={flechaX} y={980} e={1.2} /> : null}
            {vuelo >= 1 ? <Flecha x={fx1 - 50} y={980} e={1.2} ang={4} /> : null}
            <HiloDorado puntos={React.useMemo(() => [[fx0, 980], [fx1 - 40, 980]] as P[], [])} progreso={vuelo} desde={Math.max(0, vuelo - 0.5)} grosor={5} cabeza={false} />
            <Coraza x={930} y={1000} golpe={golpe} />
            <Destello x={890} y={980} en={tPerf + 14} tam={90} />
            <Etiqueta texto="+150 METROS" x={585} y={1230} aparece={tMetros - 4} hasta={tIng - 10} tam={44} />
          </div>
        </AbsoluteFill>
      ) : null}
      {/* C y E — asedio y rendición (misma ciudad) */}
      {Cc > 0 || E > 0 ? (
        <AbsoluteFill style={{ opacity: Math.max(Cc, E) }}>
          <Camara tomas={Cc > 0 ? [{ f: tIng - 10, x: 540, y: 1020, z: 1.0 }, { f: tCron, x: 600, y: 1000, z: 1.12 }] : tomasE} vaiven={0.8}>
            <Estepa desplaza={0} humo={1} />
            <Capa k={0.9}>
              <Muralla x={820} y={1250} ancho={820} alto={330} apertura={E > 0 ? abre : 0} luz={E > 0 ? abre : 0} />
              {Cc > 0 ? <Fuego x={980} y={880} e={0.6} /> : null}
            </Capa>
            <Capa k={1}>
              {Cc > 0 ? (
                <>
                  <TorreAsedio x={torreX} y={1330} e={0.85} />
                  <Lanzadora x={200} y={1460} brazo={brazo} e={0.8} />
                  {piedra > 0 && piedra < 1 ? (
                    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
                      <circle cx={200 + 560 * piedra} cy={1200 - Math.sin(piedra * Math.PI) * 420 - piedra * 40} r={16} fill="#3A3634" />
                    </svg>
                  ) : null}
                </>
              ) : (
                <>
                  {[0, 1, 2, 3].map((i) => <Jinete key={i} x={120 + i * 150} y={1420 + (i % 2) * 40} e={0.75} quieto fase={i} silueta="#22180F" />)}
                </>
              )}
              <Polvareda x={-200} y={1460} ancho={1400} op={0.45} semilla={9} />
            </Capa>
            <Capa k={1.3}>
              <PastoAlto y={1700} color="#1E160E" semilla={5} desenfoque={6} />
            </Capa>
          </Camara>
          {Cc > 0 ? (
            <>
              <Etiqueta texto="INGENIEROS ROMANOS" x={540} y={360} aparece={tIng - 2} hasta={tCron - 10} />
              <Etiqueta texto="TORRES DE ASEDIO" x={540} y={450} aparece={tTorres - 4} hasta={tCron - 10} tam={34} color={HP.pergamino} />
            </>
          ) : null}
          {E > 0 ? <Brasas x={0} y={500} ancho={1080} alto={1200} n={20} semilla={4} op={0.7} /> : null}
        </AbsoluteFill>
      ) : null}
      {/* D — los cronistas: FLAGELLUM DEI */}
      {D > 0 ? (
        <AbsoluteFill style={{ opacity: D, background: "radial-gradient(ellipse at 50% 55%, #3A2818, #120A06 70%)" }}>
          <div style={{ position: "absolute", inset: 0, scale: String(1.02 + 0.06 * ent(f, tCron, tRepu)) }}>
            <Documento x={110} y={640} w={860} h={620} lineas={["FLAGELLUM", "DEI"]} progreso={ent(f, tFlag - 6, tFlag + 26)} tam={104} rot={-2} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 1020, textAlign: "center", opacity: ent(f, tFlag + 24, tFlag + 40), fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 54, letterSpacing: 6, color: HP.bronce }}>«AZOTE DE DIOS»</div>
            <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
              {/* pluma */}
              <g transform={`translate(${260 + 560 * ent(f, tFlag - 6, tFlag + 26)} ${880 + Math.sin(f / 3) * 6}) rotate(-35)`}>
                <path d="M 0 0 Q 40 -150 20 -300 Q -20 -150 0 0 Z" fill="#EDE5D2" stroke="#9A8C74" strokeWidth={3} />
                <path d="M 0 0 L 12 -290" stroke="#9A8C74" strokeWidth={3} />
              </g>
            </svg>
            <Fuego x={880} y={560} e={0.35} />
            <svg style={{ position: "absolute", left: 856, top: 560, overflow: "visible" }} width={1} height={1}>
              <rect x={0} y={0} width={48} height={160} fill="#E8DCC4" />
            </svg>
          </div>
          <Etiqueta texto="CRONISTAS CRISTIANOS" x={540} y={400} aparece={tCron - 2} hasta={tRepu - 8} />
          <Etiqueta texto="CASTIGO DIVINO" x={540} y={1300} aparece={tCast - 4} hasta={tRepu - 8} tam={34} color={HP.bronce} />
        </AbsoluteFill>
      ) : null}
      <Acabado fuerza={0.9} calido={0.8} />
      <Sfx archivo="galope" en={0} volumen={0.45} />
      <Sfx archivo="viento" en={10} volumen={0.15} />
      <Sfx archivo="cuerda" en={tArco + 4} volumen={0.4} />
      <Sfx archivo="flecha" en={tPerf - 8} volumen={0.45} />
      <Sfx archivo="metal" en={tPerf + 14} volumen={0.45} />
      <Sfx archivo="brillo" en={tMetros - 4} volumen={0.2} />
      <Sfx archivo="madera" en={tIng + 4} volumen={0.3} />
      <Sfx archivo="piedra" en={tIng + 48} volumen={0.4} />
      <Sfx archivo="pagina" en={tCron - 6} volumen={0.35} />
      <Sfx archivo="marca" en={tFlag} volumen={0.3} />
      <Sfx archivo="tension" en={tCast - 4} volumen={0.3} />
      <Sfx archivo="madera" en={tRind - 6} volumen={0.4} />
    </AbsoluteFill>
  );
};

// ================= 5. EXTORSIÓN A ORIENTE =================
const Balanza: React.FC<{ x: number; y: number; peso: number }> = ({ x, y, peso }) => {
  const a = -14 * peso;
  const r = (g: number) => (g * Math.PI) / 180;
  const lx = -230 * Math.cos(r(a));
  const ly = -230 * Math.sin(r(a));
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <rect x={-12} y={0} width={24} height={420} fill="#8A6A1E" />
      <path d="M -110 430 L 110 430 L 80 400 L -80 400 Z" fill="#B8922A" />
      <circle cx={0} cy={0} r={18} fill="#D4AF37" />
      <path d={`M ${lx} ${ly} L ${-lx} ${-ly}`} stroke="#D4AF37" strokeWidth={14} strokeLinecap="round" />
      {[1, -1].map((s) => {
        const px = s * lx;
        const py = s * ly;
        return (
          <g key={s}>
            <path d={`M ${px} ${py} L ${px - 80} ${py + 190} M ${px} ${py} L ${px + 80} ${py + 190}`} stroke="#8A6A1E" strokeWidth={3} />
            <path d={`M ${px - 110} ${py + 190} Q ${px} ${py + 250} ${px + 110} ${py + 190} Z`} fill="#B8922A" stroke="#8A6A1E" strokeWidth={4} />
          </g>
        );
      })}
    </svg>
  );
};

const Oriente: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tEntre = useM(escena, "Entre");
  const tArras = useM(escena, "arrasar");
  const tSet = useM(escena, "setenta");
  const tBalc = useM(escena, "Balcanes");
  const tTeod = useM(escena, "Teodosio");
  const tSeis = useM(escena, "seis mil");
  const tDos = useM(escena, "dos mil cien");
  const tSete = useM(escena, "setecientos");
  const tConst = useM(escena, "atacar Constantinopla");
  const corte = tTeod - 8;
  const mapa = f < corte + 6;
  const [cx, cy] = proy(...CIUDADES.constantinopla);
  const tomas = tomasSeguras([
    { f: 0, ...xy(proy(22, 44.2)), z: 1.5 },
    { f: tArras, ...xy(proy(23.5, 43.2)), z: 1.35 },
    { f: tBalc + 10, ...xy(proy(25.5, 42.4)), z: 1.45 },
    { f: corte - 10, x: cx, y: cy, z: 2.4 },
    { f: corte + 6, x: cx, y: cy, z: 4.5 },
  ]);
  const ruta: P[] = React.useMemo(
    () => [proy(20.6, 45.0), proy(21.2, 44.6), proy(21.9, 43.32), proy(23.32, 42.7), proy(24.75, 42.15), proy(27.35, 41.4), proy(28.9, 41.05)],
    [],
  );
  const pRuta = ent(f, tEntre - 4, tBalc + 20);
  const puntos = React.useMemo(() => {
    const out: P[] = [];
    let i = 0;
    while (out.length < 72 && i < 800) {
      const lon = 20 + az(i * 3 + 1) * 7.6;
      const lat = 41.5 + az(i * 7 + 2) * 3.4;
      i++;
      if (lon > 27.4 && lat > 41.7) continue;
      if (lat > 44.6 && lon > 22.5) continue;
      out.push(proy(lon, lat));
    }
    return out.sort((a, b) => a[0] - b[0]);
  }, []);
  const pMarcas = ent(f, tArras - 4, tBalc + 16);
  // sala del trono
  const lluvia = ent(f, tSeis - 6, tSete + 20);
  const peso = ent(f, tSeis, tSete + 10);
  return (
    <AbsoluteFill style={{ background: HP.noche }}>
      {mapa ? (
        <AbsoluteFill style={{ opacity: 1 - ent(f, corte, corte + 6) }}>
          <Camara tomas={tomas} vaiven={0.5}>
            <MapaEuropa id="m-oriente" rios={["danubio"]}>
              {puntos.map(([x, y], i) => {
                const vis = pMarcas * puntos.length > i;
                return vis ? <circle key={i} cx={x} cy={y} r={7} fill={HP.bronce} stroke="#2A1A10" strokeWidth={2} opacity={0.9} /> : null;
              })}
              <PuntoCiudad lon={21.9} lat={43.32} op={ent(f, tArras, tArras + 8)} r={10} />
              <NombreMapa lon={21.9} lat={43.32} dy={-26} texto="NAISO" op={ent(f, tArras, tArras + 8)} tam={26} />
              <NombreMapa lon={23.32} lat={42.7} dy={40} texto="SÉRDICA" op={ent(f, tSet - 6, tSet + 4)} tam={26} />
              <NombreMapa lon={24.75} lat={42.15} dy={40} texto="FILIPÓPOLIS" op={ent(f, tSet, tSet + 10)} tam={26} />
              <PuntoCiudad lon={28.98} lat={41.01} op={ent(f, tBalc - 4, tBalc + 6)} color={HP.dorado} r={13} />
              <NombreMapa lon={28.98} lat={41.01} dy={-30} texto="CONSTANTINOPLA" op={ent(f, tBalc - 4, tBalc + 6)} tam={30} />
              <NombreMapa lon={24.5} lat={44.9} texto="DANUBIO" op={0.7} tam={22} color="#3E5A6E" />
            </MapaEuropa>
            {puntos.map(([x, y], i) => (pMarcas * puntos.length > i && i % 6 === 0 ? <Fuego key={i} x={x} y={y} e={0.12} semilla={i} /> : null))}
            <HiloDorado puntos={ruta} progreso={pRuta} grosor={5} />
            <Solido x={cx} y={cy} r={30} giro={f * 9} op={ent(f, corte - 20, corte - 8)} />
          </Camara>
          <Placa texto="BALCANES · CONSTANTINOPLA · 441 – 447 D.C." aparece={4} hasta={corte} y={232} />
          <Etiqueta texto="+70 CIUDADES" x={540} y={400} aparece={tSet - 2} hasta={corte - 4} tam={52} color={HP.bronce} />
        </AbsoluteFill>
      ) : null}
      {f >= corte ? (
        <AbsoluteFill style={{ opacity: ent(f, corte, corte + 6), background: "radial-gradient(ellipse at 60% 45%, #3A2440, #120A14 75%)" }}>
          <Camara tomas={tomasSeguras([{ f: corte, x: 560, y: 1000, z: 1.25 }, { f: tSeis, x: 520, y: 1040, z: 1.12 }, { f: duracion, x: 540, y: 1000, z: 1.05 }])} vaiven={0.6}>
            <Capa k={0.5}>
              <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
                {[120, 540, 960].map((x) => (
                  <g key={x}>
                    <rect x={x - 50} y={300} width={100} height={1100} fill="#4A3450" />
                    <rect x={x - 70} y={280} width={140} height={40} fill="#6A4A6E" />
                  </g>
                ))}
                <path d="M 300 820 Q 540 560 780 820 L 780 1300 L 300 1300 Z" fill="#1A1020" />
              </svg>
            </Capa>
            <Capa k={1}>
              <Balanza x={330} y={820} peso={peso} />
              <Fig quien="teodosio" x={800} suelo={1500} ancho={430} sentado espejo giro={-0.4} mirada={[-0.5, 0.1]} cejas={{ y: 4, rot: 8 * ent(f, tSeis, tSeis + 20) }} boca={{ curva: -4 }} semilla={4} />
              {Array.from({ length: 26 }, (_, i) => {
                const nace = tSeis - 6 + i * 4;
                const t = (f - nace) / 26;
                if (t < 0 || lluvia <= 0) return null;
                const caida = Math.min(1, t);
                const px = 100 + az(i) * 40 - 20 + Math.sin(i) * 30;
                const destino = 1030 + 14 * 14 * peso * 0.55 - (i % 5) * 8;
                return <Solido key={i} x={px} y={300 + (destino - 300) * caida * caida} r={22} giro={f * 12 + i * 40} rot={i * 20} />;
              })}
            </Capa>
          </Camara>
          <Etiqueta texto="TEODOSIO II · EMPERADOR DE ORIENTE" x={540} y={300} aparece={corte + 4} hasta={tSeis - 6} tam={34} color={HP.pergamino} />
          <Etiqueta texto="RESCATE: 6.000 LIBRAS DE ORO" x={540} y={300} aparece={tSeis} hasta={duracion + 20} tam={40} />
          <Etiqueta texto="+ 2.100 LIBRAS POR AÑO" x={540} y={390} aparece={tDos} hasta={duracion + 20} tam={40} />
          <Etiqueta texto="≈ 700 KG DE ORO ANUALES" x={540} y={475} aparece={tSete} hasta={duracion + 20} tam={34} color={HP.pergamino} />
          <Etiqueta texto="PARA NO ATACAR CONSTANTINOPLA" x={540} y={1210} aparece={tConst - 2} hasta={duracion + 20} tam={32} color={HP.bronce} />
        </AbsoluteFill>
      ) : null}
      <Acabado fuerza={0.9} calido={0.5} />
      <Sfx archivo="tambor" en={tEntre - 4} volumen={0.35} />
      <Sfx archivo="fuego" en={tArras} volumen={0.3} />
      <Sfx archivo="marca" en={tSet} volumen={0.3} />
      <Sfx archivo="brillo" en={tBalc} volumen={0.25} />
      <Sfx archivo="whoosh" en={corte - 4} volumen={0.35} />
      <Sfx archivo="monedas" en={tSeis - 2} volumen={0.5} />
      <Sfx archivo="monedas" en={tDos} volumen={0.4} />
      <Sfx archivo="monedas" en={tSete} volumen={0.35} />
    </AbsoluteFill>
  );
};

// ================= 6. EL ANILLO DE HONORIA =================
const Anillo: React.FC<{ x: number; y: number; e?: number; rot?: number; brillo?: number }> = ({ x, y, e = 1, rot = 0, brillo = 0 }) => {
  const id = useIdLimpio();
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF1A8" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#7A5A16" />
        </linearGradient>
      </defs>
      <g transform={`rotate(${rot}) scale(${e})`}>
        <ellipse cx={0} cy={20} rx={70} ry={58} fill="none" stroke={`url(#${id})`} strokeWidth={18} />
        <path d="M -30 -40 L 30 -40 L 20 -16 L -20 -16 Z" fill="#B8922A" stroke="#7A5A16" strokeWidth={3} />
        <ellipse cx={0} cy={-52} rx={26} ry={20} fill="#7A1E2A" stroke="#D4AF37" strokeWidth={5} />
        <ellipse cx={-8} cy={-58} rx={8} ry={5} fill="#FFFFFF" opacity={0.6} />
        <circle cx={0} cy={-20} r={120} fill="#FFF4C4" opacity={0.12 * brillo} />
      </g>
    </svg>
  );
};

const Mano: React.FC<{ x: number; y: number; cierra: number; e?: number }> = ({ x, y, cierra, e = 1 }) => (
  <svg style={{ position: "absolute", left: x, top: y, overflow: "visible" }} width={1} height={1}>
    <g transform={`scale(${e}) rotate(-20)`}>
      <path d="M -70 80 L -80 400 L 90 400 L 80 80 Z" fill="#7A5A3C" stroke="#3A2414" strokeWidth={5} />
      <path d="M -82 70 L 92 70 L 92 110 L -82 110 Z" fill="#5A4030" />
      <path d="M -80 80 Q -96 -20 -60 -60 L 70 -60 Q 100 -20 86 80 Z" fill="#B07B57" stroke="#7A4E33" strokeWidth={5} />
      {[-48, -16, 16, 48].map((dx, i) => (
        <rect key={i} x={dx - 14} y={-150 + Math.abs(i - 1.5) * 14 + cierra * 90} width={30} height={110 - cierra * 70} rx={14} fill="#B07B57" stroke="#7A4E33" strokeWidth={4} />
      ))}
      <rect x={-112} y={-40} width={30} height={90} rx={14} fill="#B07B57" stroke="#7A4E33" strokeWidth={4} transform={`rotate(${-30 + cierra * 40} -96 40)`} />
    </g>
  </svg>
);

const Honoria: React.FC<PE> = ({ escena }) => {
  const f = useCurrentFrame();
  const { duracion } = useEscena();
  const tHon = useM(escena, "Honoria");
  const tAnillo = useM(escena, "anillo");
  const tTomo = useM(escena, "lo tomó");
  const tProp = useM(escena, "propuesta");
  const tMitad = useM(escena, "mitad");
  const tDote = useM(escena, "dote");
  const tNeg = useM(escena, "negativa");
  const tInv = useM(escena, "invadió");
  const corte = tAnillo + 18;
  const [rx, ry] = proy(...CIUDADES.ravena);
  const [hx, hy] = proy(...CIUDADES.cortehuna);
  const viaje: P[] = React.useMemo(() => [proy(12.2, 44.42), proy(14.5, 46.6), proy(17.5, 47.6), proy(20.2, 47.1)], []);
  const pViaje = ent(f, corte + 4, tTomo);
  const pos = (() => {
    const t = pViaje;
    const i = Math.min(viaje.length - 2, Math.floor(t * (viaje.length - 1)));
    const k = t * (viaje.length - 1) - i;
    return [viaje[i][0] + (viaje[i + 1][0] - viaje[i][0]) * k, viaje[i][1] + (viaje[i + 1][1] - viaje[i][1]) * k];
  })();
  const [cx1, cy1] = proy(6, 45.5);
  const tomas = tomasSeguras([
    { f: corte, x: (rx + hx) / 2, y: (ry + hy) / 2, z: 1.9 },
    { f: tTomo - 6, x: hx - 60, y: hy + 40, z: 2.0 },
    { f: tMitad - 8, x: hx - 60, y: hy + 40, z: 2.0 },
    { f: tMitad + 16, x: cx1, y: cy1, z: 0.95 },
    { f: tNeg + 10, x: cx1 + 120, y: cy1, z: 0.95 },
    { f: duracion, x: cx1 + 40, y: cy1, z: 0.9 },
  ]);
  const zona = ent(f, tMitad - 4, tMitad + 12);
  const separa = ent(f, tDote - 4, tDote + 14, Easing.out(Easing.back(1.5)));
  const mano = ent(f, tTomo - 14, tTomo + 2, Easing.out(Easing.cubic)) * (1 - ent(f, tMitad - 6, tMitad + 4));
  const cierra = ent(f, tTomo + 2, tProp + 4);
  const sello = ent(f, tNeg - 2, tNeg + 6, Easing.out(Easing.back(2.5)));
  const flechaP = ent(f, tInv - 4, tInv + 24, Easing.in(Easing.quad));
  const invasion: P[] = React.useMemo(() => [proy(20.2, 47.1), proy(15, 48.6), proy(10, 49.0), proy(6.2, 48.9), proy(3.6, 48.6)], []);
  const idc = useIdLimpio();
  // línea de corte de la "mitad": diagonal sobre el Imperio de Occidente
  const a0 = proy(8.6, 52.5);
  const a1 = proy(5.6, 35.5);
  return (
    <AbsoluteFill style={{ background: "#160A14" }}>
      {f < corte + 8 ? (
        <AbsoluteFill style={{ opacity: 1 - ent(f, corte, corte + 8), background: "radial-gradient(ellipse at 50% 50%, #4A1E3E, #160A14 72%)" }}>
          <div style={{ position: "absolute", inset: 0, scale: String(1.15 + 0.15 * ent(f, 0, corte)) }}>
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
              {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${-100 + i * 100} 1920 Q ${i * 100} 960 ${-60 + i * 100} 0`} stroke="#5A2A4E" strokeWidth={30} fill="none" opacity={0.35} />)}
            </svg>
            <Anillo x={540} y={940 - 120 * ent(f, tAnillo - 4, corte, Easing.in(Easing.quad))} e={2.4} rot={Math.sin(f / 20) * 8} brillo={1} />
            <Destello x={510} y={820} en={tHon + 4} tam={80} />
          </div>
          <Placa texto="RÁVENA · 450 D.C." aparece={2} hasta={corte} y={232} />
          <Etiqueta texto="HONORIA, HERMANA DEL EMPERADOR" x={540} y={1250} aparece={tHon - 2} hasta={corte} tam={34} color={HP.pergamino} />
        </AbsoluteFill>
      ) : null}
      {f >= corte ? (
        <AbsoluteFill style={{ opacity: ent(f, corte, corte + 8) }}>
          <Camara tomas={tomas} vaiven={0.5}>
            <MapaEuropa id="m-honoria" rios={["danubio", "rin", "po", "loira", "sena"]}>
              <defs>
                <clipPath id={`${idc}a`}>
                  <path d={`M -2000 -2000 L ${a0[0]} ${a0[1] - 2000} L ${a0[0]} ${a0[1]} L ${a1[0]} ${a1[1]} L ${a1[0]} 4000 L -2000 4000 Z`} />
                </clipPath>
                <clipPath id={`${idc}b`}>
                  <path d={`M 4000 -2000 L ${a0[0]} ${a0[1] - 2000} L ${a0[0]} ${a0[1]} L ${a1[0]} ${a1[1]} L ${a1[0]} 4000 L 4000 4000 Z`} />
                </clipPath>
              </defs>
              <g clipPath={`url(#${idc}a)`} transform={`translate(${-40 * separa} ${10 * separa})`}>
                <Zona pts={ZONA_OCCIDENTE} color={HP.dorado} op={zona} borde="#8A6A1E" />
              </g>
              <g clipPath={`url(#${idc}b)`} transform={`translate(${40 * separa} ${-10 * separa})`}>
                <Zona pts={ZONA_OCCIDENTE} color={HP.dorado} op={zona} borde="#8A6A1E" />
              </g>
              <NombreMapa lon={2.5} lat={46.5} texto="IMPERIO DE OCCIDENTE" op={zona * (1 - separa * 0.4)} tam={52} color={HP.tinta} />
              <PuntoCiudad lon={12.2} lat={44.42} op={1} color={HP.bronce} r={9} />
              <NombreMapa lon={12.2} lat={44.42} dx={-16} dy={40} ancla="end" texto="RÁVENA" op={1} tam={26} />
              <NombreMapa lon={20.2} lat={47.1} dy={-34} texto="CORTE DE ATILA" op={1 - zona} tam={24} />
            </MapaEuropa>
            <HiloDorado puntos={viaje} progreso={pViaje} grosor={5} cabeza={false} />
            {pViaje < 1 || mano > 0 ? <Anillo x={pos[0]} y={pos[1] - 20 + cierra * 30} e={0.35} rot={f * 3} brillo={1} /> : null}
            {mano > 0 ? (
              <div style={{ opacity: mano, translate: `0px ${(1 - mano) * 300}px` }}>
                <Mano x={hx + 30} y={hy + 60} cierra={cierra} e={0.42} />
              </div>
            ) : null}
            <HiloDorado puntos={[a0, a1]} progreso={ent(f, tDote - 10, tDote + 6)} grosor={7} />
            <HiloDorado puntos={invasion} progreso={flechaP} grosor={14} />
            {flechaP > 0.98 ? (
              <svg style={{ position: "absolute", left: invasion[4][0], top: invasion[4][1], overflow: "visible" }} width={1} height={1}>
                <path d="M -10 -46 L 56 0 L -10 46 Z" fill={HP.dorado} stroke="#8A6A1E" strokeWidth={4} transform="rotate(176)" />
              </svg>
            ) : null}
            {sello > 0 ? (
              <div style={{ position: "absolute", left: rx - 40, top: ry - 260, translate: "-50% -50%", scale: String(sello), rotate: "-12deg", padding: "10px 26px", border: `8px solid ${HP.bronce}`, color: HP.bronce, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 64, letterSpacing: 6, background: "rgba(232,220,196,0.85)" }}>NEGATIVA</div>
            ) : null}
          </Camara>
          <Etiqueta texto="PROPUESTA DE MATRIMONIO" x={540} y={400} aparece={tProp - 2} hasta={tMitad - 6} tam={38} />
          <Etiqueta texto="DOTE: MITAD DEL IMPERIO" x={540} y={400} aparece={tDote - 2} hasta={tNeg - 2} tam={42} />
          <Etiqueta texto="INVASIÓN DE LA GALIA" x={540} y={400} aparece={tInv + 6} hasta={duracion + 20} tam={42} color={HP.bronce} />
        </AbsoluteFill>
      ) : null}
      <Acabado fuerza={0.9} calido={0.6} />
      <Sfx archivo="brillo" en={tHon} volumen={0.3} />
      <Sfx archivo="whoosh" en={corte} volumen={0.3} />
      <Sfx archivo="brillo" en={tTomo} volumen={0.25} />
      <Sfx archivo="marca" en={tDote} volumen={0.35} />
      <Sfx archivo="tambor" en={tNeg - 2} volumen={0.5} />
      <Sfx archivo="galope" en={tInv} volumen={0.4} />
      <Sfx archivo="trompeta" en={tInv + 2} volumen={0.25} />
    </AbsoluteFill>
  );
};

export const ESCENAS_ATILA_2 = { "atila/ejercito": Ejercito, "atila/oriente": Oriente, "atila/honoria": Honoria };
