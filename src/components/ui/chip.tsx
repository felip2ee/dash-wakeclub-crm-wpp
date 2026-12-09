import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium tabular-nums";

const tons = {
  neutro: "bg-muted text-foreground",
  sucesso: "bg-success text-success-foreground",
  alerta: "bg-warning text-warning-foreground",
  erro: "bg-destructive text-destructive-foreground",
  acento: "bg-acento text-acento-foreground",
} as const;

// pct null não renderiza nada; sinal, seta e aria-label levam o sentido além da cor.
export function ChipVariacao({
  pct,
  inverter = false,
}: {
  pct: number | null;
  inverter?: boolean;
}) {
  if (pct === null || !Number.isFinite(pct)) return null;
  const arred = Math.round(pct * 10) / 10;
  if (arred === 0) {
    return (
      <span role="img" aria-label="estável" className={cn(base, tons.neutro)}>
        0%
      </span>
    );
  }
  const sobe = pct >= 0;
  const bom = sobe !== inverter;
  const valor = Math.abs(arred).toLocaleString("pt-BR");
  const Seta = sobe ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      role="img"
      aria-label={`${sobe ? "alta" : "queda"} de ${valor}%`}
      className={cn(
        base,
        bom ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground",
      )}
    >
      <Seta aria-hidden className="size-3.5" />
      {sobe ? "+" : "−"}
      {valor}%
    </span>
  );
}

export function ChipStatus({ tom, children }: { tom: keyof typeof tons; children: ReactNode }) {
  return <span className={cn(base, tons[tom])}>{children}</span>;
}

export function Contador({ n }: { n: number }) {
  return (
    <span className="inline-flex size-6 items-center justify-center rounded-full bg-primary text-xs font-medium tabular-nums text-primary-foreground">
      {n}
    </span>
  );
}
