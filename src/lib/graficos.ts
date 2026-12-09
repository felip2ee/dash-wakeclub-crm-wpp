export type EtapaFunil = { rotulo: string; quantidade: number };

const pct = (parte: number, base: number) => (base > 0 ? Math.round((parte / base) * 100) : 0);

export function etapasDoFunil(etapas: EtapaFunil[]) {
  const topo = etapas[0]?.quantidade ?? 0;
  return etapas.map((e, i) => ({
    ...e,
    pctDoAnterior: i === 0 ? pct(e.quantidade, topo) : pct(e.quantidade, etapas[i - 1].quantidade),
    pctDoTopo: pct(e.quantidade, topo),
  }));
}

export function distribuirBolinhas(p: number, total = 24): ("cheia" | "vazia")[] {
  const cheias = Number.isNaN(p) ? 0 : Math.min(total, Math.max(0, Math.round((p * total) / 100)));
  return Array.from({ length: total }, (_, i) => (i < cheias ? "cheia" : "vazia"));
}
