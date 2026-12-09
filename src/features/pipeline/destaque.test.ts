import { expect, test } from "bun:test";

import { leadEmDestaque, VISIVEIS } from "./destaque";

const lead = (id: string, temperatura: string | null, valorCheio: number) => ({
  id,
  temperatura,
  valorCheio,
});

test("o quente de maior valor cheio entre as colunas é o único destaque", () => {
  const colunas = [
    { cards: [lead("a", "quente", 500), lead("b", "morno", 9000)] },
    { cards: [lead("c", "quente", 1200), lead("d", "quente", 800)] },
  ];
  expect(leadEmDestaque(colunas)).toBe("c");
});

test("sem lead quente, nenhum destaque", () => {
  expect(leadEmDestaque([{ cards: [lead("a", "frio", 100), lead("b", null, 50)] }])).toBeNull();
  expect(leadEmDestaque([])).toBeNull();
});

test('só concorre quem aparece antes do "+ n leads"', () => {
  const visiveis = Array.from({ length: VISIVEIS }, (_, i) => lead(`v${i}`, "morno", 100));
  visiveis[3] = lead("visivel", "quente", 500);
  const colunas = [{ cards: [...visiveis, lead("escondido", "quente", 9000)] }];
  expect(leadEmDestaque(colunas)).toBe("visivel");
});
