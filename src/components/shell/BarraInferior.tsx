import { AbasInferiores } from "@/components/ui/abas-inferiores";
import { linkNav, useItensNav } from "./itensNav";
import type { ItemNavegacao } from "./navegacao";

// Barra inferior do celular (referências 01 e 05), flutuante sobre o conteúdo: as telas
// reservam --barra-inferior embaixo (styles.css), que cobre a pílula, a folga e a área segura.
export function BarraInferior({
  itens,
  contagens,
}: {
  itens: ItemNavegacao[];
  contagens: Record<string, number>;
}) {
  return (
    <AbasInferiores
      className="md:hidden"
      itens={useItensNav(itens, contagens)}
      renderLink={linkNav}
    />
  );
}
