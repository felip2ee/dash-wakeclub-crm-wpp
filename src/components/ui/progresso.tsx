export function Progresso({ valor, rotulo }: { valor: number; rotulo?: string }) {
  const v = Math.min(100, Math.max(0, valor));
  return (
    <div className="space-y-1.5">
      {rotulo && (
        <div className="flex justify-between text-sm">
          <span>{rotulo}</span>
          <span className="tabular-nums text-muted-foreground">{Math.round(v)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-label={rotulo ?? "Progresso"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v)}
        className="h-2 overflow-hidden rounded-full bg-muted"
      >
        <div className="h-full rounded-full bg-acento" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}
