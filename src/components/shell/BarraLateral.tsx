import { Waves } from "lucide-react";

import { BarraLateral as BarraLateralNova } from "@/components/ui/barra-lateral";
import type { Sessao } from "@/server/auth";
import { linkNav, useItensNav } from "./itensNav";
import { MenuUsuario } from "./MenuUsuario";
import { ROTULO_PAPEL, type ItemNavegacao } from "./navegacao";

// Barra lateral do desktop (referência 02): marca, itens e usuário no rodapé.
export function BarraLateral({
  sessao,
  itens,
  contagens,
}: {
  sessao: Sessao;
  itens: ItemNavegacao[];
  contagens: Record<string, number>;
}) {
  return (
    <BarraLateralNova
      className="sticky top-0 hidden h-dvh overflow-y-auto md:flex"
      marca={
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
            <Waves aria-hidden className="size-5" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-semibold leading-tight">Wake Club</p>
            <p className="truncate text-xs text-sidebar-foreground/60">
              {ROTULO_PAPEL[sessao.papel]}
            </p>
          </div>
        </div>
      }
      itens={useItensNav(itens, contagens)}
      renderLink={linkNav}
      rodape={<MenuUsuario sessao={sessao} />}
    />
  );
}
