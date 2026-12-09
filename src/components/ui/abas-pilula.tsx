import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

export function AbasPilula<T extends string>({
  opcoes,
  valor,
  onChange,
}: {
  opcoes: { valor: T; rotulo: string }[];
  valor: T;
  onChange: (v: T) => void;
}) {
  const lista = useRef<HTMLDivElement>(null);

  function aoTeclar(e: KeyboardEvent, i: number) {
    const passo = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!passo) return;
    e.preventDefault();
    const j = (i + passo + opcoes.length) % opcoes.length;
    onChange(opcoes[j].valor);
    lista.current?.querySelectorAll<HTMLElement>("[role=tab]")[j]?.focus();
  }

  return (
    <div ref={lista} role="tablist" className="inline-flex gap-1 rounded-full bg-muted p-1">
      {opcoes.map((o, i) => (
        <button
          key={o.valor}
          type="button"
          role="tab"
          aria-selected={o.valor === valor}
          tabIndex={o.valor === valor ? 0 : -1}
          onClick={() => onChange(o.valor)}
          onKeyDown={(e) => aoTeclar(e, i)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
            o.valor === valor
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.rotulo}
        </button>
      ))}
    </div>
  );
}
