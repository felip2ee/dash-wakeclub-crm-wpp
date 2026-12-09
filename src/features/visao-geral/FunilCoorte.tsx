import { Funil } from "@/components/ui/funil";
import { Skeleton } from "@/components/ui/skeleton";
import type { EtapaFunil } from "@/server/comercial";

// Funil da coorte do período (Novos → Compraram); o banco não guarda histórico de etapa,
// então cada lead conta até a etapa em que está hoje (ou até a compra).
export function FunilCoorte({ funil }: { funil: EtapaFunil[] | undefined }) {
  const vazio = funil !== undefined && funil.every((e) => e.quantidade === 0);
  return (
    // relative + overflow-hidden: a tabela sr-only do Funil (absolute, tabela não encolhe a 1px)
    // vazava 5px à direita no celular e criava rolagem horizontal na página.
    <section className="relative flex h-full flex-col gap-4 overflow-hidden rounded-lg bg-card p-6 text-card-foreground shadow-cartao">
      <h2 className="text-sm font-medium">Funil da coorte</h2>
      {!funil && <Skeleton className="h-60 rounded-lg" />}
      {vazio && (
        <p className="grid h-60 place-items-center rounded-lg bg-muted text-sm text-muted-foreground">
          Sem leads no período
        </p>
      )}
      {funil && !vazio && <Funil etapas={funil} rotulo="Funil da coorte do período" />}
      <p className="text-xs text-muted-foreground">
        Etapa atual dos leads que chegaram no período.
      </p>
    </section>
  );
}
