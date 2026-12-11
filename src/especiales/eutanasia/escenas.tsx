// Plato Lógico · «¿Qué pasa en el cuerpo durante la eutanasia médica?» (fisiología, sin agujas ni dosis)
// Escenas: gancho (monitor dividido) → pregunta + regla de 3 pasos → paso 1 → paso 2 → test de pestañas →
// paso 3 (diafragma) → excepción del miocardio → dato clínico → encuesta → placa final.
import React from "react";
import { AbsoluteFill, Easing, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import type { EscenaAnimada } from "../../video/tipos";
import { FUENTE_TEXTO, FUENTE_TITULO } from "../../marca/fuentes";
import { useEscena } from "../../video/contexto";
import { Sfx, useMomento, useResorte } from "../comun";
import {
  C,
  COLOR_PASO,
  CabeceraPaso,
  Candado,
  Cerebro,
  Cruz,
  Escenario,
  EtiquetaCarril,
  IconoAlerta,
  IconoEscudo,
  IconoHabla,
  IconoLlama,
  IconoOnda,
  IconoPersona,
  IconoPlato,
  IconoReloj,
  IconoSorpresa,
  Monitor,
  Panel,
  Particulas,
  Pastilla,
  Sello,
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

type Esc = React.FC<{ escena: EscenaAnimada }>;

// Segundos globales de un frame local, y frame local de un segundo global.
const useReloj = () => {
  const { fps } = useVideoConfig();
  const { inicio } = useEscena();
  return { seg: (fr: number) => (fr + inicio) / fps, frameDe: (s: number) => Math.round(s * fps - inicio) };
};

const corNormal = (s: number) => latido(frac(s));

const Titular: React.FC<{ children: React.ReactNode; y: number; tam?: number; color?: string; opacidad?: number; transform?: string }> = ({
  children,
  y,
  tam = 80,
  color = C.tinta,
  opacidad = 1,
  transform,
}) => (
  <div
    style={{
      position: "absolute",
      left: 40,
      right: 40,
      top: y,
      textAlign: "center",
      fontFamily: FUENTE_TITULO,
      fontWeight: 900,
      fontSize: tam,
      lineHeight: 1.04,
      color,
      letterSpacing: 1,
      textShadow: "0 8px 26px rgba(0,0,0,0.55)",
      opacity: opacidad,
      transform,
    }}
  >
    {children}
  </div>
);

const Chico: React.FC<{ children: React.ReactNode; y: number; color?: string; opacidad?: number; tam?: number }> = ({ children, y, color = C.suave, opacidad = 1, tam = 32 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: tam, letterSpacing: 5, color, opacity: opacidad }}>
    {children}
  </div>
);

// =====================================================================
// 1. GANCHO · HeartVsBreathHook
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
  const fResp = useMomento("respirar", 0.95);
  const a = seg(fMin);
  const b = seg(fDej + 14);
  const resp = (s: number) => (1 - lin(s, a, b)) * 0.85 * Math.sin((2 * Math.PI * s) / 3.2);

  // fase A: el mito
  const salA = lin(f, fReal, fReal + 12, 0, 1, Easing.in(Easing.cubic));
  const apagado = f < fApaga ? 1 : f < fApaga + 15 ? (Math.floor((f - fApaga) / 3) % 2 === 0 ? 0.3 : 1) : 0.45;
  // fase B: la realidad
  const eReal = useResorte(fReal + 2, { damping: 14 });
  const achica = lin(f, fTuCor - 6, fTuCor + 8, 0, 1, Easing.inOut(Easing.cubic));
  const eCor = useResorte(fTuCor, { damping: 13 });
  const eSig = useResorte(fLat - 4, { damping: 12, stiffness: 160 });
  // monitor: empuje de cámara y destello en "impactante"
  const empuje = lin(f, fReal, fTuCor, 0, 1, Easing.inOut(Easing.cubic));
  const flash = Math.max(0, 1 - Math.abs(f - fImp - 4) / 10);

  return (
    <Escenario entrada={false} tinte={C.coral}>
      {/* mito */}
      {salA < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - salA, transform: `perspective(1400px) rotateX(${-70 * salA}deg) translateY(${-80 * salA}px)`, transformOrigin: "50% 300px" }}>
          <Chico y={250}>CASI TODOS CREEN…</Chico>
          <Titular y={300} tam={82}>
            «EL CORAZÓN <span style={{ opacity: apagado, color: apagado < 1 ? "#8E9AB8" : C.tinta }}>SE APAGA AL INSTANTE»</span>
          </Titular>
          <Sello x={540} y={420} aparece={fPero} color={C.coral} rot={-8} tam={84}>
            <Cruz tam={84} /> MITO
          </Sello>
        </div>
      ) : null}
      {/* la realidad */}
      {f >= fReal + 2 ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 430 - 180 * achica,
              textAlign: "center",
              fontFamily: achica > 0.5 ? FUENTE_TEXTO : FUENTE_TITULO,
              fontWeight: achica > 0.5 ? 800 : 900,
              fontSize: 70 - 38 * achica,
              letterSpacing: 2 + 3 * achica,
              color: C.amarillo,
              opacity: Math.min(1, eReal * 1.5),
              transform: `scale(${0.7 + 0.3 * eReal})`,
              textShadow: "0 8px 26px rgba(0,0,0,0.5)",
            }}
          >
            LA REALIDAD FISIOLÓGICA
          </div>
          {f >= fTuCor ? (
            <Titular y={300} tam={92}>
              <div style={{ opacity: Math.min(1, eCor * 1.4), transform: `translateY(${(1 - eCor) * 30}px)` }}>EL CORAZÓN</div>
              <div style={{ color: C.coral, opacity: Math.min(1, eSig * 1.4), transform: `scale(${0.6 + 0.4 * eSig})` }}>SIGUE LATIENDO</div>
            </Titular>
          ) : null}
        </>
      ) : null}
      {/* monitor dividido */}
      <div style={{ position: "absolute", inset: 0, transform: `perspective(1600px) rotateX(${5 * empuje}deg) scale(${1 + 0.035 * empuje + 0.025 * flash})`, transformOrigin: "540px 920px" }}>
        <Monitor
          t={t}
          resp={resp}
          cor={corNormal}
          brillo={flash}
          etiquetaResp={
            <EtiquetaCarril aparece={fResp} color={C.celeste}>
              Respiración: PAUSA <Tilde tam={40} />
            </EtiquetaCarril>
          }
          etiquetaCor={
            <EtiquetaCarril aparece={fLat} color={C.coral}>
              Corazón: SIGUE LATIENDO 5–20 min
            </EtiquetaCarril>
          }
        />
      </div>
      <Sfx archivo="tension" en={0} volumen={0.16} />
      <Sfx archivo="monitor" en={frameDe(proximoLatido(seg(0)))} volumen={0.09} />
      <Sfx archivo="marca" en={fPero} volumen={0.35} />
      <Sfx archivo="whoosh" en={fReal} volumen={0.3} />
      <Sfx archivo="brillo" en={fImp} volumen={0.1} />
      <Sfx archivo="monitor" en={frameDe(proximoLatido(seg(fTuCor)))} volumen={0.09} />
      <Sfx archivo="apagar" en={fDej} volumen={0.22} />
    </Escenario>
  );
};

