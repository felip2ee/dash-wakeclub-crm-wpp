import { BarrasHachuradas } from "@/components/ui/barras-hachuradas";
import { Skeleton } from "@/components/ui/skeleton";
import { diaCurto } from "@/lib/formato";
import type { PontoDia } from "@/server/comercial";

// Vendas pagas por dia contra a meta diária. A meta é contagem de vendas
// (`meta_vendas_dia`), por isso o gráfico compara vendas, não faturamento.
export function FaturamentoDiario({ serie }: { serie: PontoDia[] | undefined }) {
  const vazio = serie !== undefined && serie.every((p) => p.vendas === 0);
  return (
    <section className="flex flex-col gap-4 rounded-lg bg-card p-6 text-card-foreground shadow-cartao">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-medium">Vendas por dia × meta</h2>
        <p className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-full bg-chart-1" /> Vendas pagas
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-full border border-chart-2 bg-hachura" />{" "}
            Meta do dia
          </span>
        </p>
      </div>
      {!serie && <Skeleton className="h-56 rounded-lg" />}
      {vazio && (
        <p className="grid h-56 place-items-center rounded-lg bg-muted text-sm text-muted-foreground">
          Sem vendas no período
        </p>
      )}
      {serie && !vazio && (
        // Períodos longos rolam dentro do cartão para as barras não sumirem no celular.
        <div
          tabIndex={0}
          role="region"
          aria-label="Vendas por dia × meta"
          className="-mx-2 overflow-x-auto rounded-md px-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div style={{ minWidth: `${serie.length * 1.75}rem` }}>
            <BarrasHachuradas
              rotulo="Vendas pagas por dia e meta do dia"
              rotulos={{ real: "Vendas pagas", previsto: "Meta do dia" }}
              dados={serie.map((p) => ({
                rotulo: diaCurto(p.dia),
                real: p.vendas,
                previsto: p.meta,
              }))}
            />
          </div>
        </div>
      )}
    </section>
  );
}
