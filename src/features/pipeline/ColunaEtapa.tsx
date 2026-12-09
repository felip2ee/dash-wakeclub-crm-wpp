import { useState } from "react";

import { ColunaKanban } from "@/components/ui/kanban";
import { moeda, plural } from "@/lib/formato";
import type { LeadPipeline } from "@/server/leads";
import type { ColunaPipeline } from "@/lib/pipeline";
import { CardLead } from "./CardLead";
import { progressoDaEtapa } from "./progresso";

// Coluna grande demais vira rolagem infinita; mostra as primeiras e um "+ n leads" (referência 05).
const VISIVEIS = 20;

export function ColunaEtapa({
  coluna,
  destaqueId,
}: {
  coluna: ColunaPipeline<LeadPipeline>;
  destaqueId: string | null;
}) {
  const [todos, setTodos] = useState(false);
  const cards = todos ? coluna.cards : coluna.cards.slice(0, VISIVEIS);
  const escondidos = coluna.quantidade - cards.length;
  const progresso = progressoDaEtapa(coluna.etapa);

  return (
    // Celular: cada coluna encaixa no início da rolagem horizontal.
    <div className="snap-start">
      <ColunaKanban titulo={coluna.etapa} quantidade={coluna.quantidade}>
        <dl className="space-y-1 px-1 text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Valor cheio</dt>
            <dd className="font-medium tabular-nums">{moeda(coluna.valorCheio)}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted-foreground">Valor esperado</dt>
            <dd className="font-medium tabular-nums">{moeda(coluna.valorEsperado)}</dd>
          </div>
        </dl>
        {cards.map((lead) => (
          <CardLead
            key={lead.id}
            lead={lead}
            progresso={progresso}
            destaque={lead.id === destaqueId}
          />
        ))}
        {coluna.quantidade === 0 && (
          <p className="rounded-lg bg-muted p-6 text-center text-sm text-muted-foreground">
            Nenhum lead nesta etapa
          </p>
        )}
        {escondidos > 0 && (
          <button
            type="button"
            onClick={() => setTodos(true)}
            className="mx-auto min-h-11 rounded-full bg-card px-4 text-sm font-medium shadow-cartao hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            + {plural(escondidos, "lead", "leads")}
          </button>
        )}
      </ColunaKanban>
    </div>
  );
}
