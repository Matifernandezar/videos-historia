// Plato Lógico · «¿Qué pasa en el cuerpo durante la eutanasia médica?» — VERSIÓN 2 (retención)
// Objetos gigantes, texto cinético, golpes de cámara, destellos, placas de paso y barra de progreso.
// Mismo audio y mismos tiempos que la versión 1. Sin agujas, jeringas ni dosis.
import React from "react";
import { AbsoluteFill, Easing, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import type { EscenaAnimada } from "../../video/tipos";
import { FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { useEscena } from "../../video/contexto";
import { Sfx, useMomento, useResorte } from "../comun";
import {
  C,
  Candado,
  Cerebro,
  Cruz,
  IconoHabla,
  IconoPersona,
  IconoPlato,
  IconoReloj,
  IconoSorpresa,
  NODOS,
  Particulas,
  Pastilla,
  Tilde,
  Torso,
  Traza,
  cl,
  fase,
  frac,
  latido,
  lin,
  miles,
  proximoLatido,
  useT,
} from "./piezas";
import {
  Camara,
  CorazonGrande,
  Cronometro,
  Destello,
  Estallido,
  Franjas,
  Lienzo,
  Medidor,
  Ondas,
  PlacaPaso,
  PulmonesGrandes,
  Rayos,
  TextoGolpe,
  rnd,
  usoBarrido,
} from "./fx";

type Esc = React.FC<{ escena: EscenaAnimada }>;

const useReloj = () => {
  const { fps } = useVideoConfig();
  const { inicio } = useEscena();
  return { seg: (fr: number) => (fr + inicio) / fps, frameDe: (s: number) => Math.round(s * fps - inicio) };
};
const corNormal = (s: number) => latido(frac(s));
const AZUL_ROC = "#5AB8FF";

// Ícono en línea dentro de un texto gigante.
const EnLinea: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ display: "inline-flex", verticalAlign: "middle", marginRight: 16, transform: "translateY(-8%)" }}>{children}</span>
);

