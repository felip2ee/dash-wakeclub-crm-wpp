import { etapasDoFunil } from "@/lib/graficos";

const TONS = ["var(--acento-suave)", "var(--acento)", "var(--acento-forte)"];
const padrao = (v: number) => new Intl.NumberFormat("pt-BR").format(v);
const W = 100;
const H = 100;

// Altura relativa (0..1) da etapa; sem base, a forma fica vazia (nunca NaN).
function alturas(qtds: number[]) {
  const topo = qtds[0] ?? 0;
  return qtds.map((q) => (topo > 0 ? Math.max(0, Math.min(1, q / topo)) : 0));
}

// Curva suave simétrica (em torno de y=50); hs tem um ponto por início de etapa mais o fim; escala 1 = banda inteira.
function caminho(hs: number[], escala: number) {
  const n = hs.length;
  const x = (i: number) => (i / (n - 1)) * W;
  const yTop = (i: number) => 50 - 50 * hs[i] * escala;
  const yBot = (i: number) => 50 + 50 * hs[i] * escala;
  const curva = (y: (i: number) => number, de: number, ate: number) => {
    let d = "";
    const passo = de < ate ? 1 : -1;
    for (let i = de; i !== ate; i += passo) {
      const mx = (x(i) + x(i + passo)) / 2;
      d += ` C ${mx} ${y(i)}, ${mx} ${y(i + passo)}, ${x(i + passo)} ${y(i + passo)}`;
    }
    return d;
  };
  return `M ${x(0)} ${yTop(0)}${curva(yTop, 0, n - 1)} L ${x(n - 1)} ${yBot(n - 1)}${curva(yBot, n - 1, 0)} Z`;
}

export function Funil({
  etapas,
  formatar = padrao,
  rotulo = "Funil de conversão",
}: {
  etapas: { rotulo: string; quantidade: number }[];
  formatar?: (v: number) => string;
  rotulo?: string;
}) {
  const dados = etapasDoFunil(etapas);
  const vazio = dados.length === 0 || dados[0].quantidade === 0;
  const hs = alturas(dados.map((e) => e.quantidade));
  const n = dados.length;
  return (
    // relative: prende o sr-only da tabela; sem ele vaza e alarga a página no celular.
    <figure className="relative space-y-2">
      <div aria-hidden className="relative">
        <div className="grid" style={{ gridTemplateColumns: `repeat(${n || 1}, 1fr)` }}>
          {dados.map((e) => (
            <div key={e.rotulo} className="px-1 text-xs">
              {/* min-h-8 + line-clamp-2: rótulo longo quebra sem empurrar o número; todos os números alinham. */}
              <p className="line-clamp-2 min-h-8 break-words sm:min-h-0 text-muted-foreground">
                {e.rotulo}
              </p>
              <p className="numero-grande text-lg">{formatar(e.quantidade)}</p>
            </div>
          ))}
        </div>
        <div className="relative mt-2 h-48">
          {!vazio && (
            <svg
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              {TONS.map((tom, t) => (
                <path key={tom} d={caminho([...hs, hs[n - 1]], 1 - t * 0.3)} fill={tom} />
              ))}
              {dados.slice(1).map((e, i) => (
                <line
                  key={e.rotulo}
                  x1={((i + 1) / n) * W}
                  x2={((i + 1) / n) * W}
                  y1={0}
                  y2={H}
                  stroke="var(--background)"
                  strokeWidth={0.6}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
          )}
          {vazio && (
            <div className="absolute inset-0 grid place-items-center rounded-lg bg-hachura text-border">
              <p className="rounded-full bg-card px-3 py-1 text-sm text-muted-foreground">
                Sem dados no período
              </p>
            </div>
          )}
          {!vazio &&
            dados.slice(1).map((e, i) => (
              <span
                key={e.rotulo}
                style={{ left: `${((i + 1) / n) * 100}%` }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-2 py-0.5 text-xs font-medium text-acento-foreground shadow-cartao"
              >
                {e.pctDoAnterior}%
              </span>
            ))}
        </div>
      </div>
      <table className="sr-only">
        <caption>{rotulo}</caption>
        <thead>
          <tr>
            <th scope="col">Etapa</th>
            <th scope="col">Quantidade</th>
            <th scope="col">% da etapa anterior</th>
          </tr>
        </thead>
        <tbody>
          {dados.map((e) => (
            <tr key={e.rotulo}>
              <th scope="row">{e.rotulo}</th>
              <td>{formatar(e.quantidade)}</td>
              <td>{e.pctDoAnterior}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
