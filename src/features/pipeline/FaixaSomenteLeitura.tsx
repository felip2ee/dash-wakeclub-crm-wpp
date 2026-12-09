import { Sparkles } from "lucide-react";

import { ChipStatus } from "@/components/ui/chip";

// Faixa acima das colunas (referência 04): o Pipeline é espelho; quem move as
// etapas é a IA (qualificador), por isso não há arrastar card.
export function FaixaSomenteLeitura() {
  return (
    <section className="flex flex-wrap items-center gap-3 rounded-lg bg-card p-6 text-card-foreground shadow-cartao">
      <div className="min-w-0 flex-1 basis-60">
        <h2 className="text-2xl font-medium">Pipeline de vendas</h2>
        <p className="text-sm text-muted-foreground">
          Leads organizados por etapa, com valores cheios e esperados
        </p>
      </div>
      <ChipStatus tom="acento">
        <Sparkles aria-hidden className="size-3.5" />
        Somente leitura · etapas atualizadas pela IA
      </ChipStatus>
    </section>
  );
}
