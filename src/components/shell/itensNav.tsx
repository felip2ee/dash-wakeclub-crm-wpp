import { Link, useMatchRoute } from "@tanstack/react-router";

import type { ItemNav, RenderLink } from "@/components/ui/barra-lateral";
import type { ItemNavegacao } from "./navegacao";

// Ponte entre a navegação da WakeCRM e as barras Nova (lateral e abas), que não conhecem o roteador.

// "/" (Conversas do admin) só fica ativo na própria rota; os outros itens cobrem as subrotas.
const exato = (url: string) => url === "/";

// Itens no formato do Nova: contagem só quando há pendência, ativo com a mesma regra do <Link>.
export function useItensNav(itens: ItemNavegacao[], contagens: Record<string, number>): ItemNav[] {
  const casaRota = useMatchRoute();
  return itens.map((item) => ({
    ...item,
    contagem: contagens[item.url] > 0 ? contagens[item.url] : undefined,
    ativo: Boolean(casaRota({ to: item.url, fuzzy: !exato(item.url) })),
  }));
}

export const linkNav: RenderLink = (item, conteudo, props) => (
  <Link to={item.url} activeOptions={{ exact: exato(item.url) }} {...props}>
    {conteudo}
  </Link>
);