// Pegatina inclinada (dato corto sobre la imagen).
const Pegatina: React.FC<{ children: React.ReactNode; x: number; y: number; aparece: number; color: string; tam?: number; rot?: number; hasta?: number; tinta?: string }> = ({
  children,
  x,
  y,
  aparece,
  color,
  tam = 64,
  rot = -6,
  hasta = 1e9,
  tinta = C.oscuro,
}) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 10, stiffness: 240, mass: 0.6 });
  const sal = lin(f, hasta, hasta + 7);
  if (f < aparece || sal >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${(2 - e) * (1 - 0.2 * sal)})`,
        opacity: Math.min(1, e * 2) * (1 - sal),
        padding: `${tam * 0.18}px ${tam * 0.42}px`,
        borderRadius: tam * 0.28,
        background: color,
        color: tinta,
        fontFamily: FUENTE_TITULO,
        fontWeight: 900,
        fontSize: tam,
        whiteSpace: "nowrap",
        boxShadow: `0 14px 0 rgba(0,0,0,0.35), 0 0 50px ${color}99`,
        display: "flex",
        alignItems: "center",
        gap: tam * 0.22,
        lineHeight: 1,
      }}
    >
      {children}
    </div>
  );
};

// Fichas 1·2·3 (regla de oro).
const FICHAS = [
  { n: 1, txt: "CONFORT", col: C.celeste },
  { n: 2, txt: "COMA", col: C.violeta },
  { n: 3, txt: "BLOQUEO", col: C.coral },
];
const Fichas: React.FC<{ y: number; aparece: number[]; hecho?: number; activa?: number; orden?: number }> = ({ y, aparece, hecho = 0, activa = -1, orden = 1e9 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {FICHAS.map((fi, i) => {
        const e = lin(f, aparece[i], aparece[i] + 10, 0, 1, Easing.out(Easing.back(2.2)));
        if (e <= 0) return null;
        const cx = 210 + i * 330;
        const listo = i < hecho;
        const brilla = i === activa ? 1 : f >= orden ? lin(f, orden + i * 7, orden + 5 + i * 7) * (1 - lin(f, orden + 10 + i * 7, orden + 18 + i * 7)) : 0;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx - 145,
              top: y,
              width: 290,
              height: 300,
              borderRadius: 40,
              background: listo ? `linear-gradient(160deg, ${C.lima}, #5E8F12)` : `linear-gradient(160deg, ${fi.col}, ${fi.col}88)`,
              boxShadow: `0 18px 0 rgba(0,0,0,0.35), 0 0 ${40 + 80 * brilla}px ${fi.col}${brilla > 0.2 ? "" : "66"}`,
              transform: `scale(${e * (1 + 0.1 * brilla)}) rotate(${(1 - e) * -20}deg)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: i === activa ? "6px solid #fff" : "none",
            }}
          >
            <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 200, lineHeight: 0.9, color: C.oscuro }}>{listo ? <Tilde tam={190} color={C.oscuro} /> : fi.n}</div>
            <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 42, color: C.oscuro, letterSpacing: 2 }}>{fi.txt}</div>
          </div>
        );
      })}
    </>
  );
};

// =====================================================================
// 1. GANCHO
// =====================================================================
const Gancho: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const { seg, frameDe } = useReloj();
  const fApaga = useMomento("apaga", 0.33);
  const fPero = useMomento("pero", 0.42);
  const fReal = useMomento("realidad", 0.44);
  const fImp = useMomento("impactante", 0.6);
  const fTuCor = useMomento("tu corazon", 0.69);
  const fLat = useMomento("latiendo", 0.77);
  const fMin = useMomento("minutos", 0.84);
  const fDej = useMomento("dejaste", 0.91);
  // fase A: el corazón "se apaga" (titila) y el sello MITO lo vuelve a encender
  const apagado = f < fApaga ? 0 : f < fPero ? (f < fApaga + 14 ? (Math.floor((f - fApaga) / 3) % 2 === 0 ? 0.85 : 0.15) : 0.85) : 1 - lin(f, fPero + 2, fPero + 10);
  const v = cl(latido(frac(t)));
  const bar = usoBarrido(f, fReal);
  // fase B: pantalla dividida
  const a = seg(fMin);
  const b = seg(fDej + 14);
  const resp = (s: number) => (1 - lin(s, a, b)) * 0.85 * Math.sin((2 * Math.PI * s) / 3.2);
  const pulmonOff = lin(f, fMin, fDej + 14);
  const realceCor = lin(f, fTuCor - 4, fTuCor + 8);
  return (
    <Lienzo corte={false} tinte={C.coral} pulso={{ color: C.coral, fuerza: 1 - apagado * 0.8, y: 50 }}>
      <Camara marcas={[fPero, fReal, fImp, fTuCor, fLat, fDej]} zoom={[1, 1.05]}>
        {bar.mostrarAntes ? (
          <AbsoluteFill style={bar.antes}>
            <Rayos x={540} y={930} r={620} color={C.coral} aparece={-12} opacidad={0.55 * (1 - apagado)} />
            <Ondas x={540} y={930} r0={250} color={C.coral} fasePulso={t} vivo={1 - apagado} />
            <CorazonGrande x={540} y={930} tam={560} v={v * (1 - apagado)} apagado={apagado} />
            <TextoGolpe y={238} aparece={-12} tam={46} color={C.amarillo} modo="sube">
              CASI TODOS CREEN…
            </TextoGolpe>
            <TextoGolpe y={300} aparece={-10} tam={118} modo="sube">
              ¿EL CORAZÓN
            </TextoGolpe>
            <TextoGolpe y={420} aparece={-8} tam={158} color={apagado > 0.5 ? "#7F8AA8" : C.coral} modo="sube">
              SE APAGA
            </TextoGolpe>
            <TextoGolpe y={575} aparece={-6} tam={104} modo="sube">
              AL INSTANTE?
            </TextoGolpe>
            <TextoGolpe y={820} aparece={fPero} tam={210} color={C.coral} rot={-10}>
              <EnLinea>
                <Cruz tam={170} />
              </EnLinea>
              MITO
            </TextoGolpe>
            <Estallido x={540} y={930} en={fPero + 2} colores={[C.coral, C.amarillo, "#fff"]} />
          </AbsoluteFill>
        ) : null}
        {bar.mostrarDespues ? (
          <AbsoluteFill style={bar.despues}>
            {/* mitad de arriba: respiración */}
            <div style={{ position: "absolute", left: 0, top: 220, width: 1080, height: 540, background: `linear-gradient(180deg, ${C.celeste}${pulmonOff > 0.5 ? "10" : "22"}, transparent)` }} />
            <div style={{ position: "absolute", left: 0, top: 400, width: 1080, height: 240, opacity: 0.85 }}>
              <Traza w={1108} h={240} t={t} valor={resp} color={C.celeste} ventana={5} rejilla={false} grosor={7} />
            </div>
            <PulmonesGrandes x={540} y={540} tam={410} aire={cl(0.5 + 0.5 * resp(t))} apagado={pulmonOff} />
            <div style={{ position: "absolute", left: 50, top: 236, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 54, color: C.celeste, letterSpacing: 4 }}>RESPIRACIÓN</div>
            {/* divisoria */}
            <div style={{ position: "absolute", left: 0, top: 770, width: 1080, height: 6, background: `linear-gradient(90deg, ${C.celeste}, ${C.amarillo}, ${C.coral})`, boxShadow: `0 0 24px ${C.amarillo}` }} />
            {/* mitad de abajo: corazón */}
            <div style={{ position: "absolute", left: 0, top: 776, width: 1080, height: 560, background: `linear-gradient(0deg, transparent, ${C.coral}${realceCor > 0.5 ? "33" : "18"})` }} />
            <div style={{ position: "absolute", left: 0, top: 950, width: 1080, height: 240, opacity: 0.9 }}>
              <Traza w={1108} h={240} t={t} valor={corNormal} color={C.coral} ventana={4} rejilla={false} grosor={7} />
            </div>
            <Ondas x={540} y={1060} r0={190} color={C.coral} fasePulso={t} alcance={220} vivo={0.6 + 0.4 * realceCor} />
            <CorazonGrande x={540} y={1065} tam={400 + 60 * realceCor} v={v} />
            <div style={{ position: "absolute", left: 50, top: 790, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 54, color: C.coral, letterSpacing: 4 }}>CORAZÓN</div>
            <TextoGolpe y={690} aparece={fReal + 2} hasta={fTuCor - 4} tam={110} color={C.amarillo}>
              LA REALIDAD:
            </TextoGolpe>
            <TextoGolpe y={1215} aparece={fLat - 2} tam={104} color={C.coral}>
              SIGUE LATIENDO
            </TextoGolpe>
            <Pegatina x={850} y={880} aparece={fMin} color={C.amarillo} tam={66} rot={8}>
              5–20 MIN
            </Pegatina>
            <Pegatina x={540} y={470} aparece={fDej + 2} color={C.celeste} tam={92} rot={-5}>
              PAUSA <Tilde tam={80} color={C.oscuro} />
            </Pegatina>
          </AbsoluteFill>
        ) : null}
      </Camara>
      <Destello marcas={[fPero]} color={C.coral} />
      <Destello marcas={[fImp]} fuerza={0.7} />
      <Sfx archivo="tension" en={0} volumen={0.18} />
      <Sfx archivo="monitor" en={frameDe(proximoLatido(seg(0)))} volumen={0.1} />
      <Sfx archivo="apagar" en={fApaga} volumen={0.3} />
      <Sfx archivo="tambor" en={fPero} volumen={0.35} />
      <Sfx archivo="marca" en={fPero} volumen={0.3} />
      <Sfx archivo="whoosh" en={fReal - 4} volumen={0.35} />
      <Sfx archivo="brillo" en={fImp} volumen={0.12} />
      <Sfx archivo="monitor" en={frameDe(proximoLatido(seg(fTuCor)))} volumen={0.1} />
      <Sfx archivo="cuenta" en={fMin} volumen={0.25} />
      <Sfx archivo="apagar" en={fDej} volumen={0.22} />
    </Lienzo>
  );
};

// =====================================================================
// 2. LA PREGUNTA + REGLA DE ORO
// =====================================================================
const Pregunta: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const fPor = useMomento("por que", 0.1);
  const fPers = useMomento("persona", 0.15);
  const fAsf = useMomento("asfixia", 0.26);
  const fPan = useMomento("panico", 0.33);
  const fDep = useMomento("depende", 0.47);
  const fRegla = useMomento("regla", 0.57);
  const fTres = useMomento("tres", 0.67);
  const fOrden = useMomento("orden", 0.84);
  const bar = usoBarrido(f, fDep);
  const brillo = frac((f - fRegla) / 40);
  return (
    <Lienzo tinte={C.amarillo}>
      <Camara marcas={[fAsf, fPan, fDep, fTres, fOrden]} zoom={[1, 1.05]}>
        {bar.mostrarAntes ? (
          <AbsoluteFill style={bar.antes}>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 330,
                textAlign: "center",
                fontFamily: FUENTE_TITULO,
                fontWeight: 900,
                fontSize: 1150,
                lineHeight: 1,
                color: C.celeste,
                opacity: 0.12,
                transform: `perspective(1600px) rotateY(${t * 50}deg)`,
              }}
            >
              ?
            </div>
            <TextoGolpe y={300} aparece={fPor - 6} tam={92} modo="sube">
              ¿Y POR QUÉ
            </TextoGolpe>
            <TextoGolpe y={400} aparece={fPers - 4} tam={92} modo="sube">
              NO SIENTE
            </TextoGolpe>
            <TextoGolpe y={530} aparece={fAsf - 2} tam={210} color={C.celeste}>
              ASFIXIA
            </TextoGolpe>
            <TextoGolpe y={780} aparece={fPan - 2} tam={176} color={C.coral} rot={-4}>
              NI PÁNICO?
            </TextoGolpe>
          </AbsoluteFill>
        ) : null}
        {bar.mostrarDespues ? (
          <AbsoluteFill style={bar.despues}>
            <Rayos x={540} y={440} r={560} color={C.amarillo} aparece={fRegla} opacidad={0.7} />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 380,
                textAlign: "center",
                fontFamily: FUENTE_TITULO,
                fontWeight: 900,
                fontSize: 124,
                lineHeight: 1,
                backgroundImage: `linear-gradient(100deg, #E9A62A 0%, #FFE58A ${brillo * 100 - 10}%, #FFFFFF ${brillo * 100}%, #FFE58A ${brillo * 100 + 10}%, #E9A62A 100%)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                filter: "drop-shadow(0 8px 0 rgba(0,0,0,0.4)) drop-shadow(0 0 30px rgba(255,211,77,0.6))",
                opacity: lin(f, fRegla - 2, fRegla + 6),
                transform: `scale(${0.6 + 0.4 * lin(f, fRegla - 2, fRegla + 8, 0, 1, Easing.out(Easing.back(2)))})`,
              }}
            >
              REGLA DE ORO
            </div>
            <Fichas y={570} aparece={[fTres - 6, fTres, fTres + 6]} orden={fOrden} />
            {f >= fOrden
              ? [0, 1].map((i) => (
                  <svg key={i} width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                    <path d={`M ${355 + i * 330} 720 l 40 0`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={lin(f, fOrden + i * 6, fOrden + 6 + i * 6)} />
                    <path d={`M ${385 + i * 330} 700 l 20 20 l -20 20`} stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={lin(f, fOrden + i * 6, fOrden + 6 + i * 6)} />
                  </svg>
                ))
              : null}
            <TextoGolpe y={940} aparece={fOrden} tam={140} color={C.amarillo}>
              EL ORDEN
            </TextoGolpe>
            <TextoGolpe y={1085} aparece={fOrden + 6} tam={104}>
              LO ES TODO
            </TextoGolpe>
          </AbsoluteFill>
        ) : null}
        {/* pregunta que queda abierta hasta el final */}
        <Pegatina x={540} y={262} aparece={fDep + 2} color={C.amarillo} tam={44} rot={-2}>
          ¿Cómo es que <span style={{ color: "#C8102E" }}>NO</span> se siente asfixia? ↓
        </Pegatina>
      </Camara>
      <Destello marcas={[fAsf]} color={C.celeste} fuerza={0.6} />
      <Destello marcas={[fOrden]} color={C.amarillo} fuerza={0.6} />
      <Sfx archivo="whoosh" en={0} volumen={0.3} />
      <Sfx archivo="tambor" en={fAsf} volumen={0.3} />
      <Sfx archivo="tambor" en={fPan} volumen={0.3} />
      <Sfx archivo="whoosh" en={fDep - 4} volumen={0.3} />
      <Sfx archivo="brillo" en={fRegla} volumen={0.14} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} archivo="cuenta" en={fTres - 6 + i * 6} volumen={0.3} />
      ))}
      <Sfx archivo="marca" en={fOrden} volumen={0.3} />
    </Lienzo>
  );
};

