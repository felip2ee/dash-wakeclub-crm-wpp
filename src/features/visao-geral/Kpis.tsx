import { Info } from "lucide-react";
import type { ComponentProps } from "react";

import { Kpi } from "@/components/ui/kpi";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { rotuloMes } from "@/features/dinheiro/periodo";
import { moeda, plural } from "@/lib/formato";
import type { ResumoDinheiro } from "@/server/dinheiro";

type Totais = {
  leadsAtivos: number;
  valorCheio: number;
  valorEsperado: number;
  probabilidade: number;
};

// O Kpi do design system não tem legenda: ela vai logo abaixo do cartão e a
// explicação do número fica no botão ⓘ, como no cartão antigo.
function KpiComLegenda({
  legenda,
  info,
  ...kpi
}: ComponentProps<typeof Kpi> & { legenda: string; info: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Kpi
        moeda
        {...kpi}
        acao={
          <Popover>
            <PopoverTrigger
              aria-label={`Sobre ${kpi.rotulo}`}
              className="-m-2.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
            >
              <Info aria-hidden className="h-4 w-4" />
            </PopoverTrigger>
            <PopoverContent className="max-w-xs text-sm">{info}</PopoverContent>
          </Popover>
        }
      />
      <p className="px-1 text-sm text-muted-foreground">{legenda}</p>
    </div>
  );
}

// Os quatro KPIs da referência 03: dois do pipeline (estado atual) e dois de vendas.
// Um só KPI em destaque escuro por linha (DESIGN.md do design system). Grade 2×2:
// em quatro colunas o número grande estoura com valores de seis dígitos.
export function Kpis({
  totais,
  vendas,
}: {
  totais: Totais | undefined;
  vendas: ResumoDinheiro | undefined;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {totais ? (
        <>
          <KpiComLegenda
            rotulo="Pipeline cheio"
            valor={totais.valorCheio}
            destaque="escuro"
            legenda={plural(totais.leadsAtivos, "lead ativo", "leads ativos")}
            info="Soma de horas estimadas × preço da hora dos leads que ainda podem fechar."
          />
          <KpiComLegenda
            rotulo="Estimativa realista"
            valor={totais.valorEsperado}
            legenda={`${totais.probabilidade}% de probabilidade`}
            info="Valor cheio × chance de fechar por etapa e temperatura."
          />
        </>
      ) : (
        <>
          <Skeleton className="h-40 rounded-lg" />
          <Skeleton className="h-40 rounded-lg" />
        </>
      )}
      {vendas ? (
        <>
          <KpiComLegenda
            rotulo="Vendido no período"
            valor={vendas.vendidoPeriodo.valor}
            legenda={`${plural(vendas.vendidoPeriodo.quantidade, "venda", "vendas")} · App ${moeda(vendas.vendidoPeriodo.valorApp)} · Direta ${moeda(vendas.vendidoPeriodo.valorDireta)}`}
            info="Vendas pagas no período escolhido; estornadas não contam."
          />
          <KpiComLegenda
            rotulo="Comissão a pagar dia 10"
            valor={vendas.comissaoAPagarDia10.valor}
            legenda={`Referente a ${rotuloMes(vendas.comissaoAPagarDia10.mes)}`}
            info="Comissão do mês anterior ainda não marcada como paga em Vendas e comissões."
          />
        </>
      ) : (
        <>
          <Skeleton className="h-40 rounded-lg" />
          <Skeleton className="h-40 rounded-lg" />
        </>
      )}
    </div>
  );
}
