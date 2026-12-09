import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { PilhaAvatares } from "@/components/ui/avatares";
import { Contador } from "@/components/ui/chip";
import { Progresso } from "@/components/ui/progresso";

export function ColunaKanban({
  titulo,
  quantidade,
  children,
}: {
  titulo: string;
  quantidade: number;
  children: ReactNode;
}) {
  return (
    <section className="flex w-72 shrink-0 flex-col gap-3">
      <h3 className="flex items-center gap-2 text-2xl font-medium">
        {titulo}
        <Contador n={quantidade} />
      </h3>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

// destaque inverte o cartão (tinta). Texto secundário usa opacidade 80%, testada nas duas superfícies.
// relative: prende os sr-only dos contadores; sem ele vazam de um quadro com rolagem e alargam a página no celular.
export function CardKanban({
  titulo,
  descricao,
  progresso,
  pessoas,
  contadores,
  destaque = false,
  topo,
  rodape,
}: {
  titulo: string;
  descricao?: string;
  progresso?: number;
  pessoas?: string[];
  contadores?: { icone: LucideIcon; valor: number; rotulo: string }[];
  destaque?: boolean;
  topo?: ReactNode;
  rodape?: ReactNode;
}) {
  return (
    <article
      className={cn(
        "relative flex flex-col gap-3 rounded-lg p-4",
        destaque
          ? "bg-primary text-primary-foreground"
          : "bg-card text-card-foreground shadow-cartao",
      )}
    >
      {topo}
      <h4 className="font-medium">{titulo}</h4>
      {descricao && <p className="text-sm opacity-80">{descricao}</p>}
      {progresso != null && (
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs opacity-80">
            <span>Progresso</span>
            <span className="tabular-nums">
              {Math.round(Math.min(100, Math.max(0, progresso)))}%
            </span>
          </div>
          <Progresso valor={progresso} />
        </div>
      )}
      {pessoas?.length || contadores?.length ? (
        <div className="flex items-center justify-between gap-2">
          {pessoas?.length ? <PilhaAvatares nomes={pessoas} max={3} /> : <span />}
          {contadores?.length ? (
            <ul className="flex items-center gap-3 text-xs opacity-80">
              {contadores.map(({ icone: Icone, valor, rotulo }) => (
                <li key={rotulo} className="flex items-center gap-1 tabular-nums">
                  <Icone aria-hidden className="size-4" />
                  <span className="sr-only">{rotulo}:</span>
                  {valor}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
      {rodape}
    </article>
  );
}
