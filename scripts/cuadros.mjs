// Cuadros sueltos de una producción con un solo empaquetado (más rápido que varios `remotion still`).
// Uso: node scripts/cuadros.mjs <video> <salida-dir> <f1,f2,...> [escala=0.4] [composicion=VideoCanal]
import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const [video, salida, lista, escala = "0.4", comp = "VideoCanal"] = process.argv.slice(2);
const prod = path.resolve("producciones", video);
const props = JSON.parse(fs.readFileSync(path.join(prod, ".build", "props.json"), "utf8"));
fs.mkdirSync(salida, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.join(prod, "recursos") });
const composition = await selectComposition({ serveUrl, id: comp, inputProps: props });
for (const f of lista.split(",").map(Number)) {
  const out = path.join(salida, `f${String(f).padStart(5, "0")}.png`);
  await renderStill({ serveUrl, composition, inputProps: props, frame: Math.min(f, composition.durationInFrames - 1), output: out, scale: Number(escala) });
  console.log(out);
}
