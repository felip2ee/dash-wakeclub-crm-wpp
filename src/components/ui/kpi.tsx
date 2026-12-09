import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { partesDoNumero } from "@/lib/numeros";
import { ChipVariacao } from "@/components/ui/chip";

const destaques = {
  claro: "bg-card text-card-foreground shadow-cartao",
  escuro: "bg-primary text-primary-foreground",
  acento: "bg-acento text-acento-foreground",
} as const;

export function Kpi({
  rotulo,
  valor,
  moeda,
  variacao,
  inverterVariacao,
  sufixo,
  destaque = "claro",
  acao,
}: {
  rotulo: string;
  valor: number;
  moeda?: boolean;
  variacao?: number | null;
  inverterVariacao?: boolean;
  sufixo?: string;
  destaque?: keyof typeof destaques;
  acao?: ReactNode;
}) {
  const { inteiro, decimais } = partesDoNumero(valor, { moeda });
  return (
    <div className={cn("flex flex-col gap-3 rounded-lg p-6", destaques[destaque])}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium opacity-80">{rotulo}</p>
        {acao}
      </div>
      <p className="numero-grande text-5xl">
        {inteiro}
        {decimais && <span className="decimais">{decimais}</span>}
        {sufixo && <span className="ml-1 text-xl opacity-80">{sufixo}</span>}
      </p>
      {variacao != null && (
        <div>
          <ChipVariacao pct={variacao} inverter={inverterVariacao} />
        </div>
      )}
    </div>
  );
}
