import { Info } from "lucide-react";
import type { ReactNode } from "react";

import { GradeBolinhas } from "@/components/ui/grade-bolinhas";
import { Kpi } from "@/components/ui/kpi";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { moeda, plural } from "@/lib/formato";
import { variacaoPct } from "@/lib/numeros";
import type { ResumoComercial } from "@/server/comercial";

// Botão ⓘ com a explicação do número, como no cartão antigo.
function Sobre({ rotulo, info }: { rotulo: string; info: string }) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label={`Sobre ${rotulo}`}
        className="-m-2.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
      >
        <Info aria-hidden className="h-4 w-4" />
      </PopoverTrigger>
      <PopoverContent className="max-w-xs text-sm">{info}</PopoverContent>
    </Popover>
  );
}

// O Kpi do design system não tem legenda: ela vai logo abaixo do cartão.
function ComLegenda({ legenda, children }: { legenda: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      {children}
      <p className="px-1 text-sm text-muted-foreground">{legenda}</p>
    </div>
  );
}

// Os quatro KPIs comerciais (spec visão comercial §4.3): faturamento, vendas × meta,
// leads novos e conversão da coorte; abaixo, o que veio de clientes existentes.
// Grade 2×2: valores em R$ de 6 dígitos não cabem em 4 colunas (Kpi usa text-5xl sem quebra).
export function KpisComerciais({ comercial }: { comercial: ResumoComercial | undefined }) {
  if (!comercial) {
    return (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-40 rounded-lg" />
        ))}
      </div>
    );
  }
  const { meta, vendas, leadsNovos, coorte, clientesExistentes } = comercial;
  const projecao = meta.projecaoMes === null ? "" : ` · projeção ${meta.projecaoMes} no mês`;
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Único destaque escuro da tela (DESIGN.md). */}
        <ComLegenda
          legenda={`App ${moeda(vendas.faturadoApp)} · Direta ${moeda(vendas.faturadoDireta)}`}
        >
          <Kpi
            rotulo="Faturamento"
            valor={vendas.faturamento.atual}
            moeda
            destaque="escuro"
            variacao={variacaoPct(vendas.faturamento.atual, vendas.faturamento.anterior)}
            acao={
              <Sobre
                rotulo="Faturamento"
                info="Vendas pagas no período escolhido; estornadas não contam. A variação compara com os mesmos dias imediatamente antes."
              />
            }
          />
        </ComLegenda>
        <ComLegenda legenda={`${meta.atingidoPct}% da meta de ${meta.periodo}${projecao}`}>
          <Kpi
            rotulo="Vendas × meta"
            valor={vendas.quantidade.atual}
            sufixo={`de ${meta.periodo}`}
            variacao={variacaoPct(vendas.quantidade.atual, vendas.quantidade.anterior)}
            acao={
              <Sobre
                rotulo="Vendas × meta"
                info={`Meta de ${plural(meta.porDia, "venda", "vendas")} por dia × dias do período, contando hoje. A projeção do mês só aparece no mês corrente.`}
              />
            }
          />
        </ComLegenda>
        <ComLegenda legenda={`Período anterior: ${leadsNovos.anterior}`}>
          <Kpi
            rotulo="Leads novos"
            valor={leadsNovos.atual}
            variacao={variacaoPct(leadsNovos.atual, leadsNovos.anterior)}
            acao={
              <Sobre
                rotulo="Leads novos"
                info="Lead cuja primeira mensagem recebida caiu no período."
              />
            }
          />
        </ComLegenda>
        {/* Sem variação: a coorte anterior teve mais tempo para converter (spec §8). */}
        <ComLegenda legenda={`${coorte.compraram} de ${leadsNovos.atual} compraram até hoje`}>
          <div className="flex h-full flex-col gap-3 rounded-lg bg-card p-6 text-card-foreground shadow-cartao">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium opacity-80">Conversão da coorte</p>
              <Sobre
                rotulo="Conversão da coorte"
                info="Lead que chegou no período e comprou em qualquer data; sem comparação porque a coorte anterior teve mais tempo"
              />
            </div>
            <GradeBolinhas pct={coorte.conversaoPct} rotulo="Compraram" />
          </div>
        </ComLegenda>
      </div>
      <p className="text-sm text-muted-foreground">
        Clientes existentes: {plural(clientesExistentes.quantidade, "venda", "vendas")} ·{" "}
        {moeda(clientesExistentes.faturamento)} (recompra ou novo pacote; fora da conversão)
      </p>
    </div>
  );
}