// =====================================================================
// 2. PREGUNTA + REGLA DE ORO EN 3 PASOS
// =====================================================================
const PASOS = [
  { titulo: "CONFORT PREVIO", sub: "sedante + anestésico local" },
  { titulo: "COMA PROFUNDO", sub: "anestésico general · 1 a 2 min" },
  { titulo: "BLOQUEO NEUROMUSCULAR", sub: "relaja todos los músculos" },
];

const Pregunta: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const fPor = useMomento("por que", 0.1);
  const fAsf = useMomento("asfixia", 0.26);
  const fDep = useMomento("depende", 0.47);
  const fRegla = useMomento("regla", 0.57);
  const fTres = useMomento("tres", 0.67);
  const fOrden = useMomento("orden", 0.84);
  const salH = lin(f, fPor, fPor + 10);
  const salM = lin(f, fDep, fDep + 16, 0, 1, Easing.in(Easing.cubic));
  const sube = lin(f, fDep, fDep + 18, 0, 1, Easing.inOut(Easing.cubic));
  return (
    <Escenario entrada={false} tinte={C.amarillo}>
      {salH < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - salH, transform: `translateY(${-40 * salH}px)` }}>
          <Chico y={250} color={C.amarillo}>
            LA REALIDAD FISIOLÓGICA
          </Chico>
          <Titular y={300} tam={92}>
            <div>EL CORAZÓN</div>
            <div style={{ color: C.coral }}>SIGUE LATIENDO</div>
          </Titular>
        </div>
      ) : null}
      {salM < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - salM, transform: `perspective(1600px) rotateY(${-70 * salM}deg) translateX(${-380 * salM}px)`, transformOrigin: "0px 920px" }}>
          <Monitor
            t={t}
            resp={() => 0}
            cor={corNormal}
            etiquetaResp={
              <EtiquetaCarril aparece={-30} color={C.celeste}>
                Respiración: PAUSA <Tilde tam={40} />
              </EtiquetaCarril>
            }
            etiquetaCor={
              <EtiquetaCarril aparece={-30} color={C.coral}>
                Corazón: SIGUE LATIENDO 5–20 min
              </EtiquetaCarril>
            }
          />
        </div>
      ) : null}
      {/* sello de la pregunta que retiene hasta el final */}
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-118 * sube}px) scale(${1 - 0.14 * sube})`, transformOrigin: "540px 420px" }}>
        <Sello x={540} y={420} aparece={fAsf - 8} color={C.amarillo} fondo={C.amarillo} tinta={C.oscuro} rot={-2} tam={64}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <span>
              ¿Cómo es que <span style={{ color: "#C8102E" }}>NO</span>
            </span>
            <span>se siente asfixia? ↓</span>
          </div>
        </Sello>
      </div>
      <Pastilla x={540} y={545} aparece={fRegla} color={C.amarillo} tam={38}>
        ★ REGLA DE ORO
      </Pastilla>
      {PASOS.map((p, i) => {
        const ap = fTres - 4 + i * 6;
        return <FilaPaso key={i} i={i} y={630 + i * 178} aparece={ap} realce={f >= fOrden ? lin(f, fOrden + 6 + i * 8, fOrden + 12 + i * 8) * (1 - lin(f, fOrden + 16 + i * 8, fOrden + 26 + i * 8)) : 0} />;
      })}
      {f >= fOrden
        ? [0, 1].map((i) => {
            const e = lin(f, fOrden + i * 6, fOrden + 10 + i * 6, 0, 1, Easing.out(Easing.back(2)));
            return (
              <div key={i} style={{ position: "absolute", left: 128, top: 630 + 150 + i * 178 - 10, transform: `translate(-50%, 0) scale(${e})`, opacity: e > 0 ? 1 : 0 }}>
                <Candado tam={44} />
              </div>
            );
          })
        : null}
      <Pastilla x={540} y={1222} aparece={fOrden} color={C.coral} tam={40}>
        EL ORDEN LO ES TODO
      </Pastilla>
      <Sfx archivo="marca" en={fAsf - 8} volumen={0.3} />
      <Sfx archivo="whoosh" en={fDep} volumen={0.28} />
      {[0, 1, 2].map((i) => (
        <Sfx key={i} archivo="cuenta" en={fTres - 4 + i * 6} volumen={0.22} />
      ))}
      <Sfx archivo="marca" en={fOrden} volumen={0.28} />
    </Escenario>
  );
};

const FilaPaso: React.FC<{ i: number; y: number; aparece: number; realce?: number }> = ({ i, y, aparece, realce = 0 }) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 15, stiffness: 130 });
  if (f < aparece) return null;
  const col = COLOR_PASO[i];
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        top: y,
        width: 920,
        height: 150,
        borderRadius: 30,
        background: "linear-gradient(90deg, rgba(20,38,82,0.94), rgba(8,17,42,0.94))",
        border: `3px solid ${col}${realce > 0.3 ? "" : "88"}`,
        boxShadow: `0 18px 40px rgba(0,0,0,0.45), 0 0 ${20 + 50 * realce}px ${col}55`,
        transform: `perspective(1400px) rotateY(${(1 - e) * -50}deg) translateX(${(1 - e) * 300}px) scale(${1 + 0.04 * realce})`,
        opacity: Math.min(1, e * 1.5),
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "0 30px",
      }}
    >
      <div style={{ width: 92, height: 92, borderRadius: 999, background: col, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 56, color: C.oscuro, flexShrink: 0 }}>
        {i + 1}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 46, color: C.tinta, letterSpacing: 0.5 }}>{PASOS[i].titulo}</span>
        <span style={{ fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 30, color: col }}>{PASOS[i].sub}</span>
      </div>
    </div>
  );
};

// =====================================================================
// 3. PASO 1 · VeinAndComaChecklist (parte A)
// =====================================================================
const Tarjeta: React.FC<{ y: number; aparece: number; color: string; icono: React.ReactNode; titulo: string; sub: string; children: React.ReactNode }> = ({
  y,
  aparece,
  color,
  icono,
  titulo,
  sub,
  children,
}) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 15, stiffness: 120 });
  if (f < aparece) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, e * 1.5), transform: `perspective(1600px) rotateY(${(1 - e) * 40}deg) translateX(${(1 - e) * -260}px)` }}>
      <Panel x={60} y={y} w={960} h={240} color={color}>
        <div style={{ position: "absolute", left: 30, top: 26, width: 86, height: 86, borderRadius: 24, background: `${color}22`, border: `2px solid ${color}88`, display: "flex", alignItems: "center", justifyContent: "center" }}>{icono}</div>
        <div style={{ position: "absolute", left: 140, top: 24, fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 46, color: C.tinta, letterSpacing: 0.5 }}>{titulo}</div>
        <div style={{ position: "absolute", left: 140, top: 80, fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 30, color }}>{sub}</div>
        <div style={{ position: "absolute", left: 30, right: 30, top: 140, height: 70 }}>{children}</div>
      </Panel>
    </div>
  );
};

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
  // ansiedad: 11 → 2 segmentos
  const nivel = lin(f, fAns, fAns + 26, 11, 2, Easing.inOut(Easing.cubic));
  // vena: ardor (naranja) que la lidocaína apaga
  const ardor = lin(f, fArd - 2, fArd + 8) * (1 - lin(f, fVena + 4, fVena + 20));
  const barrido = lin(f, fVena, fVena + 18, 0, 1, Easing.inOut(Easing.cubic));
  const okVena = f >= fVena + 16;
  return (
    <Escenario tinte={C.celeste}>
      <CabeceraPaso paso={1} titulo="CONFORT PREVIO" aparece={0} />
      <Tarjeta y={520} aparece={fSed} color={C.celeste} icono={<IconoOnda tam={60} />} titulo="SEDANTE" sub="midazolam · calma la ansiedad">
        <div style={{ position: "absolute", left: 0, top: 10, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 26, color: C.suave, letterSpacing: 3 }}>ANSIEDAD</div>
        <div style={{ position: "absolute", left: 190, right: 0, top: 0, height: 50, display: "flex", gap: 8 }}>
          {Array.from({ length: 12 }, (_, i) => {
            const lleno = cl(nivel - i);
            const col = interpolateColors(i, [0, 5, 11], [C.celeste, C.amarillo, C.coral]);
            return <div key={i} style={{ flex: 1, borderRadius: 8, background: lleno > 0.5 ? col : "rgba(255,255,255,0.08)", boxShadow: lleno > 0.5 ? `0 0 12px ${col}88` : undefined }} />;
          })}
        </div>
      </Tarjeta>
      <Tarjeta y={790} aparece={fAne} color={C.lima} icono={<IconoEscudo tam={62} color={C.lima} />} titulo="ANESTÉSICO LOCAL" sub="lidocaína · protege la vena">
        <svg width={900} height={70} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={0} y={10} width={900} height={46} rx={23} fill="rgba(77,212,236,0.12)" stroke={C.celeste} strokeOpacity={0.6} strokeWidth={3} />
          {Array.from({ length: 14 }, (_, i) => {
            const x = frac(i / 14 + t * 0.18) * 900;
            return <circle key={i} cx={x} cy={33} r={7} fill="#9FE8F7" opacity={0.75} />;
          })}
          <rect x={300} y={10} width={300} height={46} rx={23} fill={C.naranja} opacity={0.6 * ardor} style={{ filter: `drop-shadow(0 0 ${18 * ardor}px ${C.naranja})` }} />
          <rect x={0} y={6} width={900 * barrido} height={54} rx={27} fill={C.lima} opacity={0.22 * (1 - lin(f, fVena + 24, fVena + 40))} />
        </svg>
        {ardor > 0.02 ? (
          <div style={{ position: "absolute", left: 450, top: 33, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * ardor})`, opacity: ardor, display: "flex", alignItems: "center", gap: 6 }}>
            <IconoLlama tam={62} />
            <span style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 28, color: C.amarillo }}>ardor</span>
          </div>
        ) : null}
        {okVena ? (
          <div style={{ position: "absolute", right: 14, top: 33, transform: "translateY(-50%)", display: "flex", alignItems: "center", gap: 10, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 28, color: C.lima }}>
            sin ardor <Tilde tam={40} progreso={lin(f, fVena + 16, fVena + 26)} />
          </div>
        ) : null}
      </Tarjeta>
      {/* 1 de cada 10 */}
      {f >= fCada - 6
        ? Array.from({ length: 10 }, (_, i) => {
            const e = lin(f, fCada - 6 + i * 2, fCada + 2 + i * 2, 0, 1, Easing.out(Easing.back(2)));
            const elegido = i === 6;
            const marca = elegido ? lin(f, fDiez, fDiez + 8) : 0;
            const col = marca > 0.5 ? C.naranja : "#7F93C4";
            return (
              <div key={i} style={{ position: "absolute", left: 540 + (i - 4.5) * 88, top: 1100, transform: `translate(-50%, -50%) scale(${e * (1 + 0.25 * marca)})` }}>
                <IconoPersona tam={78} color={col} />
                {marca > 0.05 ? (
                  <div style={{ position: "absolute", left: 39, top: -34, transform: `translate(-50%, 0) scale(${marca})` }}>
                    <IconoLlama tam={40} />
                  </div>
                ) : null}
              </div>
            );
          })
        : null}
      <Pastilla x={540} y={1222} aparece={fDiez + 6} color={C.lima} tam={33}>
        Evita hasta el ardor en vena (10% de casos)
      </Pastilla>
      <Sfx archivo="whoosh" en={fSed} volumen={0.22} />
      <Sfx archivo="whoosh" en={fAne} volumen={0.22} />
      <Sfx archivo="llama" en={fArd} volumen={0.12} />
      <Sfx archivo="brillo" en={fVena + 4} volumen={0.1} />
      <Sfx archivo="cuenta" en={fCada} volumen={0.2} />
      <Sfx archivo="marca" en={fDiez + 6} volumen={0.25} />
    </Escenario>
  );
};

