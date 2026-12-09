import { Clock } from "lucide-react";

import { ChipVariacao } from "@/components/ui/chip";
import { Skeleton } from "@/components/ui/skeleton";
import { textoMinutos } from "@/lib/formato";
import { variacaoPct } from "@/lib/numeros";
import type { ResumoComercial } from "@/server/comercial";

// Tempo de primeira resposta e leads novos ainda sem resposta (spec §4.3).
export function Atendimento({ comercial }: { comercial: ResumoComercial | undefined }) {
  const a = comercial?.atendimento;
  return (
    <section className="h-full rounded-lg bg-card p-6 text-card-foreground shadow-cartao">
      <header className="flex items-start gap-3">
        <Clock aria-hidden className="mt-0.5 h-6 w-6 shrink-0" />
        <div>
          <h2 className="font-display text-lg font-semibold">Atendimento</h2>
          <p className="text-sm text-muted-foreground">Velocidade com os leads novos</p>
        </div>
      </header>
      {a ? (
        <dl className="mt-4 grid grid-cols-2 gap-4 xl:grid-cols-1">
          <div>
            <dt className="text-sm font-medium">Primeira resposta (mediana)</dt>
            <dd className="flex flex-wrap items-center gap-2">
              <span className="font-display text-2xl font-bold tabular-nums">
                {textoMinutos(a.medianaPrimeiraRespostaMin.atual)}
              </span>
              {/* Tempo menor é melhor: queda fica verde. */}
              {a.medianaPrimeiraRespostaMin.atual !== null &&
                a.medianaPrimeiraRespostaMin.anterior !== null && (
                  <ChipVariacao
                    pct={variacaoPct(
                      a.medianaPrimeiraRespostaMin.atual,
                      a.medianaPrimeiraRespostaMin.anterior,
                    )}
                    inverter
                  />
                )}
            </dd>
            <dd className="text-xs text-muted-foreground">
              antes: {textoMinutos(a.medianaPrimeiraRespostaMin.anterior)}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium">Leads novos sem resposta</dt>
            <dd className="font-display text-2xl font-bold tabular-nums">{a.semResposta}</dd>
          </div>
        </dl>
      ) : (
        <Skeleton className="mt-4 h-24 rounded-lg" />
      )}
    </section>
  );
}
