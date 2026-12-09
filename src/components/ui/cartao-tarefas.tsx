import type { ReactNode } from "react";
import { ChipVariacao } from "@/components/ui/chip";
import { Progresso } from "@/components/ui/progresso";

type Tarefa = { titulo: string; detalhe: string; progresso?: number; href?: string };
export type RenderLinkTarefa = (
  tarefa: Tarefa,
  conteudo: ReactNode,
  props: { className: string },
) => ReactNode;

const classeLink =
  "-mx-2 block min-h-11 space-y-2 rounded-md p-2 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring";

export function CartaoTarefas({
  titulo,
  total,
  variacao,
  tarefas,
  acao,
  renderLink,
}: {
  titulo: string;
  total: number;
  variacao?: number | null;
  tarefas: Tarefa[];
  acao?: ReactNode;
  // Para usar o Link do roteador do app; sem ele, <a href>.
  renderLink?: RenderLinkTarefa;
}) {
  return (
    <section className="flex flex-col gap-4 rounded-lg bg-card p-6 text-card-foreground shadow-cartao">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium">{titulo}</h3>
        {acao}
      </div>
      <div className="flex items-center gap-3">
        <p className="numero-grande text-4xl">{total.toLocaleString("pt-BR")}</p>
        <ChipVariacao pct={variacao ?? null} />
      </div>
      <ul className="divide-y divide-border">
        {tarefas.map((t, i) => {
          const conteudo = (
            <>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium">{t.titulo}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{t.detalhe}</span>
              </div>
              {t.progresso != null && <Progresso valor={t.progresso} />}
            </>
          );
          return (
            <li key={`${i}-${t.titulo}`} className="py-2">
              {t.href ? (
                renderLink ? (
                  renderLink(t, conteudo, { className: classeLink })
                ) : (
                  <a href={t.href} className={classeLink}>
                    {conteudo}
                  </a>
                )
              ) : (
                <div className="space-y-2 py-2">{conteudo}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
