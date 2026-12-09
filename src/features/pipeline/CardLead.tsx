import { Clock, MessageCircle } from "lucide-react";

import { ChipTemperatura } from "@/components/ui/chip-temperatura";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { CardKanban } from "@/components/ui/kanban";
import { OpportunityWorkspace } from "@/features/opportunities/OpportunityWorkspace";
import { dataHora, moeda } from "@/lib/formato";
import type { LeadPipeline } from "@/server/leads";

// Card do Pipeline (referência 04): nome, temperatura, dono, horas, valor cheio e saldo/aulas do aluno.
// O clique abre o mesmo OpportunityWorkspace do kanban; nada de arrastar. O CardKanban
// não tem asChild e não pode ir dentro de <button> (conteúdo de bloco), então um botão
// transparente cobre o cartão. Só um card por quadro vai em destaque (tinta); ali o texto
// secundário usa opacidade, nunca cor semântica.
export function CardLead({
  lead,
  progresso,
  destaque,
}: {
  lead: LeadPipeline;
  progresso: number | null;
  destaque: boolean;
}) {
  const aluno = lead.etiqueta === "Aluno com horas" || lead.etiqueta === "Aluno sem horas";
  const nome = lead.nome ?? "Sem nome";
  return (
    <Dialog>
      <div className="relative rounded-lg transition-transform hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        <CardKanban
          titulo={nome}
          descricao={lead.atendenteNome ? undefined : "Sem dono"}
          destaque={destaque}
          topo={
            lead.temperatura && (
              <ChipTemperatura temperatura={lead.temperatura} className="self-start" />
            )
          }
          progresso={progresso ?? undefined}
          pessoas={lead.atendenteNome ? [lead.atendenteNome] : undefined}
          contadores={[{ icone: MessageCircle, valor: lead.nToques, rotulo: "toques" }]}
          rodape={
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 opacity-80">
                  <Clock aria-hidden className="size-4 shrink-0" />
                  {/* Sem estimativa da IA o valor conta 1 h (valorCheio); mostra o mesmo. */}
                  <span title={lead.horasEstimadas === null ? "Sem estimativa da IA" : undefined}>
                    ~ {lead.horasEstimadas ?? 1} h
                  </span>
                </span>
                <span className="font-medium tabular-nums">{moeda(lead.valorCheio)}</span>
              </div>
              {aluno && (
                <div className="space-y-0.5 opacity-80">
                  <p>
                    {lead.saldoHoras === null
                      ? "saldo desconhecido"
                      : `${lead.saldoHoras} h restantes`}
                  </p>
                  {lead.proximaAulaEm && <p>próxima aula {dataHora(lead.proximaAulaEm)}</p>}
                  {lead.ultimaAulaEm && <p>última aula {dataHora(lead.ultimaAulaEm)}</p>}
                </div>
              )}
            </div>
          }
        />
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`Abrir ${nome}`}
            className="absolute inset-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          />
        </DialogTrigger>
      </div>
      <OpportunityWorkspace lead={lead} />
    </Dialog>
  );
}
