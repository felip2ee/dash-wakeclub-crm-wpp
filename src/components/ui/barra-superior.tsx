import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Barra branca do topo: título/trilha à esquerda (children), busca no meio, ações à direita.
export function BarraSuperior({
  busca,
  acoes,
  children,
  className,
}: {
  busca?: ReactNode;
  acoes?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex items-center gap-3 rounded-lg bg-card p-3 text-card-foreground shadow-cartao",
        className,
      )}
    >
      {children}
      <div className="min-w-0 flex-1">{busca}</div>
      {acoes && <div className="flex shrink-0 items-center gap-2">{acoes}</div>}
    </header>
  );
}