// =====================================================================
// 3. PASO 1 · confort previo
// =====================================================================
const Vena: React.FC<{ t: number; f: number; ardor: number; hielo: number }> = ({ t, f, ardor, hielo }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <defs>
      <linearGradient id="vena-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7A1F44" />
        <stop offset="0.5" stopColor="#3B0C26" />
        <stop offset="1" stopColor="#7A1F44" />
      </linearGradient>
    </defs>
    <g transform="translate(540 800) rotate(-22)">
      <rect x={-950} y={-110} width={1900} height={220} rx={110} fill="#FF6B81" opacity={0.12} />
      <rect x={-950} y={-92} width={1900} height={184} rx={92} fill="url(#vena-g)" stroke="#FF8DA0" strokeOpacity={0.7} strokeWidth={6} />
      {Array.from({ length: 26 }, (_, i) => {
        const x = -950 + frac(i / 26 + t * 0.22) * 1900;
        const y = (rnd(i + 40) - 0.5) * 100;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rnd(i) * 60 - 30})`}>
            <ellipse rx={38} ry={22} fill="#FF5E7A" />
            <ellipse rx={18} ry={9} fill="#B3133D" />
          </g>
        );
      })}
      <rect x={-380} y={-92} width={760} height={184} rx={92} fill={C.naranja} opacity={0.55 * ardor * (1 - hielo)} style={{ filter: `drop-shadow(0 0 ${40 * ardor}px ${C.naranja})` }} />
      {Array.from({ length: 8 }, (_, k) => {
        const x = -330 + k * 95;
        const viva = ardor * (hielo * 1900 - 950 > x ? 0 : 1);
        if (viva <= 0.02) return null;
        const fl = 0.75 + 0.25 * Math.sin(f * 0.9 + k * 1.7);
        return (
          <g key={k} transform={`translate(${x} -92) scale(${1.3 * viva * fl})`}>
            <path d="M 0 -70 C 30 -30 44 0 28 34 C 18 52 -18 52 -28 34 C -42 6 -20 -24 0 -70 Z" fill={C.naranja} />
            <path d="M 0 -20 C 14 0 18 16 10 32 C 5 42 -8 42 -12 32 C -16 18 -8 4 0 -20 Z" fill={C.amarillo} />
          </g>
        );
      })}
      {hielo > 0 ? (
        <>
          <rect x={-950} y={-104} width={1900 * hielo} height={208} rx={104} fill={C.celeste} opacity={0.28} />
          <rect x={-950 + 1900 * hielo - 16} y={-120} width={16} height={240} rx={8} fill="#E6FBFF" opacity={hielo < 1 ? 0.95 : 0} style={{ filter: `drop-shadow(0 0 20px ${C.celeste})` }} />
        </>
      ) : null}
    </g>
  </svg>
);

const Paso1: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const fSed = useMomento("sedante", 0.24);
  const fAns = useMomento("ansiedad", 0.36);
  const fAne = useMomento("anestesico", 0.44);
  const fArd = useMomento("ardor", 0.68);
  const fVena = useMomento("vena", 0.74);
  const fCada = useMomento("cada", 0.86);
  const fDiez = useMomento("diez", 0.88);
  const b1 = usoBarrido(f, fAne);
  const b2 = usoBarrido(f, fCada - 6);
  const calma = lin(f, fAns, fAns + 20, 0, 1, Easing.out(Easing.back(1.6)));
  const valor = 0.9 + 0.05 * Math.sin(f * 0.9) * (1 - calma) - 0.8 * calma;
  const ardor = lin(f, fArd - 2, fArd + 6);
  const hielo = lin(f, fVena, fVena + 22, 0, 1, Easing.inOut(Easing.cubic));
  const fM = Math.max(26, fSed - 6);
  return (
    <Lienzo tinte={C.celeste}>
      <Camara marcas={[fSed, fAns + 6, fAne, fArd, fVena + 10, fCada, fDiez]} zoom={[1, 1.04]}>
        {b1.mostrarAntes ? (
          <AbsoluteFill style={b1.antes}>
            <Rayos x={540} y={900} r={560} color={C.lima} aparece={fAns + 8} opacidad={0.6} />
            <TextoGolpe y={320} aparece={fM} tam={150} color={C.celeste}>
              SEDANTE
            </TextoGolpe>
            <TextoGolpe y={480} aparece={fM + 4} tam={56} modo="sube">
              midazolam
            </TextoGolpe>
            {f >= fM ? (
              <div style={{ position: "absolute", inset: 0, opacity: lin(f, fM, fM + 8), transform: `scale(${0.8 + 0.2 * lin(f, fM, fM + 10)})`, transformOrigin: "540px 900px" }}>
                <Medidor x={540} y={980} r={400} valor={cl(valor)} etiqueta={calma > 0.5 ? "CALMA" : "ANSIEDAD"} />
              </div>
            ) : null}
          </AbsoluteFill>
        ) : null}
        {b1.mostrarDespues && b2.mostrarAntes ? (
          <AbsoluteFill style={f >= fCada - 12 ? b2.antes : b1.despues}>
            <Vena t={t} f={f} ardor={ardor} hielo={hielo} />
            <TextoGolpe y={300} aparece={fAne} tam={104} color={C.lima}>
              ANESTÉSICO LOCAL
            </TextoGolpe>
            <TextoGolpe y={420} aparece={fAne + 4} tam={56} modo="sube">
              lidocaína
            </TextoGolpe>
            <TextoGolpe y={1060} aparece={fArd} hasta={fVena + 10} tam={170} color={C.naranja} rot={-4}>
              ARDOR
            </TextoGolpe>
            <TextoGolpe y={1080} aparece={fVena + 14} tam={120} color={C.lima}>
              <EnLinea>
                <Tilde tam={110} />
              </EnLinea>
              SIN ARDOR
            </TextoGolpe>
          </AbsoluteFill>
        ) : null}
        {b2.mostrarDespues ? (
          <AbsoluteFill style={b2.despues}>
            {Array.from({ length: 10 }, (_, i) => {
              const e = lin(f, fCada - 6 + i * 2, fCada + 4 + i * 2, 0, 1, Easing.out(Easing.back(2.4)));
              const elegido = i === 7;
              const marca = elegido ? lin(f, fDiez, fDiez + 8) : 0;
              const fila = Math.floor(i / 5);
              const col = i % 5;
              return (
                <div key={i} style={{ position: "absolute", left: 540 + (col - 2) * 196, top: 640 + fila * 250, transform: `translate(-50%, -50%) scale(${e * (1 + 0.35 * marca)})`, filter: marca > 0.3 ? `drop-shadow(0 0 30px ${C.naranja})` : undefined }}>
                  <IconoPersona tam={190} color={marca > 0.4 ? C.naranja : interpolateColors(f >= fDiez ? lin(f, fDiez, fDiez + 8) : 0, [0, 1], ["#9FB2D8", "#4A5677"])} />
                  {marca > 0.05 ? (
                    <div style={{ position: "absolute", left: 95, top: -70, transform: `translate(-50%, 0) scale(${marca * (0.9 + 0.1 * Math.sin(f * 0.9))})` }}>
                      <svg width={90} height={90} viewBox="-50 -50 100 100">
                        <path d="M 0 -44 C 22 -18 32 0 20 24 C 12 40 -12 40 -20 24 C -30 4 -14 -14 0 -44 Z" fill={C.naranja} />
                        <path d="M 0 -10 C 10 4 12 14 7 24 C 3 32 -6 32 -9 24 C -12 14 -6 4 0 -10 Z" fill={C.amarillo} />
                      </svg>
                    </div>
                  ) : null}
                </div>
              );
            })}
            <TextoGolpe y={300} aparece={fDiez} tam={146} color={C.naranja}>
              1 DE CADA 10
            </TextoGolpe>
            <Pastilla x={540} y={1180} aparece={fDiez + 8} color={C.lima} tam={40}>
              Evita hasta el ardor en vena (10% de casos)
            </Pastilla>
          </AbsoluteFill>
        ) : null}
      </Camara>
      <PlacaPaso n={1} titulo="CONFORT PREVIO" color={C.celeste} en={0} dur={28} />
      <Destello marcas={[fArd]} color={C.naranja} fuerza={0.6} />
      <Sfx archivo="whoosh" en={0} volumen={0.35} />
      <Sfx archivo="tambor" en={2} volumen={0.25} />
      <Sfx archivo="whoosh" en={fSed - 4} volumen={0.22} />
      <Sfx archivo="brillo" en={fAns + 6} volumen={0.12} />
      <Sfx archivo="whoosh" en={fAne - 4} volumen={0.28} />
      <Sfx archivo="llama" en={fArd} volumen={0.22} />
      <Sfx archivo="agua" en={fVena} volumen={0.18} />
      <Sfx archivo="cuenta" en={fCada - 4} volumen={0.25} />
      <Sfx archivo="marca" en={fDiez} volumen={0.3} />
    </Lienzo>
  );
};

// =====================================================================
// 4. PASO 2 · coma profundo
// =====================================================================
const Chispas: React.FC<{ f: number; actividad: number; escala: number; cx: number; cy: number }> = ({ f, actividad, escala, cx, cy }) => {
  if (actividad < 0.25) return null;
  const tick = Math.floor(f / 3);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${escala})`}>
      {Array.from({ length: 4 }, (_, k) => {
        const a = NODOS[Math.floor(rnd(tick * 7 + k) * NODOS.length)];
        const b = NODOS[Math.floor(rnd(tick * 13 + k + 3) * NODOS.length)];
        const pts = [
          a,
          [(a[0] * 2 + b[0]) / 3 + (rnd(tick + k) - 0.5) * 30, (a[1] * 2 + b[1]) / 3 + (rnd(tick + k + 9) - 0.5) * 30],
          [(a[0] + b[0] * 2) / 3 + (rnd(tick + k + 4) - 0.5) * 30, (a[1] + b[1] * 2) / 3 + (rnd(tick + k + 5) - 0.5) * 30],
          b,
        ];
        return (
          <polyline key={k} points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#E8FBFF" strokeWidth={3.5} strokeLinejoin="round" opacity={actividad * (0.5 + 0.5 * rnd(tick + k * 5))} style={{ filter: `drop-shadow(0 0 6px ${C.celeste})` }} />
        );
      })}
    </g>
  );
};