// =====================================================================
// 4. PASO 2 · coma profundo (VeinAndComaChecklist parte B)
// =====================================================================
const Paso2: Esc = () => {
  const f = useCurrentFrame();
  const t = useT();
  const { seg } = useReloj();
  const fSeg = useMomento("segundo", 0.14);
  const fGen = useMomento("general", 0.37);
  const fProp = useMomento("propofol", 0.52);
  const fUno = useMomento("uno", 0.65);
  const fDesc = useMomento("desconecta", 0.78);
  const fCort = useMomento("corteza", 0.86);
  const eB = useResorte(0, { damping: 16, stiffness: 110 });
  const actividad = 1 - lin(f, fDesc, fCort + 26, 0, 1, Easing.inOut(Easing.cubic));
  const k0 = seg(fDesc);
  const k1 = seg(fCort + 22);
  const eeg = (s: number) => {
    const rap = 0.42 * Math.sin(2 * Math.PI * 9.3 * s) + 0.28 * Math.sin(2 * Math.PI * 14.1 * s + 1.3) + 0.2 * Math.sin(2 * Math.PI * 21.7 * s + 0.4) + 0.14 * Math.sin(2 * Math.PI * 5.2 * s);
    const lento = 0.16 * Math.sin(2 * Math.PI * 1.3 * s) + 0.03 * Math.sin(2 * Math.PI * 8 * s);
    const k = lin(s, k0, k1);
    return (1 - k) * rap + k * lento;
  };
  const onda = lin(f, fProp, fProp + 32);
  const anillo = lin(f, fUno, fUno + 50, 0, 1, Easing.inOut(Easing.cubic));
  const eA = useResorte(fUno - 4, { damping: 13 });
  return (
    <Escenario tinte={C.violeta}>
      <CabeceraPaso paso={2} desde={1} aparece={fSeg} previo="CONFORT PREVIO" titulo="COMA PROFUNDO" sub="(1 a 2 min)" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(540 755) scale(${1.28 * (0.8 + 0.2 * eB)})`} opacity={Math.min(1, eB * 1.5)}>
          <Cerebro actividad={actividad} t={t} />
          {onda > 0 && onda < 1 ? <circle r={40 + 230 * onda} fill="none" stroke={C.violeta} strokeWidth={10 * (1 - onda) + 2} opacity={0.8 * (1 - onda)} /> : null}
          {f >= fProp ? <path d="M -150 20 C -170 -60 -110 -130 -30 -130 C 20 -150 90 -130 120 -90 C 170 -70 175 0 150 40 C 140 80 90 95 50 85 C 30 110 -10 110 -30 90 C -80 100 -140 80 -150 20 Z" fill={C.violeta} opacity={0.16 * lin(f, fProp, fProp + 20)} /> : null}
        </g>
        {f >= fUno - 4 ? (
          <g transform={`translate(170 640) scale(${0.6 + 0.4 * eA})`} opacity={Math.min(1, eA * 1.5)}>
            <circle r={74} fill="rgba(6,13,34,0.92)" stroke="rgba(255,255,255,0.14)" strokeWidth={12} />
            <circle r={74} fill="none" stroke={C.amarillo} strokeWidth={12} strokeLinecap="round" strokeDasharray={2 * Math.PI * 74} strokeDashoffset={2 * Math.PI * 74 * (1 - anillo)} transform="rotate(-90)" />
            <text y={6} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={44} fill={C.tinta}>
              1–2
            </text>
            <text y={40} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={800} fontSize={24} fill={C.amarillo}>
              min
            </text>
          </g>
        ) : null}
      </svg>
      <Pastilla x={830} y={590} aparece={fProp} color={C.violeta} tam={36}>
        propofol
      </Pastilla>
      <Panel x={90} y={985} w={900} h={190} color={C.violeta}>
        <div style={{ position: "absolute", left: 26, top: 14, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 24, color: C.suave, letterSpacing: 3 }}>ACTIVIDAD CEREBRAL</div>
        <div style={{ position: "absolute", left: 24, top: 46, width: 852, height: 130 }}>
          <Traza w={852} h={130} t={t} valor={eeg} color={actividad > 0.5 ? C.celeste : C.violeta} ventana={2.6} puntos={420} grosor={4} escalaY={0.42} />
        </div>
      </Panel>
      <Pastilla x={540} y={1240} aparece={fGen} color={C.violeta} tam={36} hasta={fCort - 4}>
        ANESTÉSICO GENERAL
      </Pastilla>
      <Pastilla x={540} y={1240} aparece={fCort} color={C.violeta} tam={36}>
        Corteza cerebral: DESCONECTADA
      </Pastilla>
      <Sfx archivo="whoosh" en={fSeg} volumen={0.25} />
      <Sfx archivo="expansion" en={fProp} volumen={0.22} />
      <Sfx archivo="cuenta" en={fUno} volumen={0.2} />
      <Sfx archivo="apagar" en={fDesc} volumen={0.22} />
    </Escenario>
  );
};

// =====================================================================
// 5. TEST CLÍNICO OBLIGATORIO · ojo cerrado + pluma
// =====================================================================
const PESTANAS = Array.from({ length: 11 }, (_, k) => {
  const u = 0.12 + (k / 10) * 0.76;
  const A = [-230, 0];
  const B = [0, 110];
  const Cc = [230, 0];
  const x = (1 - u) ** 2 * A[0] + 2 * (1 - u) * u * B[0] + u * u * Cc[0];
  const y = (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * B[1] + u * u * Cc[1];
  const tx = 2 * (1 - u) * (B[0] - A[0]) + 2 * u * (Cc[0] - B[0]);
  const ty = 2 * (1 - u) * (B[1] - A[1]) + 2 * u * (Cc[1] - B[1]);
  const n = Math.hypot(tx, ty);
  let nx = -ty / n;
  let ny = tx / n;
  if (ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  const largo = 52;
  return { x, y, x2: x + nx * largo + (u - 0.5) * 34, y2: y + ny * largo, cx: x + nx * largo * 0.5 + (u - 0.5) * 6, cy: y + ny * largo * 0.62 };
});

const Fila: React.FC<{ y: number; aparece: number; icono: React.ReactNode; texto: string }> = ({ y, aparece, icono, texto }) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 14, stiffness: 150 });
  if (f < aparece) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: y,
        width: 900,
        height: 100,
        borderRadius: 26,
        background: "rgba(10,20,46,0.94)",
        border: `2.5px solid ${C.lima}88`,
        boxShadow: `0 14px 34px rgba(0,0,0,0.45), 0 0 26px ${C.lima}22`,
        display: "flex",
        alignItems: "center",
        gap: 22,
        padding: "0 26px",
        opacity: Math.min(1, e * 1.5),
        transform: `translateX(${(1 - e) * 120}px) scale(${0.85 + 0.15 * e})`,
      }}
    >
      {icono}
      <span style={{ flex: 1, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 40, color: C.tinta }}>{texto}</span>
      <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 46, color: C.lima }}>NO</span>
      <Tilde tam={58} progreso={lin(f, aparece + 4, aparece + 14)} />
    </div>
  );
};

const OjoMini: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="-50 -50 100 100" style={{ flexShrink: 0 }}>
    <path d="M -40 -6 Q 0 24 40 -6" fill="none" stroke={C.celeste} strokeWidth={8} strokeLinecap="round" />
    {[-26, -13, 0, 13, 26].map((x, i) => (
      <line key={i} x1={x} y1={x === 0 ? 9 : 5 + (13 - Math.abs(x)) * 0.25} x2={x * 1.2} y2={24} stroke={C.celeste} strokeWidth={6} strokeLinecap="round" />
    ))}
  </svg>
);

const Test: Esc = () => {
  const f = useCurrentFrame();
  const fAt = useMomento("atencion", 0.06);
  const fNad = useMomento("nadie", 0.22);
  const fVerb = useMomento("verbal", 0.64);
  const fRefl = useMomento("reflejo", 0.78);
  const fPest = useMomento("pestanas", 0.88);
  const eO = useResorte(0, { damping: 17, stiffness: 90 });
  // pluma: barre las pestañas sin provocar parpadeo
  const pl = lin(f, fRefl - 8, fRefl + 34, 0, 1, Easing.inOut(Easing.sin));
  const plx = 420 - 700 * pl;
  const ply = 150 + 10 * Math.sin(pl * Math.PI * 3);
  const plo = lin(f, fRefl - 8, fRefl - 2) * (1 - lin(f, fRefl + 30, fRefl + 40));
  return (
    <Escenario tinte={C.amarillo}>
      <CabeceraPaso paso={2} etiqueta="ANTES DEL PASO 3" titulo="TEST CLÍNICO OBLIGATORIO" color={C.amarillo} tamTitulo={58} aparece={Math.max(0, fAt - 6)} />
      <div style={{ position: "absolute", left: 318, top: 356, transform: `translate(-50%, -50%) scale(${lin(f, fAt - 6, fAt + 4, 0, 1, Easing.out(Easing.back(2)))})` }}>
        <IconoAlerta tam={40} />
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `perspective(1400px) rotateX(${(1 - eO) * 30}deg) scale(${0.55 + 0.45 * eO})`, transformOrigin: "540px 700px", opacity: Math.min(1, eO * 1.6) }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <radialGradient id="ojo-luz" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor={C.celeste} stopOpacity={0.22} />
              <stop offset="1" stopColor={C.celeste} stopOpacity={0} />
            </radialGradient>
          </defs>
          <g transform="translate(540 690)">
            <ellipse rx={330} ry={240} fill="url(#ojo-luz)" />
            <path d="M -220 -170 Q 0 -250 220 -170" fill="none" stroke="#DCE8FF" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
            <path d="M -230 0 Q 0 -150 230 0 Q 0 110 -230 0 Z" fill="rgba(120,150,210,0.18)" />
            <path d="M -205 -40 Q 0 -160 205 -40" fill="none" stroke={C.celeste} strokeWidth={5} strokeOpacity={0.55} strokeLinecap="round" />
            <path d="M -230 0 Q 0 110 230 0" fill="none" stroke={C.celeste} strokeWidth={11} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${C.celeste})` }} />
            {PESTANAS.map((p, i) => (
              <path key={i} d={`M ${p.x} ${p.y} Q ${p.cx} ${p.cy} ${p.x2} ${p.y2}`} fill="none" stroke="#E8F6FF" strokeWidth={7} strokeLinecap="round" />
            ))}
            {plo > 0 ? (
              <g transform={`translate(${plx} ${ply}) rotate(-14)`} opacity={plo}>
                <path d="M 0 0 C 40 -34 170 -44 250 -10 C 170 14 40 22 0 0 Z" fill="#F4F7FB" opacity={0.92} />
                <path d="M -20 4 L 250 -10" stroke="#9FB2D8" strokeWidth={4} strokeLinecap="round" />
                {Array.from({ length: 9 }, (_, k) => (
                  <path key={k} d={`M ${30 + k * 24} ${-2 - k * 0.5} l 14 ${-16 + k} M ${30 + k * 24} ${-2 - k * 0.5} l 14 ${14 - k}`} stroke="#C9D6EE" strokeWidth={2.2} />
                ))}
              </g>
            ) : null}
          </g>
        </svg>
      </div>
      <Pastilla x={540} y={930} aparece={fNad} color={C.amarillo} tam={36}>
        <Candado tam={36} /> PASO 3: BLOQUEADO hasta confirmar
      </Pastilla>
      <Fila y={1010} aparece={fVerb} icono={<IconoHabla tam={58} />} texto="¿Respuesta verbal?" />
      <Fila y={1128} aparece={fPest - 2} icono={<OjoMini tam={58} />} texto="¿Reflejo en pestañas?" />
      <Sfx archivo="marca" en={fAt} volumen={0.22} />
      <Sfx archivo="cuenta" en={fNad} volumen={0.3} />
      <Sfx archivo="cuenta" en={fVerb} volumen={0.22} />
      <Sfx archivo="tela" en={fRefl - 6} volumen={0.22} />
      <Sfx archivo="cuenta" en={fPest - 2} volumen={0.22} />
    </Escenario>
  );
};

