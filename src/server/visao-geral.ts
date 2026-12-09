/**
 * Visão geral do admin (referência 03): o resumo comercial vem de `lerComercial`, os
 * alertas contam o que pede ação (aprovações, follow-ups vencidos, vendas sem dono, fila
 * do motor) e o ranking e a comissão vêm de `lerResumoDinheiro` (fase 4). Funil da coorte e
 * série diária vêm de `comercial.ts`.
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { lerMonitorFila } from "./admin-motor";
import { exigirAdmin } from "./auth";
import { lerComercial, lerFunilCoorte, lerSerieDiaria } from "./comercial";
import { type ClienteDb, getPoolMotor } from "./db";
import { lerResumoDinheiro } from "./dinheiro";

export type AlertasOperacao = {
  aprovacoesPendentes: number;
  followupsEmAtraso: number;
  /** Pagas, do sistema inteiro: venda sem dono não tem vendedor para filtrar. */
  vendasSemDono: number;
  filaFalhas: number;
  filaAtrasados: number;
};

/** Contagens dos alertas; `vendedorId` filtra os de lead (a fila é do sistema inteiro). */
export async function lerAlertas(
  db: ClienteDb,
  vendedorId: string | null,
): Promise<AlertasOperacao> {
  const [contagem, fila] = await Promise.all([
    db.query(
      `select count(*) filter (where f.status = 'aguardando_aprovacao')::int as aprovacoes,
              count(*) filter (where f.status = 'pendente'
                                 and f.agendado_para < now() - interval '2 days')::int as atrasados,
              (select count(*)::int from wakeclub.webhook_eventos
                where status = 'falhou') as fila_falhas,
              (select count(*)::int from wakeclub.vendas
                where lead_id is null and status = 'paga') as sem_dono
         from wakeclub.followups f
         join wakeclub.leads l on l.id = f.lead_id
        where f.status in ('aguardando_aprovacao', 'pendente')
          and ($1::uuid is null or l.atendente_id = $1::uuid)`,
      [vendedorId],
    ),
    lerMonitorFila(db),
  ]);
  const r = contagem.rows[0];
  return {
    aprovacoesPendentes: Number(r.aprovacoes),
    followupsEmAtraso: Number(r.atrasados),
    vendasSemDono: Number(r.sem_dono),
    filaFalhas: Number(r.fila_falhas),
    filaAtrasados: fila.atrasados,
  };
}

const DIA_MS = 86_400_000;
const MAX_DIAS_PERIODO = 366;

/** Período em datas de São Paulo (`YYYY-MM-DD`), de 1 a 366 dias: a série devolve uma linha por dia. */
export const periodoSchema = z
  .object({ de: z.string().date(), ate: z.string().date() })
  .refine((p) => p.de <= p.ate, { message: "A data inicial não pode ser depois da final." })
  .refine((p) => (Date.parse(p.ate) - Date.parse(p.de)) / DIA_MS + 1 <= MAX_DIAS_PERIODO, {
    message: "O período pode ter no máximo 366 dias.",
  });

export const getVisaoGeral = createServerFn({ method: "GET" })
  .validator(
    z.object({
      periodo: periodoSchema,
      vendedorId: z.string().uuid().optional(),
    }),
  )
  .handler(async ({ data }) => {
    await exigirAdmin();
    const [alertas, vendas, comercial, funil, serie] = await Promise.all([
      lerAlertas(getPoolMotor(), data.vendedorId ?? null),
      lerResumoDinheiro(getPoolMotor(), data.periodo, data.vendedorId ?? null),
      lerComercial(getPoolMotor(), data.periodo, data.vendedorId ?? null),
      lerFunilCoorte(getPoolMotor(), data.periodo, data.vendedorId ?? null),
      lerSerieDiaria(getPoolMotor(), data.periodo, data.vendedorId ?? null),
    ]);
    return { alertas, vendas, comercial, funil, serie };
  });