const Paso2: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const fSeg = useMomento("segundo", 0.14);
  const fGen = useMomento("general", 0.37);
  const fProp = useMomento("propofol", 0.52);
  const fUno = useMomento("uno", 0.65);
  const fDesc = useMomento("desconecta", 0.78);
  const fCort = useMomento("corteza", 0.86);
  const despues = fSeg + 26;
  const eB = useResorte(despues - 4, { damping: 15, stiffness: 110 });
  const actividad = 1 - lin(f, fDesc, fCort + 24, 0, 1, Easing.inOut(Easing.cubic));
  const ola = lin(f, fProp, fProp + 40, 0, 1, Easing.out(Easing.cubic));
  const anillo = lin(f, fUno, fUno + 46, 0, 1, Easing.inOut(Easing.cubic));
  const R = 400;
  const P = 2 * Math.PI * R;
  return (
    <Lienzo tinte={C.violeta}>
      <Camara marcas={[fGen, fProp, fUno, fDesc, fCort]} zoom={[1, 1.05]}>
        {f < fSeg + 8 ? <Fichas y={620} aparece={[-30, -30, -30]} hecho={f >= 4 ? 1 : 0} activa={1} /> : null}
        {f >= despues - 4 ? (
          <>
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              <circle cx={540} cy={820} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={22} />
              {f >= fUno ? <circle cx={540} cy={820} r={R} fill="none" stroke={C.amarillo} strokeWidth={22} strokeLinecap="round" strokeDasharray={P} strokeDashoffset={P * (1 - anillo)} transform="rotate(-90 540 820)" style={{ filter: `drop-shadow(0 0 18px ${C.amarillo})` }} /> : null}
              <g transform={`translate(540 800) scale(${2.05 * (0.7 + 0.3 * eB)})`} opacity={Math.min(1, eB * 1.5)}>
                <Cerebro actividad={actividad} t={t} trazo={4} />
              </g>
              <Chispas f={f} actividad={actividad * Math.min(1, eB)} escala={2.05} cx={540} cy={800} />
              {ola > 0 ? (
                <path
                  d={`M 0 1920 L 0 ${1400 - 900 * ola} ${Array.from({ length: 13 }, (_, i) => `L ${i * 90} ${1400 - 900 * ola + Math.sin(i * 0.9 + f * 0.25) * 28}`).join(" ")} L 1080 ${1400 - 900 * ola} L 1080 1920 Z`}
                  fill={C.violeta}
                  opacity={0.3 * (1 - 0.5 * lin(f, fProp + 40, fProp + 80))}
                  style={{ mixBlendMode: "screen" }}
                />
              ) : null}
            </svg>
            <TextoGolpe y={286} aparece={Math.max(despues, fGen)} hasta={fProp - 2} tam={96}>
              ANESTÉSICO GENERAL
            </TextoGolpe>
            <TextoGolpe y={270} aparece={fProp} hasta={fUno - 2} tam={176} color={C.violeta}>
              PROPOFOL
            </TextoGolpe>
            <TextoGolpe y={270} aparece={fUno} hasta={fCort - 2} tam={176} color={C.amarillo}>
              1–2 MIN
            </TextoGolpe>
            <TextoGolpe y={290} aparece={fCort} tam={110} color="#C9BEFF">
              CORTEZA: OFF
            </TextoGolpe>
            <Pegatina x={540} y={1250} aparece={fCort + 6} color={C.violeta} tam={60} rot={-3} tinta="#fff">
              COMA PROFUNDO
            </Pegatina>
          </>
        ) : null}
      </Camara>
      <PlacaPaso n={2} titulo="COMA PROFUNDO" color={C.violeta} en={fSeg} dur={28} />
      <Destello marcas={[fProp]} color={C.violeta} fuerza={0.7} />
      <Sfx archivo="cuenta" en={4} volumen={0.25} />
      <Sfx archivo="whoosh" en={fSeg} volumen={0.35} />
      <Sfx archivo="tambor" en={fSeg + 2} volumen={0.25} />
      <Sfx archivo="expansion" en={fProp} volumen={0.3} />
      <Sfx archivo="cuenta" en={fUno} volumen={0.25} />
      <Sfx archivo="apagon" en={fDesc} volumen={0.25} />
    </Lienzo>
  );
};

// =====================================================================
// 5. TEST CLÍNICO OBLIGATORIO
// =====================================================================
const PESTANAS = Array.from({ length: 11 }, (_, k) => {
  const u = 0.12 + (k / 10) * 0.76;
  const A = [-230, 0];
  const B = [0, 110];
  const D = [230, 0];
  const x = (1 - u) ** 2 * A[0] + 2 * (1 - u) * u * B[0] + u * u * D[0];
  const y = (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * B[1] + u * u * D[1];
  const tx = 2 * (1 - u) * (B[0] - A[0]) + 2 * u * (D[0] - B[0]);
  const ty = 2 * (1 - u) * (B[1] - A[1]) + 2 * u * (D[1] - B[1]);
  const n = Math.hypot(tx, ty);
  let nx = -ty / n;
  let ny = tx / n;
  if (ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  const largo = 54;
  return { x, y, x2: x + nx * largo + (u - 0.5) * 34, y2: y + ny * largo, cx: x + nx * largo * 0.5 + (u - 0.5) * 6, cy: y + ny * largo * 0.62 };
});

const FilaCheck: React.FC<{ y: number; aparece: number; texto: string }> = ({ y, aparece, texto }) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 12, stiffness: 200 });
  if (f < aparece) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 50,
        top: y,
        width: 980,
        height: 112,
        borderRadius: 30,
        background: "linear-gradient(90deg, rgba(10,20,46,0.96), rgba(30,60,20,0.9))",
        border: `4px solid ${C.lima}`,
        boxShadow: `0 12px 0 rgba(0,0,0,0.35), 0 0 36px ${C.lima}55`,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "0 28px",
        opacity: Math.min(1, e * 1.6),
        transform: `translateX(${(1 - e) * 300}px) scale(${0.8 + 0.2 * e})`,
      }}
    >
      <span style={{ flex: 1, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 50, color: C.tinta }}>{texto}</span>
      <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 70, color: C.coral }}>NO</span>
      <Tilde tam={78} progreso={lin(f, aparece + 4, aparece + 14)} />
    </div>
  );
};