// =====================================================================
// 6. PASO 3 · MyocardiumExceptionLab (diafragma)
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
  const fDet = useMomento("detiene", 0.84);
  const abre = lin(f, fConf, fConf + 10, 0, 1, Easing.out(Easing.back(2)));
  const salC = lin(f, fTer - 4, fTer + 8, 0, 1, Easing.in(Easing.cubic));
  const eT = useResorte(fTer, { damping: 16, stiffness: 100 });
  const r0 = seg(fDia);
  const r1 = seg(fDet + 12);
  const respira = (1 - lin(t, r0, r1)) * (0.5 + 0.5 * Math.sin((2 * Math.PI * t) / 3.4));
  const musculos = 1 - lin(f, fRel, fMus + 26);
  const dia = lin(f, fDia - 4, fDia + 8);
  const eC = useResorte(fCer - 2, { damping: 14 });
  return (
    <Escenario tinte={C.coral}>
      <CabeceraPaso paso={3} desde={2} aparece={fTer} titulo="BLOQUEO NEUROMUSCULAR" tamTitulo={62} />
      {salC < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - salC, transform: `scale(${1 - 0.3 * salC})`, transformOrigin: "540px 760px" }}>
          <div style={{ position: "absolute", left: 540, top: 780, transform: "translate(-50%, -50%)", filter: `drop-shadow(0 0 ${30 * abre}px ${C.lima})` }}>
            <Candado tam={210} abierto={abre} color={abre > 0.5 ? C.lima : C.amarillo} />
          </div>
          <Sello x={540} y={530} aparece={fConf} color={C.lima} rot={-4} tam={58}>
            <Tilde tam={58} /> COMA CONFIRMADO
          </Sello>
        </div>
      ) : null}
      {f >= fTer ? (
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, eT * 1.5), transform: `perspective(1600px) rotateY(${(1 - eT) * 38}deg) scale(${0.8 + 0.2 * eT})`, transformOrigin: "540px 800px" }}>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g transform="translate(540 800)">
              <Torso respira={respira} latidoV={cl(latido(frac(t)))} musculos={musculos} resaltaDiafragma={dia} t={t} />
              <Particulas f={f} desde={fBloq} color="#5AB8FF" n={44} />
            </g>
            {f >= fCer - 2 ? (
              <g transform={`translate(905 560) scale(${0.4 * (0.6 + 0.4 * eC)})`} opacity={Math.min(1, eC * 1.5)}>
                <circle r={210} fill="rgba(6,13,34,0.9)" stroke={C.violeta} strokeWidth={10} />
                <g transform="translate(-6 -16) scale(0.95)">
                  <Cerebro actividad={0} t={t} />
                </g>
              </g>
            ) : null}
          </svg>
          {f >= fCer - 2 ? (
            <div style={{ position: "absolute", left: 905, top: 662, transform: "translate(-50%, 0)", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 30, color: C.violeta, letterSpacing: 3, opacity: Math.min(1, eC * 1.5) }}>COMA</div>
          ) : null}
          <Pastilla x={540} y={1065} aparece={fDia} color={C.amarillo} tam={30}>
            DIAFRAGMA
          </Pastilla>
        </div>
      ) : null}
      <Pastilla x={540} y={1222} aparece={fBloq} color="#5AB8FF" tam={33} hasta={fMus - 2}>
        Bloqueador neuromuscular: rocuronio
      </Pastilla>
      <Pastilla x={540} y={1222} aparece={fMus} color={C.violeta} tam={33} hasta={fPerc - 4}>
        Músculos voluntarios: RELAJADOS
      </Pastilla>
      <Pastilla x={540} y={1222} aparece={fPerc} color={C.lima} tam={32} hasta={fDet - 4}>
        Cerebro ya en coma = 0% sensación de ahogo
      </Pastilla>
      <Pastilla x={540} y={1222} aparece={fDet} color={C.celeste} tam={36}>
        Respiración: PAUSA, sin ahogo <Tilde tam={42} />
      </Pastilla>
      <Sfx archivo="cuenta" en={fConf} volumen={0.3} />
      <Sfx archivo="brillo" en={fConf + 2} volumen={0.12} />
      <Sfx archivo="whoosh" en={fTer} volumen={0.25} />
      <Sfx archivo="expansion" en={fBloq} volumen={0.2} />
      <Sfx archivo="apagar" en={fDet} volumen={0.2} />
    </Escenario>
  );
};

