const iniciais = (nome: string) =>
  nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

const bola =
  "inline-flex size-8 items-center justify-center rounded-full border-2 border-card text-xs font-medium";

export function PilhaAvatares({ nomes, max = 4 }: { nomes: string[]; max?: number }) {
  const resto = nomes.length - max;
  return (
    <div className="flex -space-x-2">
      {nomes.slice(0, max).map((n) => (
        <span
          key={n}
          role="img"
          title={n}
          aria-label={n}
          className={`${bola} bg-acento text-acento-foreground`}
        >
          {iniciais(n)}
        </span>
      ))}
      {resto > 0 && (
        <span
          role="img"
          aria-label={`mais ${resto}`}
          className={`${bola} bg-primary text-primary-foreground`}
        >
          +{resto}
        </span>
      )}
    </div>
  );
}
