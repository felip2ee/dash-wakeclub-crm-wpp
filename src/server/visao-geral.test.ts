import { describe, expect, test } from "bun:test";

import { periodoSchema } from "./visao-geral";

describe("periodoSchema", () => {
  test("aceita 366 dias e rejeita 367", () => {
    expect(periodoSchema.safeParse({ de: "2024-01-01", ate: "2024-12-31" }).success).toBe(true);
    expect(periodoSchema.safeParse({ de: "2024-01-01", ate: "2025-01-01" }).success).toBe(false);
  });
  test("aceita um dia só e rejeita de depois de ate", () => {
    expect(periodoSchema.safeParse({ de: "2024-05-01", ate: "2024-05-01" }).success).toBe(true);
    expect(periodoSchema.safeParse({ de: "2024-05-02", ate: "2024-05-01" }).success).toBe(false);
  });
});