// =====================================================================
// 7. EL SECRETO DEL CORAZÓN · el rocuronio NO frena el miocardio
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
  const z = lin(f, 0, 26, 0, 1, Easing.inOut(Easing.cubic));
  const esc = 1 + 1.3 * z;
  const cx = 598 + (540 - 598) * z;
  const cy = 846 + (720 - 846) * z;
  const tD0 = seg(fDet);
  const tD1 = seg(fOxi + 12);
  const cor = (s: number) => (1 - lin(s, tD0, tD1 + 0.3)) * latido(frac(fase(s, 1, 0.4, tD0, tD1)));
  const vivo = 1 - lin(f, fFal, fOxi + 16);
  const eP = useResorte(0, { damping: 14 });
  const flecha = lin(f, 6, 24, 0, 1, Easing.out(Easing.cubic));
  const escudo = lin(f, fAct + 10, fAct + 18) * (1 - lin(f, fAct + 50, fAct + 66));
  const oxigeno = 1 - lin(f, fLat, fOxi + 12, 0, 1, Easing.in(Easing.quad));
  const eE = useResorte(fLat - 4, { damping: 15 });
  return (
    <Escenario entrada={false} tinte={C.coral}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <g transform={`translate(${cx} ${cy}) scale(${esc}) translate(-58 -46)`}>
          <Torso respira={0} latidoV={cl(cor(t))} musculos={0} corazonVivo={vivo} t={t} />
        </g>
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 540px 720px, rgba(4,9,23,0) ${150 + 40 * (1 - z)}px, rgba(4,9,23,${0.78 * z}) ${330 + 200 * (1 - z)}px)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d="M 540 372 C 660 420 650 500 560 548" fill="none" stroke={C.amarillo} strokeWidth={9} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - flecha)} style={{ filter: `drop-shadow(0 0 12px ${C.amarillo})` }} />
        {flecha > 0.95 ? <path d="M 548 528 L 556 552 L 580 542" fill="none" stroke={C.amarillo} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : null}
        <circle cx={540} cy={720} r={178} fill="none" stroke={C.lima} strokeWidth={8} opacity={0.85 * escudo} style={{ filter: `drop-shadow(0 0 16px ${C.lima})` }} />
        <g transform="translate(540 0)">
          <Particulas
            f={f}
            desde={fAct}
            color="#5AB8FF"
            n={36}
            destino={(i) => {
              const a = (i / 36) * Math.PI * 2;
              return [Math.cos(a) * 150, 720 + Math.sin(a) * 150];
            }}
            rebote={[0, 720, 182]}
          />
        </g>
      </svg>
      <Titular y={258} tam={70} opacidad={Math.min(1, eP * 1.5)} transform={`scale(${0.8 + 0.2 * eP})`}>
        ¿Por qué <span style={{ color: C.coral }}>sigue latiendo</span>?
      </Titular>
      <Pastilla x={540} y={952} aparece={fAct + 4} color={C.lima} tam={36} hasta={fFal - 4}>
        El rocuronio NO frena el miocardio
      </Pastilla>
      <Pastilla x={540} y={952} aparece={fFal} color={C.coral} tam={31}>
        Paro progresivo por falta de oxígeno (anoxia)
      </Pastilla>
      {f >= fLat - 4 ? (
        <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, eE * 1.5), transform: `translateY(${(1 - eE) * 120}px)` }}>
          <Panel x={90} y={1010} w={900} h={185} color={C.coral}>
            <div style={{ position: "absolute", left: 26, top: 14, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 24, color: C.coral, letterSpacing: 3 }}>LATIDO (MIOCARDIO)</div>
            <div style={{ position: "absolute", right: 26, top: 12, display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 24, color: C.suave, letterSpacing: 3 }}>OXÍGENO</span>
              <div style={{ width: 240, height: 24, borderRadius: 12, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                <div style={{ width: `${100 * oxigeno}%`, height: "100%", borderRadius: 12, background: interpolateColors(oxigeno, [0, 0.5, 1], [C.coral, C.amarillo, C.celeste]) }} />
              </div>
            </div>
            <div style={{ position: "absolute", left: 24, top: 46, width: 852, height: 128 }}>
              <Traza w={852} h={128} t={t} valor={cor} color={C.coral} ventana={4} grosor={4.5} escalaY={0.4} />
            </div>
          </Panel>
        </div>
      ) : null}
      <Pastilla x={540} y={1262} aparece={fMin} color={C.amarillo} tam={30}>
        <IconoReloj tam={34} /> unos minutos más
      </Pastilla>
      <Sfx archivo="tension" en={0} volumen={0.12} />
      <Sfx archivo="expansion" en={fAct} volumen={0.15} />
      <Sfx archivo="monitor" en={frameDe(proximoLatido(seg(fLat)))} volumen={0.09} />
      <Sfx archivo="apagar" en={fOxi} volumen={0.22} />
    </Escenario>
  );
};

