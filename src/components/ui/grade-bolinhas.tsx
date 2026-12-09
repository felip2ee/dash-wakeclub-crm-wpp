import { cn } from "@/lib/utils";
import { distribuirBolinhas } from "@/lib/graficos";

export function GradeBolinhas({ pct, rotulo }: { pct: number; rotulo: string }) {
  const valor = Number.isFinite(pct) ? Math.min(100, Math.max(0, Math.round(pct))) : 0;
  return (
    <div role="img" aria-label={`${rotulo}: ${valor}%`} className="space-y-2">
      <div className="grid grid-cols-8 gap-2" aria-hidden>
        {distribuirBolinhas(valor).map((b, i) => (
          <span
            key={i}
            className={cn("size-4 rounded-full", b === "cheia" ? "bg-acento" : "bg-muted")}
          />
        ))}
      </div>
      <p className="text-sm font-medium" aria-hidden>
        {rotulo} <span className="text-muted-foreground">{valor}%</span>
      </p>
    </div>
  );
}
