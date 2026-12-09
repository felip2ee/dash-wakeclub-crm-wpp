import { moeda, plural } from "@/lib/formato";
import type { ColunaPipeline } from "@/lib/pipeline";

type Coluna = Omit<ColunaPipeline<unknown>, "cards">;

// Funil da referência 03 nas etapas do CRM, como barras finas no acento: a barra é o
// valor cheio da etapa relativo à maior. "Encerrado" fica de fora: é saída do funil,
// não etapa (lista do docs/ref/README.md).
export function PipelinePorEtapa({ colunas }: { colunas: Coluna[] }) {
  const etapas = colunas.filter((c) => c.etapa !== "Encerrado");
  const maior = Math.max(0, ...etapas.map((c) => c.valorCheio));

  return (
    <section className="rounded-lg bg-card p-6 text-card-foreground shadow-cartao">
      <h2 className="text-2xl font-medium">Pipeline por etapa</h2>
      <p className="text-sm text-muted-foreground">
        Quantidade de leads, valor total do pipeline e valor esperado em cada etapa. A barra compara
        o valor cheio com o da maior etapa.
      </p>
      {etapas.every((c) => c.quantidade === 0) && (
        <p className="mt-3 text-sm text-muted-foreground">Nenhum lead no funil ainda.</p>
      )}
      <ol className="mt-5 space-y-4">
        {etapas.map((c) => (
          <li key={c.etapa} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-sm">
              <span className="font-medium">
                {c.etapa}{" "}
                <span className="font-normal text-muted-foreground">
                  · {plural(c.quantidade, "lead", "leads")}
                </span>
              </span>
              <span className="tabular-nums">
                {moeda(c.valorCheio)}
                <span className="text-muted-foreground"> · esperado {moeda(c.valorEsperado)}</span>
              </span>
            </div>
            <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-acento"
                style={{ width: `${maior > 0 ? (c.valorCheio / maior) * 100 : 0}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
