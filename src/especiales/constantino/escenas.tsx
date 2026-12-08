// Escenas del video "Constantino I" (canal El pasado del pasado). Un archivo por capítulo.
import React from "react";
import type { EscenaAnimada } from "../../video/tipos";
import { ESCENAS_CONSTANTINO_1 } from "./escenas-1";
import { ESCENAS_CONSTANTINO_2 } from "./escenas-2";
import { ESCENAS_CONSTANTINO_3 } from "./escenas-3";
import { ESCENAS_CONSTANTINO_4 } from "./escenas-4";

export const ESCENAS_CONSTANTINO: Record<string, React.FC<{ escena: EscenaAnimada }>> = {
  ...ESCENAS_CONSTANTINO_1,
  ...ESCENAS_CONSTANTINO_2,
  ...ESCENAS_CONSTANTINO_3,
  ...ESCENAS_CONSTANTINO_4,
};
