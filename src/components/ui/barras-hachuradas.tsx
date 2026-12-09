import { useId } from "react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const config = {
  real: { label: "Real", color: "var(--chart-1)" },
  previsto: { label: "Previsto", color: "var(--chart-2)" },
} satisfies ChartConfig;
const padrao = (v: number) => new Intl.NumberFormat("pt-BR").format(v);

export function BarrasHachuradas({
  dados,
  formatar = padrao,
  rotulo = "Real e previsto",
}: {
  dados: { rotulo: string; real: number; previsto: number }[];
  formatar?: (v: number) => string;
  rotulo?: string;
}) {
  const id = `nova-${useId().replace(/:/g, "")}`;
  if (dados.length === 0)
    return <p className="text-sm text-muted-foreground">Sem dados no período</p>;
  return (
    <figure>
      <ChartContainer config={config} className="aspect-auto h-56 w-full" aria-hidden>
        <BarChart data={dados} margin={{ left: 4, right: 4 }}>
          <defs>
            <pattern
              id={id}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="6" height="6" fill="var(--acento-suave)" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-previsto)" strokeWidth="2" />
            </pattern>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="rotulo" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent formatter={(v) => formatar(Number(v))} />} />
          <Bar isAnimationActive={false} dataKey="real" fill="var(--color-real)" radius={6} />
          <Bar
            isAnimationActive={false}
            dataKey="previsto"
            fill={`url(#${id})`}
            stroke="var(--color-previsto)"
            radius={6}
          />
        </BarChart>
      </ChartContainer>
      <table className="sr-only">
        <caption>{rotulo}</caption>
        <thead>
          <tr>
            <th scope="col">Período</th>
            <th scope="col">Real</th>
            <th scope="col">Previsto</th>
          </tr>
        </thead>
        <tbody>
          {dados.map((d) => (
            <tr key={d.rotulo}>
              <th scope="row">{d.rotulo}</th>
              <td>{formatar(d.real)}</td>
              <td>{formatar(d.previsto)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
