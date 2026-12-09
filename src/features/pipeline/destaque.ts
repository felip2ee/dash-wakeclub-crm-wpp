// Um só cartão em destaque por quadro (DESIGN.md do design system): o lead quente de
// maior valor cheio entre os cards que aparecem sem expandir a coluna. Destaque escondido
// atrás do "+ n leads" ninguém vê, e expandir a coluna não pode mudá-lo de lugar.

// Coluna grande demais vira rolagem infinita; mostra as primeiras e um "+ n leads" (referência 05).
export const VISIVEIS = 20;

type Card = { id: string; temperatura: string | null; valorCheio: number };

export function leadEmDestaque(colunas: { cards: Card[] }[]): string | null {
  let melhor: Card | null = null;
  for (const card of colunas.flatMap((c) => c.cards.slice(0, VISIVEIS))) {
    if (card.temperatura === "quente" && (!melhor || card.valorCheio > melhor.valorCheio)) {
      melhor = card;
    }
  }
  return melhor?.id ?? null;
}
