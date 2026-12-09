// Um só cartão em destaque por quadro (DESIGN.md do design system): o lead quente de
// maior valor cheio entre todas as colunas, inclusive os escondidos atrás do "+ n leads".
type Card = { id: string; temperatura: string | null; valorCheio: number };

export function leadEmDestaque(colunas: { cards: Card[] }[]): string | null {
  let melhor: Card | null = null;
  for (const card of colunas.flatMap((c) => c.cards)) {
    if (card.temperatura === "quente" && (!melhor || card.valorCheio > melhor.valorCheio)) {
      melhor = card;
    }
  }
  return melhor?.id ?? null;
}