// =====================================================================
// 8. DATO CLÍNICO · 3.557 casos, mediana 9 minutos, 98,8% sin complicaciones
// =====================================================================
const Dato: Esc = () => {
  const f = useCurrentFrame();
  const fEst = useMomento("estudio", 0.08);
  const fTres = useMomento("tres", 0.28);
  const fCasos = useMomento("casos", 0.4);
  const fMed = useMomento("mediana", 0.68);
  const fNue = useMomento("nueve", 0.83);
  const n = lin(f, fTres - 4, fCasos + 8, 0, 3557, Easing.out(Easing.cubic));
  const eD = useResorte(fCasos + 4, { damping: 14 });
  const dona = lin(f, fCasos + 4, fCasos + 30, 0, 0.988, Easing.inOut(Easing.cubic));
  const eR = useResorte(fMed - 4, { damping: 14 });
  const minutos = lin(f, fMed, fNue + 10, 0, 9, Easing.out(Easing.quad));
  const R = 110;
  const P = 2 * Math.PI * R;
  return (
    <Escenario tinte={C.lima}>
      <Chico y={250} color={C.lima}>
        EL DATO CLÍNICO
      </Chico>
      <Titular y={292} tam={76}>
        ESTUDIO CLÍNICO
      </Titular>
      <Pastilla x={540} y={420} aparece={fEst} color={C.suave} tam={30}>
        CMAJ Open · 2022 · Canadá
      </Pastilla>
      <Panel x={70} y={480} w={940} h={720} color={C.lima}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 28, textAlign: "center", fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 150, lineHeight: 1, color: C.tinta, letterSpacing: 2 }}>{miles(n)}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 192, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 36, color: C.suave, letterSpacing: 2 }}>casos analizados</div>
        <div style={{ position: "absolute", left: 50, right: 50, top: 268, height: 2, background: "rgba(255,255,255,0.12)" }} />
        <svg width={940} height={440} style={{ position: "absolute", left: 0, top: 280, overflow: "visible" }}>
          {f >= fCasos + 4 ? (
            <g transform={`translate(240 190) scale(${0.6 + 0.4 * eD})`} opacity={Math.min(1, eD * 1.5)}>
              <circle r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={26} />
              <circle r={R} fill="none" stroke={C.coral} strokeWidth={26} strokeDasharray={`${P * 0.012} ${P}`} transform={`rotate(${-90 - 360 * 0.012})`} opacity={dona > 0.9 ? 1 : 0} />
              <circle r={R} fill="none" stroke={C.lima} strokeWidth={26} strokeDasharray={P} strokeDashoffset={P * (1 - dona)} transform="rotate(-90)" />
              <text y={18} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={56} fill={C.tinta}>
                {(dona * 100).toFixed(1).replace(".", ",")}%
              </text>
            </g>
          ) : null}
          {f >= fMed - 4 ? (
            <g transform={`translate(700 190) scale(${0.6 + 0.4 * eR})`} opacity={Math.min(1, eR * 1.5)}>
              <circle r={R} fill="rgba(6,13,34,0.6)" stroke="rgba(255,255,255,0.12)" strokeWidth={14} />
              <circle r={R} fill="none" stroke={C.amarillo} strokeWidth={14} strokeDasharray={P} strokeDashoffset={P * (1 - frac(minutos) - (minutos >= 9 ? 1 : 0))} transform="rotate(-90)" strokeLinecap="round" />
              <line x1={0} y1={0} x2={0} y2={-R + 26} stroke={C.amarillo} strokeWidth={7} strokeLinecap="round" transform={`rotate(${minutos * 360})`} opacity={0.5} />
              <text y={22} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={96} fill={C.tinta}>
                {Math.floor(minutos + 0.0001)}
              </text>
              <text y={62} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={800} fontSize={28} fill={C.amarillo}>
                MIN
              </text>
            </g>
          ) : null}
        </svg>
        {f >= fCasos + 4 ? <div style={{ position: "absolute", left: 40, width: 400, top: 610, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 32, color: C.lima, opacity: Math.min(1, eD * 1.5) }}>sin complicaciones</div> : null}
        {f >= fMed - 4 ? <div style={{ position: "absolute", left: 500, width: 400, top: 610, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 32, color: C.amarillo, opacity: Math.min(1, eR * 1.5) }}>mediana total</div> : null}
      </Panel>
      {f >= fMed ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: 1222, textAlign: "center", fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 28, color: C.suave, opacity: lin(f, fMed, fMed + 10) }}>
          desde el inicio del procedimiento hasta el fallecimiento
        </div>
      ) : null}
      <Sfx archivo="whoosh" en={0} volumen={0.2} />
      {[0, 4, 8, 12, 16].map((k) => (
        <Sfx key={k} archivo="cuenta" en={fTres - 4 + k} volumen={0.15} />
      ))}
      <Sfx archivo="brillo" en={fCasos + 6} volumen={0.1} />
      <Sfx archivo="marca" en={fNue} volumen={0.25} />
    </Escenario>
  );
};

