import { Palette } from "lucide-react";

import { SeletorModo } from "@/features/preferencias/SeletorModo";
import { Secao } from "./Secao";

export function ModoInterface() {
  return (
    <Secao
      id="modo"
      icone={Palette}
      titulo="Modo"
      subtitulo="Claro, escuro ou igual ao sistema, neste navegador."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium">Modo</span>
          <SeletorModo />
        </div>
      </div>
    </Secao>
  );
}
