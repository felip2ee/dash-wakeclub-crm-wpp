import { cn } from "@/lib/utils";
import { contagemNav, type ItemNav, type RenderLink } from "@/components/ui/barra-lateral";

// No escuro a barra (#120C0A) some contra o fundo (1,05:1); o anel --sidebar-accent dá 3,2:1 (WCAG 1.4.11).
// Barra flutuante para celular: respeita a área segura do iPhone (o app precisa de viewport-fit=cover).
export function AbasInferiores({
  itens,
  renderLink,
  className,
}: {
  itens: ItemNav[];
  renderLink: RenderLink;
  className?: string;
}) {
  return (
    <nav
      aria-label="Principal"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-3 pb-[env(safe-area-inset-bottom)]",
        className,
      )}
    >
      <ul className="mb-3 flex gap-1 rounded-full bg-sidebar p-1.5 text-sidebar-foreground shadow-lg dark:ring-1 dark:ring-sidebar-accent">
        {itens.map((item) => {
          const Icone = item.icone;
          const conteudo = (
            <>
              <span className="relative">
                <Icone aria-hidden className="size-5" />
                {item.contagem != null && (
                  <span
                    className={cn(
                      contagemNav,
                      "absolute -top-2 left-3 h-4 min-w-4 px-1 text-[10px]",
                    )}
                  >
                    {item.contagem}
                  </span>
                )}
              </span>
              <span className="truncate">{item.titulo}</span>
            </>
          );
          return (
            <li key={item.url} className="min-w-0 flex-1">
              {renderLink(item, conteudo, {
                className: cn(
                  "flex min-h-12 min-w-11 flex-col items-center justify-center gap-0.5 rounded-full px-2 text-[11px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
                  item.ativo && "bg-sidebar-accent text-sidebar-accent-foreground",
                ),
                "aria-current": item.ativo ? "page" : undefined,
              })}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
