import { describe, expect, test } from "bun:test";

import { progressoDaEtapa } from "./progresso";

describe("progressoDaEtapa", () => {
  test("posição no funil até Aluno com horas, de 0 a 100", () => {
    expect(progressoDaEtapa("Novo lead")).toBe(0);
    expect(progressoDaEtapa("Aluno com horas")).toBe(100);
    expect(progressoDaEtapa("Link enviado")).toBe(40);
  });

  test("saídas do funil não têm progresso", () => {
    expect(progressoDaEtapa("Encerrado")).toBeNull();
    expect(progressoDaEtapa("Aluno sem horas")).toBeNull();
  });
});
