export function partesDoNumero(
  valor: number,
  { moeda = false, casas = moeda ? 2 : 0 }: { moeda?: boolean; casas?: number },
): { inteiro: string; decimais: string | null } {
  const texto = new Intl.NumberFormat("pt-BR", {
    ...(moeda && { style: "currency", currency: "BRL" }),
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  }).format(valor);
  const i = texto.lastIndexOf(",");
  return i < 0
    ? { inteiro: texto, decimais: null }
    : { inteiro: texto.slice(0, i), decimais: texto.slice(i) };
}

// Variação percentual; null quando não há base de comparação (nunca um 0% falso).
export function variacaoPct(atual: number, anterior: number): number | null {
  return anterior === 0 ? null : ((atual - anterior) / anterior) * 100;
}
