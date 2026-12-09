import { CartaoTarefas } from "@/components/ui/cartao-tarefas";
import { Skeleton } from "@/components/ui/skeleton";
import { diaSP, rotuloMes } from "@/features/dinheiro/periodo";
import { moeda, plural } from "@/lib/formato";
import type { ResumoDinheiro } from "@/server/dinheiro";
import type { AlertasOperacao as Alertas } from "@/server/visao-geral";

type Alerta = {
  texto: string;
  acao?: {
    rotulo: string;
    to: "/aprovar" | "/pipeline" | "/configuracoes" | "/vendas";
    hash?: string;
    /** Sem nada a fazer, o item fica sem link. */
    mostrar: boolean;
  };
};

function montar(a: Alertas, comissao: ResumoDinheiro["comissaoAPagarDia10"] | undefined) {
  const fila = a.filaFalhas + a.filaAtrasados;
  const lista: Alerta[] = [
    {
      texto: `${plural(a.aprovacoesPendentes, "follow-up aguardando", "follow-ups aguardando")} sua aprovação.`,
      acao: {
        rotulo: `Revisar ${a.aprovacoesPendentes}`,
        to: "/aprovar",
        mostrar: a.aprovacoesPendentes > 0,
      },
    },
    {
      texto: `${plural(a.vendasSemDono, "venda", "vendas")} sem vínculo com um lead.`,
      acao: {
        rotulo: `Resolver ${a.vendasSemDono}`,
        to: "/vendas",
        hash: "sem-dono",
        mostrar: a.vendasSemDono > 0,
      },
    },
    {
      texto: `${plural(a.followupsEmAtraso, "lead", "leads")} com follow-up vencido há mais de 2 dias.`,
      acao: {
        rotulo: `Revisar ${a.followupsEmAtraso}`,
        to: "/pipeline",
        mostrar: a.followupsEmAtraso > 0,
      },
    },
    {
      texto: `${plural(a.filaFalhas, "falha", "falhas")} e ${plural(a.filaAtrasados, "evento atrasado", "eventos atrasados")}.`,
      acao: { rotulo: `Resolver ${fila}`, to: "/configuracoes", hash: "fila", mostrar: fila > 0 },
    },
  ];
  // A comissão do mês anterior sai no dia 10: daí em diante, o que não foi pago é atraso.
  if (comissao && comissao.valor > 0 && Number(diaSP().slice(8)) >= 10) {
    lista.unshift({
      texto: `Fechar ${rotuloMes(comissao.mes)}: ${moeda(comissao.valor)} ainda não marcado como pago.`,
      acao: { rotulo: "Fechar mês", to: "/vendas", hash: "fechamento", mostrar: true },
    });
  }
  return lista;
}

// "Pede ação" (referência CoreFlow): um item por alerta, com link para a tela que
// resolve; sem link quando não há o que fazer. O total conta os alertas com ação.
export function AlertasOperacao({
  alertas,
  comissao,
}: {
  alertas: Alertas | undefined;
  comissao: ResumoDinheiro["comissaoAPagarDia10"] | undefined;
}) {
  if (!alertas) return <Skeleton className="h-full min-h-72 rounded-lg" />;
  const lista = montar(alertas, comissao);
  return (
    <CartaoTarefas
      titulo="Pede ação"
      total={lista.filter((a) => a.acao?.mostrar).length}
      tarefas={lista.map(({ texto, acao }) => ({
        // A frase já leva o número; o detalhe diz o que fazer (ou que está em dia).
        titulo: texto,
        detalhe: acao?.mostrar ? acao.rotulo : "Em dia",
        href: acao?.mostrar ? `${acao.to}${acao.hash ? `#${acao.hash}` : ""}` : undefined,
      }))}
    />
  );
}
