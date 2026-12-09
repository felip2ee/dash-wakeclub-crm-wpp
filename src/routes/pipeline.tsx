import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, ChevronDown, TriangleAlert, UserRound } from "lucide-react";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { mesCorrente } from "@/features/dinheiro/periodo";
import { ColunaEtapa } from "@/features/pipeline/ColunaEtapa";
import { leadEmDestaque } from "@/features/pipeline/destaque";
import { FaixaSomenteLeitura } from "@/features/pipeline/FaixaSomenteLeitura";
import { Kpis } from "@/features/visao-geral/Kpis";
import { PipelinePorEtapa } from "@/features/visao-geral/PipelinePorEtapa";
import { listarVendedoresAprovacao } from "@/server/aprovacao";
import { exigirAdmin } from "@/server/auth";
import { getResumoDinheiro } from "@/server/dinheiro";
import { getPipeline } from "@/server/leads";

export const Route = createFileRoute("/pipeline")({
  beforeLoad: async () => ({ sessao: await exigirAdmin() }),
  head: () => ({ meta: [{ title: "Pipeline — Wake Club" }] }),
  component: PipelinePage,
});

// Espelho do CRM: sem recarregar, a tela congela no primeiro estado (igual ao kanban).
const RECARREGAR_A_CADA_MS = 30_000;
const TODOS = "todos";

// Pipeline (referência 04): KPIs, faixa somente leitura e colunas por etapa.
function PipelinePage() {
  const [vendedor, setVendedor] = useState(TODOS);
  const vendedorId = vendedor === TODOS ? undefined : vendedor;
  const pipeline = useQuery({
    queryKey: ["pipeline", vendedorId],
    queryFn: () => getPipeline({ data: { vendedorId } }),
    refetchInterval: RECARREGAR_A_CADA_MS,
  });
  const vendedores = useQuery({
    queryKey: ["vendedores"],
    queryFn: () => listarVendedoresAprovacao(),
  });
  // Vendas do mês corrente: o Pipeline não tem filtro de período.
  const dinheiro = useQuery({
    queryKey: ["visao-geral", "pipeline", vendedorId],
    queryFn: () => getResumoDinheiro({ data: { periodo: mesCorrente(), vendedorId } }),
    refetchInterval: RECARREGAR_A_CADA_MS,
  });
  const totais = pipeline.data?.totais;
  const destaqueId = pipeline.data ? leadEmDestaque(pipeline.data.colunas) : null;

  return (
    <div className="space-y-5 px-4 py-6 md:px-6">
      <header>
        <h1 className="font-display text-3xl font-bold">Pipeline</h1>
        <p className="text-muted-foreground">
          Acompanhe os leads por etapa, valores e previsão de vendas
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        {/* O pipeline é sempre o estado atual; os KPIs de venda contam o mês corrente. */}
        <button
          type="button"
          disabled
          title="O pipeline é sempre o estado atual; as vendas contam o mês corrente"
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-4 text-sm shadow-cartao disabled:cursor-not-allowed disabled:opacity-70"
        >
          <CalendarDays aria-hidden className="h-4 w-4" />
          <span className="font-semibold">Período:</span> estado atual
          <ChevronDown aria-hidden className="h-4 w-4" />
        </button>
        <Select value={vendedor} onValueChange={setVendedor}>
          <SelectTrigger
            aria-label="Vendedor"
            className="min-h-11 w-auto gap-2 rounded-full bg-card px-4 shadow-cartao"
          >
            <UserRound aria-hidden className="h-4 w-4" />
            <span className="font-semibold">Vendedor:</span>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={TODOS}>Todos os vendedores</SelectItem>
            {vendedores.data?.map((v) => (
              <SelectItem key={v.id} value={v.id}>
                {v.nome}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Os mesmos KPIs da Visão geral; aqui o período das vendas é o mês corrente. */}
      <Kpis totais={totais} vendas={dinheiro.data} />
      {dinheiro.isError && (
        <p role="alert" className="text-sm text-destructive">
          Não deu para carregar as vendas do mês.
        </p>
      )}

      {pipeline.data ? (
        <PipelinePorEtapa colunas={pipeline.data.colunas} />
      ) : (
        <Skeleton className="h-48 rounded-lg" />
      )}

      <FaixaSomenteLeitura />

      {pipeline.isError ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center"
        >
          <TriangleAlert aria-hidden className="mx-auto h-8 w-8 text-destructive" />
          <p className="mt-2 font-semibold">Não deu para carregar o pipeline</p>
          <button
            type="button"
            onClick={() => void pipeline.refetch()}
            className="mt-3 min-h-11 rounded-full border border-border px-4 text-sm font-medium hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Tentar de novo
          </button>
        </div>
      ) : !pipeline.data ? (
        <div className="flex gap-3 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-96 w-72 shrink-0 rounded-lg" />
          ))}
        </div>
      ) : (
        <>
          {pipeline.data.colunas.every((c) => c.quantidade === 0) && (
            <p className="text-center text-sm text-muted-foreground">
              Nenhum lead {vendedorId ? "deste vendedor" : "no CRM"} ainda.
            </p>
          )}
          {/* Celular: uma coluna por vez, com encaixe na rolagem horizontal. */}
          {/* Região focável: quem usa teclado rola o quadro com as setas. */}
          <div
            tabIndex={0}
            role="region"
            aria-label="Colunas do pipeline"
            className="-mx-4 flex snap-x snap-mandatory scroll-px-4 items-start gap-6 overflow-x-auto px-4 pt-1 pb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:-mx-6 md:scroll-px-6 md:px-6"
          >
            {pipeline.data.colunas.map((coluna) => (
              <ColunaEtapa key={coluna.etapa} coluna={coluna} destaqueId={destaqueId} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
