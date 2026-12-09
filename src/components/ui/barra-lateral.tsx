import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type ItemNav = {
  titulo: string;
  url: string;
  icone: LucideIcon;
  contagem?: number;
  ativo?: boolean;
};
// O componente não conhece o roteador: renderLink recebe estas props e as repassa ao <a>/<Link>.
export type PropsLink = { className: string; "aria-current"?: "page" };
export type RenderLink = (item: ItemNav, conteudo: ReactNode, props: PropsLink) => ReactNode;

// Pílula clara com a cor da lateral: mantém a forma sobre o fundo e sobre o item ativo.
export const contagemNav =
  "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sidebar-foreground px-1.5 text-xs font-medium tabular-nums text-sidebar";

export function BarraLateral({
  marca,
  itens,
  renderLink,
  rodape,
  className,
}: {
  marca: ReactNode;
  itens: ItemNav[];
  renderLink: RenderLink;
  rodape?: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={cn(
        "flex w-64 shrink-0 flex-col gap-8 bg-sidebar p-4 text-sidebar-foreground",
        className,
      )}
    >
      <div className="px-2 pt-2">{marca}</div>
      <nav aria-label="Principal">
        <ul className="space-y-1">
          {itens.map((item) => {
            const Icone = item.icone;
            const conteudo = (
              <>
                <Icone aria-hidden className="size-5 shrink-0" />
                <span className="flex-1 truncate">{item.titulo}</span>
                {item.contagem != null && <span className={contagemNav}>{item.contagem}</span>}
              </>
            );
            return (
              <li key={item.url}>
                {renderLink(item, conteudo, {
                  className: cn(
                    "flex min-h-11 items-center gap-3 rounded-full px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
                    item.ativo
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "hover:bg-sidebar-accent/40",
                  ),
                  "aria-current": item.ativo ? "page" : undefined,
                })}
              </li>
            );
          })}
        </ul>
      </nav>
      {rodape && <div className="mt-auto">{rodape}</div>}
    </aside>
  );
}