const Test: Esc = () => {
  const f = useCurrentFrame();
  const fAt = useMomento("atencion", 0.06);
  const fNad = useMomento("nadie", 0.22);
  const fVerb = useMomento("verbal", 0.64);
  const fRefl = useMomento("reflejo", 0.78);
  const fPest = useMomento("pestanas", 0.88);
  const eO = useResorte(0, { damping: 16, stiffness: 100 });
  const pl = lin(f, fRefl - 8, fRefl + 34, 0, 1, Easing.inOut(Easing.sin));
  const plx = 440 - 760 * pl;
  const ply = 160 + 12 * Math.sin(pl * Math.PI * 3);
  const plo = lin(f, fRefl - 8, fRefl - 2) * (1 - lin(f, fRefl + 30, fRefl + 40));
  return (
    <Lienzo tinte={C.amarillo}>
      <Franjas y={196} aparece={fAt - 4} />
      <Camara marcas={[fAt, fNad, fVerb, fPest]} zoom={[1.02, 1.1]} origen="540px 760px">
        <div style={{ position: "absolute", inset: 0, transform: `scale(${0.6 + 0.4 * eO})`, transformOrigin: "540px 760px", opacity: Math.min(1, eO * 1.6) }}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <defs>
              <radialGradient id="ojo2-luz" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor={C.celeste} stopOpacity={0.3} />
                <stop offset="1" stopColor={C.celeste} stopOpacity={0} />
              </radialGradient>
            </defs>
            <g transform="translate(540 720) scale(1.95)">
              <ellipse rx={300} ry={220} fill="url(#ojo2-luz)" />
              <path d="M -220 -170 Q 0 -250 220 -170" fill="none" stroke="#DCE8FF" strokeWidth={18} strokeLinecap="round" opacity={0.85} />
              <path d="M -230 0 Q 0 -150 230 0 Q 0 110 -230 0 Z" fill="rgba(140,170,230,0.22)" />
              <path d="M -205 -40 Q 0 -160 205 -40" fill="none" stroke={C.celeste} strokeWidth={5} strokeOpacity={0.6} strokeLinecap="round" />
              <path d="M -230 0 Q 0 110 230 0" fill="none" stroke={C.celeste} strokeWidth={12} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${C.celeste})` }} />
              {PESTANAS.map((p, i) => (
                <path key={i} d={`M ${p.x} ${p.y} Q ${p.cx} ${p.cy} ${p.x2} ${p.y2}`} fill="none" stroke="#F0FAFF" strokeWidth={7} strokeLinecap="round" />
              ))}
              {plo > 0 ? (
                <g transform={`translate(${plx} ${ply}) rotate(-14)`} opacity={plo}>
                  <path d="M 0 0 C 40 -34 170 -44 250 -10 C 170 14 40 22 0 0 Z" fill="#FFFFFF" opacity={0.95} />
                  <path d="M -20 4 L 250 -10" stroke="#9FB2D8" strokeWidth={4} strokeLinecap="round" />
                  {Array.from({ length: 9 }, (_, k) => (
                    <path key={k} d={`M ${30 + k * 24} ${-2 - k * 0.5} l 14 ${-16 + k} M ${30 + k * 24} ${-2 - k * 0.5} l 14 ${14 - k}`} stroke="#C9D6EE" strokeWidth={2.2} />
                  ))}
                </g>
              ) : null}
            </g>
          </svg>
        </div>
        <TextoGolpe y={300} aparece={fAt} hasta={fNad - 2} tam={150} color={C.amarillo}>
          ¡ATENCIÓN!
        </TextoGolpe>
        <TextoGolpe y={300} aparece={fNad} tam={110} color={C.coral}>
          <EnLinea>
            <Candado tam={100} color={C.coral} />
          </EnLinea>
          NADIE AVANZA
        </TextoGolpe>
        <Pegatina x={300} y={530} aparece={fVerb - 10} hasta={fRefl - 6} color="#fff" tam={50} rot={-6}>
          <IconoHabla tam={50} color={C.oscuro} /> ¿Me escucha?
        </Pegatina>
        <FilaCheck y={1010} aparece={fVerb} texto="RESPUESTA VERBAL" />
        <FilaCheck y={1146} aparece={fPest - 2} texto="REFLEJO PESTAÑAS" />
      </Camara>
      <Franjas y={1290} aparece={fAt - 2} dir={-1} />
      <Destello marcas={[fAt]} color={C.amarillo} fuerza={0.6} />
      <Sfx archivo="tension" en={0} volumen={0.15} />
      <Sfx archivo="tambor" en={fAt} volumen={0.35} />
      <Sfx archivo="cuenta" en={fNad} volumen={0.35} />
      <Sfx archivo="marca" en={fVerb} volumen={0.3} />
      <Sfx archivo="tela" en={fRefl - 6} volumen={0.3} />
      <Sfx archivo="marca" en={fPest - 2} volumen={0.3} />
    </Lienzo>
  );
};

// =====================================================================
// 6. PASO 3 · bloqueo neuromuscular
// =====================================================================
const Paso3: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const { seg } = useReloj();
  const fConf = useMomento("confirmado", 0.12);
  const fTer = useMomento("tercer", 0.2);
  const fBloq = useMomento("bloqueador", 0.29);
  const fRel = useMomento("relaja", 0.4);
  const fMus = useMomento("musculos", 0.47);
  const fDia = useMomento("diafragma", 0.57);
  const fCer = useMomento("cerebro", 0.65);
  const fPerc = useMomento("percibe", 0.7);
  const fResp = useMomento("respiracion", 0.8);
  const fDet = useMomento("detiene", 0.84);
  const fAh = useMomento("ahogo", 0.95);
  const despues = fTer + 26;
  const abre = lin(f, fConf, fConf + 10, 0, 1, Easing.out(Easing.back(2)));
  const temblor = f < fConf ? Math.sin(f * 1.7) * 6 : 0;
  const eT = useResorte(despues - 4, { damping: 16, stiffness: 100 });
  const r0 = seg(fDia);
  const r1 = seg(fDet + 12);
  const amp = (s: number) => 1 - lin(s, r0, r1);
  const respira = amp(t) * (0.5 + 0.5 * Math.sin((2 * Math.PI * t) / 3.4));
  const musculos = f < fRel ? 0.75 + 0.25 * Math.sin(f * 0.5) : 1 - lin(f, fRel, fMus + 24);
  const z = lin(f, fDia - 4, fDia + 12, 0, 1, Easing.inOut(Easing.cubic)) * (1 - lin(f, fCer - 2, fCer + 12, 0, 1, Easing.inOut(Easing.cubic)));
  const S = 1.42 + 0.7 * z;
  const ty = 860 + (820 - 150 * 2.12 - 860) * z;
  const velo = lin(f, fCer - 2, fCer + 8) * (1 - lin(f, fResp - 4, fResp + 6));
  const eCer = useResorte(fCer - 2, { damping: 14 });
  const respTr = (s: number) => amp(s) * 0.85 * Math.sin((2 * Math.PI * s) / 3.4);
  return (
    <Lienzo tinte={C.coral}>
      <Camara marcas={[fConf, fBloq, fMus, fDia, fPerc, fDet, fAh]} zoom={[1, 1.04]}>
        {f < despues ? (
          <AbsoluteFill style={{ opacity: 1 - lin(f, fTer - 2, fTer + 4) }}>
            <Rayos x={540} y={820} r={600} color={C.lima} aparece={fConf} opacidad={0.8} />
            <div style={{ position: "absolute", left: 540 + temblor, top: 820, transform: "translate(-50%, -50%)", filter: `drop-shadow(0 0 ${50 * abre}px ${C.lima})` }}>
              <Candado tam={400} abierto={abre} color={abre > 0.5 ? C.lima : C.amarillo} />
            </div>
            <Estallido x={540} y={740} en={fConf} colores={[C.lima, "#fff", C.amarillo]} n={44} radio={520} />
            <TextoGolpe y={300} aparece={-8} hasta={fConf - 2} tam={96} modo="sube">
              ¿COMA PROFUNDO?
            </TextoGolpe>
            <TextoGolpe y={290} aparece={fConf} tam={118} color={C.lima}>
              <EnLinea>
                <Tilde tam={104} />
              </EnLinea>
              CONFIRMADO
            </TextoGolpe>
          </AbsoluteFill>
        ) : null}
        {f >= despues - 4 ? (
          <AbsoluteFill style={{ opacity: Math.min(1, eT * 1.5) }}>
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              <g transform={`translate(540 ${ty}) scale(${S * (0.85 + 0.15 * eT)})`}>
                <Torso respira={respira} latidoV={cl(latido(frac(t)))} musculos={musculos} resaltaDiafragma={lin(f, fDia - 4, fDia + 8)} t={t} />
                <Particulas f={f} desde={fBloq} color={AZUL_ROC} n={90} />
              </g>
            </svg>
            {velo > 0 ? (
              <AbsoluteFill style={{ background: `rgba(4,9,23,${0.78 * velo})` }}>
                <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", opacity: velo }}>
                  <g transform={`translate(540 700) scale(${1.5 * (0.7 + 0.3 * eCer)})`}>
                    <Cerebro actividad={0} t={t} trazo={4} />
                  </g>
                </svg>
              </AbsoluteFill>
            ) : null}
            {f >= fResp - 4 ? (
              <div style={{ position: "absolute", left: 0, top: 1040, width: 1080, height: 230, opacity: lin(f, fResp - 4, fResp + 4), background: "linear-gradient(180deg, transparent, rgba(77,212,236,0.14), transparent)" }}>
                <Traza w={1108} h={230} t={t} valor={respTr} color={C.celeste} ventana={4} rejilla={false} grosor={8} />
              </div>
            ) : null}
            <TextoGolpe y={280} aparece={Math.max(despues, fBloq)} hasta={fMus - 2} tam={150} color={AZUL_ROC}>
              ROCURONIO
            </TextoGolpe>
            <TextoGolpe y={290} aparece={fMus} hasta={fDia - 2} tam={104} color={C.violeta}>
              MÚSCULOS: OFF
            </TextoGolpe>
            <TextoGolpe y={280} aparece={fDia} hasta={fCer - 2} tam={150} color={C.amarillo}>
              DIAFRAGMA
            </TextoGolpe>
            <TextoGolpe y={290} aparece={fCer} hasta={fResp - 4} tam={104} color={C.violeta}>
              CEREBRO EN COMA
            </TextoGolpe>
            <TextoGolpe y={960} aparece={fPerc} hasta={fResp - 4} tam={230} color={C.lima}>
              0% AHOGO
            </TextoGolpe>
            <Pastilla x={540} y={1250} aparece={fPerc + 4} color={C.lima} tam={34} hasta={fResp - 4}>
              Cerebro ya en coma = 0% sensación de ahogo
            </Pastilla>
            <TextoGolpe y={290} aparece={fDet} tam={100} color={C.celeste}>
              RESPIRACIÓN: PAUSA
            </TextoGolpe>
            <Pegatina x={540} y={960} aparece={fAh} color={C.lima} tam={84} rot={-5}>
              <Tilde tam={74} color={C.oscuro} /> SIN AHOGO
            </Pegatina>
          </AbsoluteFill>
        ) : null}
      </Camara>
      <PlacaPaso n={3} titulo="BLOQUEO NEUROMUSCULAR" color={C.coral} en={fTer} dur={28} tamTitulo={70} />
      <Destello marcas={[fConf]} color={C.lima} fuerza={0.7} />
      <Destello marcas={[fPerc]} color={C.lima} fuerza={0.5} />
      <Sfx archivo="tension" en={0} volumen={0.15} />
      <Sfx archivo="cuenta" en={fConf} volumen={0.4} />
      <Sfx archivo="brillo" en={fConf + 2} volumen={0.16} />
      <Sfx archivo="whoosh" en={fTer} volumen={0.35} />
      <Sfx archivo="tambor" en={fTer + 2} volumen={0.25} />
      <Sfx archivo="lluvia" en={fBloq} volumen={0.12} />
      <Sfx archivo="apagar" en={fMus} volumen={0.2} />
      <Sfx archivo="whoosh" en={fDia - 4} volumen={0.25} />
      <Sfx archivo="marca" en={fPerc} volumen={0.3} />
      <Sfx archivo="apagar" en={fDet} volumen={0.25} />
      <Sfx archivo="brillo" en={fAh} volumen={0.14} />
    </Lienzo>
  );
};

// =====================================================================
// 7. EL SECRETO DEL CORAZÓN
// =====================================================================
const Corazon: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const { seg, frameDe } = useReloj();
  const fAct = useMomento("actua", 0.17);
  const fLat = useMomento("latido", 0.45);
  const fMin = useMomento("minutos", 0.61);
  const fDet = useMomento("detenerse", 0.74);
  const fFal = useMomento("falta", 0.85);
  const fOxi = useMomento("oxigeno", 0.9);
  const tD0 = seg(fDet);
  const tD1 = seg(fOxi + 12);
  const ph = (s: number) => fase(s, 1, 0.4, tD0, tD1);
  const cor = (s: number) => (1 - lin(s, tD0, tD1 + 0.3)) * latido(frac(ph(s)));
  const vivo = 1 - lin(f, fDet, fOxi + 14);
  const apagado = lin(f, fFal, fOxi + 18) * 0.9;
  const v = cl(cor(t));
  const escudo = lin(f, fAct + 12, fAct + 18) * (1 - lin(f, fAct + 56, fAct + 70));
  const impacto = f >= fAct + 12 && f < fAct + 52 ? 0.5 + 0.5 * Math.sin(f * 1.3) : 0;
  const oxigeno = 1 - lin(f, fLat, fOxi + 12, 0, 1, Easing.in(Easing.quad));
  const eE = useResorte(fLat - 4, { damping: 15 });
  return (
    <Lienzo tinte={C.coral} pulso={{ color: C.coral, valor: v, fuerza: 1.2, y: 46 }}>
      <Camara marcas={[fAct, fLat, fMin, fFal]} zoom={[1, 1.06]}>
        <Rayos x={540} y={780} r={640} color={C.coral} opacidad={0.5 * vivo} />
        <Ondas x={540} y={780} r0={330} color={C.coral} fasePulso={ph(t)} vivo={vivo} alcance={300} />
        <CorazonGrande x={540} y={790} tam={700} v={v} apagado={apagado} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <circle cx={540} cy={780} r={410} fill="none" stroke={C.lima} strokeWidth={10 + 8 * impacto} strokeDasharray="40 18" opacity={0.9 * escudo} style={{ filter: `drop-shadow(0 0 ${20 + 20 * impacto}px ${C.lima})` }} />
          <g transform="translate(540 0)">
            <Particulas
              f={f}
              desde={fAct}
              color={AZUL_ROC}
              n={60}
              destino={(i) => {
                const a = (i / 60) * Math.PI * 2;
                return [Math.cos(a) * 380, 780 + Math.sin(a) * 380];
              }}
              rebote={[0, 780, 418]}
            />
          </g>
        </svg>
        <TextoGolpe y={240} aparece={-8} hasta={fAct - 2} tam={86} modo="sube">
          ¿POR QUÉ <span style={{ color: C.coral }}>SIGUE</span>
        </TextoGolpe>
        <TextoGolpe y={334} aparece={-4} hasta={fAct - 2} tam={110} color={C.coral} modo="sube">
          LATIENDO?
        </TextoGolpe>
        <TextoGolpe y={236} aparece={fAct} hasta={fFal - 2} tam={70} color={AZUL_ROC}>
          EL ROCURONIO
        </TextoGolpe>
        <TextoGolpe y={312} aparece={fAct + 4} hasta={fFal - 2} tam={92} color={C.lima}>
          NO FRENA EL MIOCARDIO
        </TextoGolpe>
        <Pegatina x={300} y={470} aparece={fMin} hasta={fFal - 2} color={C.amarillo} tam={56} rot={-8}>
          <IconoReloj tam={52} color={C.oscuro} /> + UNOS MINUTOS
        </Pegatina>
        <TextoGolpe y={660} aparece={fFal} tam={220} color="#B7C4E6">
          ANOXIA
        </TextoGolpe>
        <TextoGolpe y={300} aparece={fFal + 2} tam={84} color={C.tinta}>
          FALTA DE OXÍGENO
        </TextoGolpe>
        {f >= fLat - 4 ? (
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, eE * 1.5), transform: `translateY(${(1 - eE) * 160}px)` }}>
            <div style={{ position: "absolute", left: 0, top: 1150, width: 1080, height: 170, background: "linear-gradient(180deg, transparent, rgba(255,94,122,0.14), transparent)" }}>
              <Traza w={1108} h={170} t={t} valor={cor} color={C.coral} ventana={4} rejilla={false} grosor={7} />
            </div>
            <div style={{ position: "absolute", left: 960, top: 520, width: 56, height: 560, borderRadius: 28, background: "rgba(255,255,255,0.08)", border: "3px solid rgba(255,255,255,0.25)", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: `${100 * oxigeno}%`, background: interpolateColors(oxigeno, [0, 0.5, 1], [C.coral, C.amarillo, C.celeste]), boxShadow: `0 0 24px ${C.celeste}` }} />
            </div>
            <div style={{ position: "absolute", left: 988, top: 1110, transform: "translate(-50%, 0)", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 30, color: C.suave, letterSpacing: 2 }}>O2</div>
          </div>
        ) : null}
      </Camara>
      <Destello marcas={[fAct + 12]} color={C.lima} fuerza={0.5} />
      <Sfx archivo="tension" en={0} volumen={0.15} />
      <Sfx archivo="monitor" en={frameDe(proximoLatido(seg(0)))} volumen={0.1} />
      <Sfx archivo="lluvia" en={fAct} volumen={0.12} />
      <Sfx archivo="marca" en={fAct + 12} volumen={0.3} />
      <Sfx archivo="monitor" en={frameDe(proximoLatido(seg(fLat)))} volumen={0.1} />
      <Sfx archivo="cuenta" en={fMin} volumen={0.22} />
      <Sfx archivo="apagon" en={fFal} volumen={0.3} />
    </Lienzo>
  );
};

// =====================================================================
// 8. DATO CLÍNICO · 3.557 casos (cada punto, un caso)
// =====================================================================
const COLS = 61;
const ROWS = 59;
const TOTAL = 3557;
const COMPLICADOS = (() => {
  const s = new Set<number>();
  let k = 1;
  while (s.size < 41) {
    s.add(Math.floor(rnd(k * 3.3) * TOTAL));
    k++;
  }
  return s;
})();

const Dato: Esc = () => {
  const f = useCurrentFrame();
  const fEst = useMomento("estudio", 0.08);
  const fTres = useMomento("tres", 0.28);
  const fCasos = useMomento("casos", 0.4);
  const fMed = useMomento("mediana", 0.68);
  const fNue = useMomento("nueve", 0.83);
  const n = lin(f, fTres - 6, fCasos + 6, 0, TOTAL, Easing.out(Easing.cubic));
  const rojos = f >= fCasos + 8;
  const atenua = lin(f, fMed - 4, fMed + 8);
  const eR = useResorte(fMed - 2, { damping: 13 });
  const minutos = lin(f, fMed, fNue + 8, 0, 9, Easing.out(Easing.quad));
  const dx = 940 / COLS;
  const dy = 650 / ROWS;
  return (
    <Lienzo tinte={C.lima}>
      <Camara marcas={[fCasos, fMed, fNue]} zoom={[1, 1.05]}>
        <Pastilla x={540} y={236} aparece={fEst} color={C.suave} tam={32}>
          ESTUDIO CLÍNICO · CMAJ Open · 2022 · Canadá
        </Pastilla>
        <TextoGolpe y={290} aparece={Math.max(0, fTres - 8)} tam={196} modo="zoom">
          {miles(n)}
        </TextoGolpe>
        <TextoGolpe y={490} aparece={Math.max(0, fTres - 4)} tam={58} color={C.lima} modo="sube">
          CASOS ANALIZADOS
        </TextoGolpe>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - 0.8 * atenua }}>
          {Array.from({ length: TOTAL }, (_, i) => {
            if (i >= n) return null;
            const c = i % COLS;
            const r = Math.floor(i / COLS);
            const rojo = rojos && COMPLICADOS.has(i);
            return <circle key={i} cx={70 + dx * (c + 0.5)} cy={590 + dy * (r + 0.5)} r={rojo ? 7 : 4.2} fill={rojo ? C.coral : C.lima} opacity={rojo ? 1 : 0.85} />;
          })}
        </svg>
        <Pastilla x={540} y={1280} aparece={fCasos + 8} color={C.lima} tam={42}>
          98,8% sin complicaciones
        </Pastilla>
        {f >= fMed - 2 ? <Cronometro x={540} y={900} r={300} valor={minutos} maximo={9} color={C.amarillo} texto={`${Math.floor(minutos + 0.0001)}`} sub="MIN · MEDIANA" e={eR} /> : null}
        <Estallido x={540} y={900} en={fNue + 6} colores={[C.amarillo, C.lima, "#fff"]} />
      </Camara>
      <Destello marcas={[fNue + 6]} color={C.amarillo} fuerza={0.5} />
      {Array.from({ length: 8 }, (_, k) => (
        <Sfx key={k} archivo="cuenta" en={fTres - 6 + k * 3} volumen={0.14} />
      ))}
      <Sfx archivo="brillo" en={fCasos + 8} volumen={0.12} />
      <Sfx archivo="whoosh" en={fMed - 4} volumen={0.3} />
      <Sfx archivo="tambor" en={fNue + 6} volumen={0.3} />
    </Lienzo>
  );
};

// =====================================================================
// 9. ENCUESTA
// =====================================================================
const CerebroIcono: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="-180 -160 360 340" style={{ flexShrink: 0 }}>
    <path d="M -150 20 C -170 -60 -110 -130 -30 -130 C 20 -150 90 -130 120 -90 C 170 -70 175 0 150 40 C 140 80 90 95 50 85 C 30 110 -10 110 -30 90 C -80 100 -140 80 -150 20 Z" fill="#FF9EC4" stroke="#FFD6E7" strokeWidth={10} />
    <path d="M -115 -55 C -85 -78 -62 -38 -30 -60 M -20 -100 C 2 -72 30 -102 62 -82 M -132 12 C -100 -10 -80 30 -48 10 M 70 -42 C 100 -62 120 -22 140 -2 M -62 52 C -32 30 0 72 32 50 M 30 4 C 52 -16 88 16 112 6" fill="none" stroke="#C2457A" strokeWidth={12} strokeLinecap="round" />
  </svg>
);

const IconoEncuesta: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 40 40" style={{ flexShrink: 0 }}>
    <rect x={4} y={20} width={8} height={16} rx={2} fill="#fff" />
    <rect x={16} y={8} width={8} height={28} rx={2} fill={C.amarillo} />
    <rect x={28} y={14} width={8} height={22} rx={2} fill="#fff" />
  </svg>
);

const BotonGrande: React.FC<{ y: number; aparece: number; toque: number; color: string; icono: React.ReactNode; texto: string }> = ({ y, aparece, toque, color, icono, texto }) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 9, stiffness: 200, mass: 0.7 });
  if (f < aparece) return null;
  const pres = f >= toque ? Math.max(0, 1 - Math.abs(f - toque - 3) / 5) : 0;
  const activo = f >= toque + 2;
  const onda = lin(f, toque, toque + 24);
  const late = 1 + 0.025 * Math.sin(f * 0.35 + y);
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: y,
        width: 960,
        height: 236,
        borderRadius: 60,
        background: activo ? `linear-gradient(135deg, ${color}, ${color}99)` : `linear-gradient(135deg, ${color}44, rgba(10,20,46,0.95))`,
        border: `6px solid ${color}`,
        boxShadow: `0 18px 0 rgba(0,0,0,0.35), 0 0 ${activo ? 80 : 34}px ${color}99`,
        transform: `scale(${(0.3 + 0.7 * e) * (1 - 0.07 * pres) * late})`,
        opacity: Math.min(1, e * 1.6),
        display: "flex",
        alignItems: "center",
        gap: 34,
        padding: "0 50px",
        overflow: "hidden",
      }}
    >
      <div style={{ transform: `rotate(${Math.sin(f * 0.3 + y) * 8}deg) scale(${1 + 0.06 * Math.sin(f * 0.5)})` }}>{icono}</div>
      <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 92, color: activo ? C.oscuro : C.tinta, letterSpacing: 1 }}>{texto}</span>
      {f >= toque && onda < 1 ? <div style={{ position: "absolute", left: 760, top: 118, width: 900 * onda, height: 900 * onda, borderRadius: 999, transform: "translate(-50%, -50%)", background: "#ffffff55", opacity: 1 - onda }} /> : null}
    </div>
  );
};

const Encuesta: Esc = () => {
  const f = useCurrentFrame();
  const fFren = useMomento("frenar", 0.27);
  const fCom = useMomento("comenta", 0.44);
  const fNo = useMomento("no lo sabia", 0.52);
  const fSi = useMomento("o si", 0.77);
  const fCon = useMomento("conocias", 0.86);
  const sub = lin(f, fFren, fFren + 14, 0, 1, Easing.out(Easing.cubic));
  const p1 = lin(f, fNo - 12, fNo, 0, 1, Easing.inOut(Easing.cubic));
  const p2 = lin(f, fSi - 12, fSi, 0, 1, Easing.inOut(Easing.cubic));
  const dedoX = 900 + (800 - 900) * p1;
  const dedoY = 1250 + (778 - 1250) * p1 + (1058 - 778) * p2;
  const pulso = (f >= fNo && f < fNo + 6) || (f >= fSi && f < fSi + 6);
  return (
    <Lienzo tinte={C.coral}>
      <Camara marcas={[fCom, fNo, fSi, fCon]} zoom={[1, 1.04]}>
        <Pegatina x={540} y={250} aparece={0} color={C.coral} tam={44} rot={-2} tinta="#fff">
          <IconoEncuesta tam={44} /> ENCUESTA
        </Pegatina>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 320,
            textAlign: "center",
            fontFamily: FUENTE_TITULO,
            fontWeight: 900,
            fontSize: 76,
            lineHeight: 1.06,
            color: C.tinta,
            WebkitTextStroke: "4px #050A1A",
            paintOrder: "stroke fill",
            opacity: lin(f, 0, 8),
            transform: `translateY(${(1 - lin(f, 0, 12, 0, 1, Easing.out(Easing.cubic))) * 50}px)`,
          }}
        >
          ¿SABÍAS QUE EL CORAZÓN <span style={{ color: C.coral }}>SIGUE LATIENDO</span> DESPUÉS DE{" "}
          <span style={{ color: C.amarillo, backgroundImage: `linear-gradient(${C.amarillo}, ${C.amarillo})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 100%", backgroundSize: `${100 * sub}% 9px`, paddingBottom: 6 }}>FRENAR EL AIRE</span>?
        </div>
        <BotonGrande y={660} aparece={fCom} toque={fNo} color={C.coral} icono={<IconoSorpresa tam={160} />} texto="NO LO SABÍA" />
        <BotonGrande y={940} aparece={fCom + 5} toque={fSi} color={C.celeste} icono={<CerebroIcono tam={160} />} texto="YA LO SABÍA" />
        <Estallido x={800} y={778} en={fNo + 2} colores={[C.coral, C.amarillo, "#fff"]} n={30} radio={360} />
        <Estallido x={800} y={1058} en={fSi + 2} colores={[C.celeste, "#FF9EC4", "#fff"]} n={30} radio={360} />
        {f >= fNo - 12 ? (
          <div style={{ position: "absolute", left: dedoX, top: dedoY, transform: `translate(-50%, -50%) scale(${pulso ? 0.78 : 1})` }}>
            <div style={{ width: 80, height: 80, borderRadius: 999, background: "rgba(255,255,255,0.9)", boxShadow: "0 0 0 14px rgba(255,255,255,0.2), 0 12px 26px rgba(0,0,0,0.5)" }} />
          </div>
        ) : null}
        <Pegatina x={540} y={1250} aparece={fCon} color={C.lima} tam={58} rot={-3}>
          <IconoHabla tam={58} color={C.oscuro} /> COMENTÁ CON RESPETO ↓
        </Pegatina>
      </Camara>
      <Sfx archivo="whoosh" en={0} volumen={0.3} />
      <Sfx archivo="cuenta" en={fCom} volumen={0.3} />
      <Sfx archivo="cuenta" en={fCom + 5} volumen={0.3} />
      <Sfx archivo="aplauso" en={fNo + 2} volumen={0.12} />
      <Sfx archivo="marca" en={fNo} volumen={0.3} />
      <Sfx archivo="marca" en={fSi} volumen={0.3} />
      <Sfx archivo="brillo" en={fCon} volumen={0.14} />
    </Lienzo>
  );
};