// =====================================================================
// 9. REMATE DE INTERACCIÓN · InteractiveDebateOutro
// =====================================================================
const Boton: React.FC<{ y: number; aparece: number; toque: number; color: string; icono: React.ReactNode; texto: string }> = ({ y, aparece, toque, color, icono, texto }) => {
  const f = useCurrentFrame();
  const e = useResorte(aparece, { damping: 10, stiffness: 190, mass: 0.7 });
  if (f < aparece) return null;
  const pres = f >= toque ? Math.max(0, 1 - Math.abs(f - toque - 3) / 5) : 0;
  const activo = f >= toque + 2;
  const onda = lin(f, toque, toque + 22);
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: y,
        width: 740,
        height: 124,
        borderRadius: 999,
        background: activo ? `linear-gradient(90deg, ${color}44, ${color}22)` : "rgba(10,20,46,0.95)",
        border: `4px solid ${color}`,
        boxShadow: `0 16px 36px rgba(0,0,0,0.5), 0 0 ${activo ? 46 : 20}px ${color}66`,
        transform: `scale(${(0.4 + 0.6 * e) * (1 - 0.06 * pres)})`,
        opacity: Math.min(1, e * 1.6),
        display: "flex",
        alignItems: "center",
        gap: 26,
        padding: "0 40px",
        overflow: "hidden",
      }}
    >
      {icono}
      <span style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 54, color: C.tinta, letterSpacing: 1 }}>{texto}</span>
      {f >= toque && onda < 1 ? (
        <div style={{ position: "absolute", left: 560, top: 62, width: 600 * onda, height: 600 * onda, borderRadius: 999, transform: "translate(-50%, -50%)", background: `${color}55`, opacity: 1 - onda }} />
      ) : null}
    </div>
  );
};

