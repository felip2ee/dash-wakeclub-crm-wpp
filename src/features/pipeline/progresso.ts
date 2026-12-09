// Progresso do card no Pipeline: a posição da etapa no funil, de "Novo lead" (0) até
// "Aluno com horas" (100). "Aluno sem horas" e "Encerrado" são saídas, sem progresso.
import { ETAPAS, type Etapa } from "@/lib/etapas";

const ULTIMA = ETAPAS.indexOf("Aluno com horas");

export function progressoDaEtapa(etapa: Etapa): number | null {
  const i = ETAPAS.indexOf(etapa);
  return i > ULTIMA ? null : (i / ULTIMA) * 100;
}