// =====================================================================
// 10. PLACA FINAL
// =====================================================================
const RedIcono: React.FC<{ red: "fb" | "ig" | "yt"; tam: number }> = ({ red, tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
    <defs>
      <linearGradient id={`ig2-${red}`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#F58529" />
        <stop offset="0.5" stopColor="#DD2A7B" />
        <stop offset="1" stopColor="#8134AF" />
      </linearGradient>
    </defs>
    {red === "fb" ? (
      <>
        <rect width={64} height={64} rx={16} fill="#1877F2" />
        <path d="M 36 54 L 36 36 L 43 36 L 44 28 L 36 28 L 36 23 C 36 20.5 37 19 40 19 L 44 19 L 44 12 C 42 11.6 39.5 11.4 37 11.4 C 31 11.4 28 15 28 21 L 28 28 L 21 28 L 21 36 L 28 36 L 28 54 Z" fill="#fff" />
      </>
    ) : red === "ig" ? (
      <>
        <rect width={64} height={64} rx={16} fill={`url(#ig2-${red})`} />
        <rect x={14} y={14} width={36} height={36} rx={11} fill="none" stroke="#fff" strokeWidth={4.5} />
        <circle cx={32} cy={32} r={8.5} fill="none" stroke="#fff" strokeWidth={4.5} />
        <circle cx={43} cy={21} r={2.8} fill="#fff" />
      </>
    ) : (
      <>
        <rect width={64} height={64} rx={16} fill="#FF0033" />
        <path d="M 26 20 L 44 32 L 26 44 Z" fill="#fff" />
      </>
    )}
  </svg>
);

const Cierre: Esc = () => {
  const f = useCurrentFrame();
  const eL = useResorte(0, { damping: 10, stiffness: 130 });
  const eT = useResorte(6, { damping: 13 });
  const redes: { red: "fb" | "ig" | "yt"; nombre: string; usuario: string }[] = [
    { red: "fb", nombre: "Facebook", usuario: "plato logico" },
    { red: "ig", nombre: "Instagram", usuario: "plato.logico" },
    { red: "yt", nombre: "YouTube", usuario: "@platologico" },
  ];
  const late = 1 + 0.05 * Math.max(0, Math.sin(f * 0.35));
  return (
    <Lienzo logo={false} tinte={C.lima}>
      <Rayos x={540} y={520} r={620} color={C.lima} opacidad={0.7} />
      <div style={{ position: "absolute", left: 540, top: 520, transform: `translate(-50%, -50%) scale(${eL}) rotate(${(1 - eL) * -140}deg)`, filter: `drop-shadow(0 0 40px ${C.lima})` }}>
        <IconoPlato tam={260} />
      </div>
      <Estallido x={540} y={520} en={2} colores={[C.lima, C.turquesa, "#fff", C.amarillo]} n={40} radio={520} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 690, textAlign: "center", opacity: Math.min(1, eT * 1.5), transform: `translateY(${(1 - eT) * 40}px)` }}>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 124, color: C.tinta, lineHeight: 1, WebkitTextStroke: "5px #050A1A", paintOrder: "stroke fill" }}>
          PLATO <span style={{ color: C.lima }}>LÓGICO</span>
        </div>
        <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 48, color: C.lima, marginTop: 14 }}>@platologico</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 930, display: "flex", justifyContent: "center", opacity: lin(f, 10, 18) }}>
        <div style={{ padding: "16px 60px", borderRadius: 999, background: "#FF0033", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 56, color: "#fff", letterSpacing: 4, transform: `scale(${late})`, boxShadow: "0 12px 0 rgba(0,0,0,0.35), 0 0 40px #FF003388" }}>SEGUINOS</div>
      </div>
      {redes.map((r, i) => {
        const e = lin(f, 16 + i * 5, 28 + i * 5, 0, 1, Easing.out(Easing.back(1.8)));
        return (
          <div key={r.red} style={{ position: "absolute", left: 230, top: 1070 + i * 88, display: "flex", alignItems: "center", gap: 22, opacity: cl(e * 1.5), transform: `translateX(${(1 - e) * 100}px)` }}>
            <RedIcono red={r.red} tam={68} />
            <span style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 42, color: C.tinta }}>
              {r.nombre}: <span style={{ color: C.lima }}>{r.usuario}</span>
            </span>
          </div>
        );
      })}
      <Sfx archivo="brillo" en={0} volumen={0.22} />
      <Sfx archivo="tambor" en={2} volumen={0.25} />
    </Lienzo>
  );
};

export const ESCENAS_EUTANASIA: Record<string, Esc> = {
  "eutanasia/gancho": Gancho,
  "eutanasia/pregunta": Pregunta,
  "eutanasia/paso1": Paso1,
  "eutanasia/paso2": Paso2,
  "eutanasia/test": Test,
  "eutanasia/paso3": Paso3,
  "eutanasia/corazon": Corazon,
  "eutanasia/dato": Dato,
  "eutanasia/encuesta": Encuesta,
  "eutanasia/cierre": Cierre,
};