const Dedo: React.FC<{ f: number; toques: { en: number; x: number; y: number }[] }> = ({ f, toques }) => {
  if (f < toques[0].en - 12) return null;
  let x = toques[0].x + 120;
  let y = toques[0].y + 160;
  toques.forEach((tq, i) => {
    const p = lin(f, tq.en - 12, tq.en, 0, 1, Easing.inOut(Easing.cubic));
    const desdeX = i === 0 ? tq.x + 120 : toques[i - 1].x;
    const desdeY = i === 0 ? tq.y + 160 : toques[i - 1].y;
    if (f >= tq.en - 12) {
      x = desdeX + (tq.x - desdeX) * p;
      y = desdeY + (tq.y - desdeY) * p;
    }
  });
  const pulso = toques.some((tq) => f >= tq.en && f < tq.en + 6);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${pulso ? 0.8 : 1})` }}>
      <div style={{ width: 64, height: 64, borderRadius: 999, background: "rgba(255,255,255,0.85)", border: "4px solid rgba(255,255,255,0.4)", boxShadow: "0 0 0 10px rgba(255,255,255,0.15), 0 10px 24px rgba(0,0,0,0.45)" }} />
    </div>
  );
};

const CerebroIcono: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="-180 -160 360 340" style={{ flexShrink: 0 }}>
    <path d="M -150 20 C -170 -60 -110 -130 -30 -130 C 20 -150 90 -130 120 -90 C 170 -70 175 0 150 40 C 140 80 90 95 50 85 C 30 110 -10 110 -30 90 C -80 100 -140 80 -150 20 Z" fill="#FF9EC4" stroke="#FFD6E7" strokeWidth={10} />
    <path d="M -115 -55 C -85 -78 -62 -38 -30 -60 M -20 -100 C 2 -72 30 -102 62 -82 M -132 12 C -100 -10 -80 30 -48 10 M 70 -42 C 100 -62 120 -22 140 -2 M -62 52 C -32 30 0 72 32 50 M 30 4 C 52 -16 88 16 112 6" fill="none" stroke="#C2457A" strokeWidth={12} strokeLinecap="round" />
  </svg>
);

const Encuesta: Esc = () => {
  const f = useCurrentFrame();
  const fFren = useMomento("frenar", 0.27);
  const fCom = useMomento("comenta", 0.44);
  const fNo = useMomento("no lo sabia", 0.52);
  const fSi = useMomento("o si", 0.77);
  const fCon = useMomento("conocias", 0.86);
  const eQ = useResorte(0, { damping: 14 });
  const sub = lin(f, fFren, fFren + 14, 0, 1, Easing.out(Easing.cubic));
  return (
    <Escenario tinte={C.coral}>
      <Panel x={70} y={260} w={940} h={960} color={C.coral}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 36, display: "flex", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 30px", borderRadius: 999, background: `${C.coral}22`, border: `3px solid ${C.coral}`, fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 32, color: C.tinta, letterSpacing: 5 }}>
            <svg width={34} height={34} viewBox="0 0 40 40">
              <rect x={4} y={20} width={8} height={16} rx={2} fill={C.coral} />
              <rect x={16} y={8} width={8} height={28} rx={2} fill={C.amarillo} />
              <rect x={28} y={14} width={8} height={22} rx={2} fill={C.celeste} />
            </svg>
            ENCUESTA
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 130,
            textAlign: "center",
            fontFamily: FUENTE_TITULO,
            fontWeight: 900,
            fontSize: 60,
            lineHeight: 1.12,
            color: C.tinta,
            opacity: Math.min(1, eQ * 1.5),
            transform: `translateY(${(1 - eQ) * 30}px)`,
          }}
        >
          ¿Sabías que el corazón <span style={{ color: C.coral }}>sigue latiendo</span> después de{" "}
          <span style={{ color: C.amarillo, backgroundImage: `linear-gradient(${C.amarillo}, ${C.amarillo})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 100%", backgroundSize: `${100 * sub}% 7px`, paddingBottom: 4 }}>frenar el aire</span>?
        </div>
      </Panel>
      <Boton y={760} aparece={fCom} toque={fNo} color={C.coral} icono={<IconoSorpresa tam={84} />} texto="NO LO SABÍA" />
      <Boton y={914} aparece={fCom + 5} toque={fSi} color={C.celeste} icono={<CerebroIcono tam={88} />} texto="YA LO SABÍA" />
      <Dedo f={f} toques={[{ en: fNo, x: 690, y: 822 }, { en: fSi, x: 690, y: 976 }]} />
      <Pastilla x={540} y={1120} aparece={fCon} color={C.lima} tam={36}>
        <IconoHabla tam={40} color={C.lima} /> Comentá con respeto ↓
      </Pastilla>
      <Sfx archivo="whoosh" en={0} volumen={0.2} />
      <Sfx archivo="cuenta" en={fCom} volumen={0.22} />
      <Sfx archivo="cuenta" en={fCom + 5} volumen={0.22} />
      <Sfx archivo="marca" en={fNo} volumen={0.22} />
      <Sfx archivo="marca" en={fSi} volumen={0.22} />
      <Sfx archivo="brillo" en={fCon} volumen={0.1} />
    </Escenario>
  );
};

// =====================================================================
// 10. PLACA FINAL · Plato Lógico
// =====================================================================
const RedIcono: React.FC<{ red: "fb" | "ig" | "yt"; tam: number }> = ({ red, tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
    <defs>
      <linearGradient id={`ig-${red}`} x1="0" y1="1" x2="1" y2="0">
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
        <rect width={64} height={64} rx={16} fill={`url(#ig-${red})`} />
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
  const eL = useResorte(0, { damping: 11, stiffness: 120 });
  const eT = useResorte(6, { damping: 14 });
  const redes: { red: "fb" | "ig" | "yt"; nombre: string; usuario: string }[] = [
    { red: "fb", nombre: "Facebook", usuario: "plato logico" },
    { red: "ig", nombre: "Instagram", usuario: "plato.logico" },
    { red: "yt", nombre: "YouTube", usuario: "@platologico" },
  ];
  return (
    <Escenario logo={false} tinte={C.lima}>
      <div style={{ position: "absolute", left: 540, top: 560, width: 760, height: 760, transform: "translate(-50%, -50%)", borderRadius: 999, background: `radial-gradient(circle, ${C.lima}33 0%, ${C.turquesa}14 40%, transparent 70%)`, opacity: eL }} />
      <div style={{ position: "absolute", left: 540, top: 540, transform: `translate(-50%, -50%) scale(${eL}) rotate(${(1 - eL) * -120}deg)` }}>
        <IconoPlato tam={240} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", opacity: Math.min(1, eT * 1.5), transform: `translateY(${(1 - eT) * 30}px)` }}>
        <div style={{ fontFamily: FUENTE_TITULO, fontWeight: 900, fontSize: 116, color: C.tinta, lineHeight: 1, letterSpacing: 1 }}>
          PLATO <span style={{ color: C.lima }}>LÓGICO</span>
        </div>
        <div style={{ fontFamily: FUENTE_TEXTO, fontWeight: 700, fontSize: 46, color: C.lima, marginTop: 18 }}>@platologico</div>
      </div>
      <Chico y={980} color={C.suave} tam={34} opacidad={lin(f, 14, 24)}>
        SEGUINOS
      </Chico>
      {redes.map((r, i) => {
        const e = lin(f, 18 + i * 5, 30 + i * 5, 0, 1, Easing.out(Easing.back(1.8)));
        return (
          <div key={r.red} style={{ position: "absolute", left: 250, top: 1040 + i * 92, display: "flex", alignItems: "center", gap: 22, opacity: cl(e * 1.5), transform: `translateX(${(1 - e) * 80}px)` }}>
            <RedIcono red={r.red} tam={68} />
            <span style={{ fontFamily: FUENTE_TEXTO, fontWeight: 800, fontSize: 40, color: C.tinta }}>
              {r.nombre}: <span style={{ color: C.lima }}>{r.usuario}</span>
            </span>
          </div>
        );
      })}
      <Sfx archivo="brillo" en={0} volumen={0.2} />
    </Escenario>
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
