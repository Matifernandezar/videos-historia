// Atila, el Azote de Dios (2026-12-08): registro de escenas por capítulo.
import type React from "react";
import type { EscenaAnimada } from "../../video/tipos";
import { ESCENAS_ATILA_1 } from "./escenas-1";
import { ESCENAS_ATILA_2 } from "./escenas-2";
import { ESCENAS_ATILA_3 } from "./escenas-3";

export const ESCENAS_ATILA: Record<string, React.FC<{ escena: EscenaAnimada }>> = { ...ESCENAS_ATILA_1, ...ESCENAS_ATILA_2, ...ESCENAS_ATILA_3 };
