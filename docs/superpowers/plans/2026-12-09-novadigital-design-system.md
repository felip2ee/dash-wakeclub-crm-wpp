# Design system Nova Digital e redesign da WakeCRM — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** criar o design system Nova Digital como registro shadcn num repo próprio e
aplicá-lo à WakeCRM (acento azul), com Visão geral e Pipeline redesenhadas.

**Architecture:** repo `../novadigital-design-system` (Vite + React 19 + Tailwind v4 +
shadcn) com tema, componentes, vitrine e `registry.json`; `shadcn build` gera os itens
em `public/r/`. A WakeCRM instala os itens com `bunx shadcn add <arquivo.json>` e troca
seus tokens em `src/styles.css`. Duas consultas novas só de leitura alimentam funil e
série diária da Visão geral.

**Tech Stack:** React 19, Tailwind v4, shadcn (new-york), recharts 2.15, lucide-react,
Bun (`bun test`), PostgreSQL 14 via `pg`.

**Spec:** `docs/superpowers/specs/2026-12-09-novadigital-design-system-design.md`

## Global Constraints

- Núcleo: preto `#1A120F`, branco `#FFFFFF`, cinzas quentes; acento padrão e da WakeCRM `#6DB6F4`.
- Fonte Satoshi auto-hospedada (woff2) após conferir a licença ITF FFL; se proibir arquivo em repo público, `<link>` do CDN da Fontshare.
- Texto ≥ 4,5:1. `#6DB6F4` nunca é cor de texto sobre branco; texto sobre o acento é `#1A120F`.
- Modo claro é o padrão; escuro continua opcional, com valores derivados.
- Temas verde/rosa (`data-tema`) saem; densidade (`data-densidade`) fica.
- Nenhuma rota, permissão, ação, dado gravado ou fluxo do celular muda. Sem tabela nova, sem escrita nova.
- Prints do Dribbble só em `ref/` do repo do design system, no `.gitignore`; nunca neste repo (público).
- Sem nome, logo ou ilustração da Ronas IT ("Elevio", "CoreFlow"...).
- Português do Brasil em tela; datas via `src/lib/formato.ts`; dias em `America/Sao_Paulo`.
- Regras de `AGENTS.md` valem (SQL com cast explícito, `snake_case` → `camelCase` no servidor, `Number(...)` em `numeric`, comentário de "por que existe" em módulo novo).

## Review Focus

1. Navegador com `{"tema":"rosa"}` gravado: abre sem erro, sem `data-tema`, preferências restantes preservadas. Teste na Tarefa 6.
2. Nada gravado e sistema em modo escuro: abre **claro**. Teste na Tarefa 6.
3. Período sem leads ou sem vendas: funil e série devolvem zeros e 0%, sem divisão por zero nem dia faltando. Testes nas Tarefas 3 e 5.
4. Filtro de vendedor: funil e série respeitam `vendedorId` como o resto da Visão geral. Teste na Tarefa 5.
5. Venda às 23h30 de São Paulo cai no dia de São Paulo, não no dia UTC seguinte. Teste na Tarefa 5.

## Mapa de arquivos

Repo do design system (`../novadigital-design-system`, só Git local):

| Arquivo | Responsabilidade |
| --- | --- |
| `registry.json` | itens do registro (tema + componentes) |
| `registry/nova/tema/nova.css` | tokens CSS (claro, escuro derivado, `--acento`), `@font-face` Satoshi |
| `registry/nova/tema/fonts/*.woff2` | Satoshi 400/500/700 |
| `registry/nova/lib/numeros.ts` | `partesDoNumero`, `variacaoPct` |
| `registry/nova/lib/graficos.ts` | `etapasDoFunil`, `distribuirBolinhas` |
| `registry/nova/ui/*.tsx` | componentes (lista na Tarefa 2–4) |
| `scripts/contraste.ts` | checagem de contraste dos pares de tokens |
| `src/vitrine/*.tsx` | vitrine por grupo |
| `DESIGN.md` | regras de uso |
| `ref/` | prints (ignorado pelo Git) |

WakeCRM: `src/styles.css`, `src/routes/__root.tsx`, `public/manifest.webmanifest`,
`public/icons/*.svg`, `src/features/preferencias/*`, `src/features/configuracoes/TemaEModo.tsx`,
`src/components/shell/*`, `src/components/nova/*` (instalado), `src/server/comercial.ts`,
`src/server/visao-geral.ts`, `src/routes/visao-geral.tsx`, `src/features/visao-geral/*`,
`src/routes/pipeline.tsx`, `src/features/pipeline/*`, `docs/design.md`, `docs/ref/README.md`.

## Ondas

| Onda | Tarefas | Por quê |
| --- | --- | --- |
| 1 | 1 | base do repo e tema |
| 2 | 2, 5 | repos diferentes, sem recurso comum (Tarefa 5 usa o banco Docker de teste) |
| 3 | 3 | `registry.json` e vitrine são do mesmo arquivo da Tarefa 2 |
| 4 | 4, 6 | 4 no repo do DS; 6 instala só o `tema` na WakeCRM |
| 5 | 7, 9 | moldura e Pipeline: arquivos disjuntos; os dois rodam `shadcn add` em `src/components/nova/` com itens diferentes, mas o coordenador roda as instalações antes de despachar (escritor único) |
| 6 | 8 | Visão geral depende de 3, 5 e 6 e reusa `Kpi` da 9 |
| 7 | 10 | varredura final e documentos |

Branch da WakeCRM: `feat/design-novadigital` a partir de `main`, num worktree
(`superpowers:using-git-worktrees`) para não tocar nas mudanças locais de
`docs/wake-club-ai-fase-1`; o commit da spec (`ae83296`) é trazido com `git cherry-pick`.
Commit por tarefa; PR por onda contra `main`. O repo do DS só recebe commits locais.

---

### Task 1: Repo do design system, tema e checagem de contraste

**Files:**
- Create: `../novadigital-design-system/` (Vite React TS, Tailwind v4, `components.json` new-york, `.gitignore` com `ref/` e `node_modules/`)
- Create: `registry.json`, `registry/nova/tema/nova.css`, `registry/nova/tema/fonts/`, `scripts/contraste.ts`, `scripts/contraste.test.ts`, `src/vitrine/Tokens.tsx`, `DESIGN.md`, `ref/` (cópia dos 16 prints de 08–09/12/2026 da Área de Trabalho do dono)

**Interfaces:**
- Produces: tokens CSS `--background`, `--foreground`, `--card`, `--primary` (= `#1A120F`), `--primary-foreground` (branco), `--acento` (`#6DB6F4`), `--acento-suave` (acento 15%), `--acento-forte` (acento escurecido para hachura/linha), `--muted`, `--muted-foreground`, `--sidebar*` (fundo `#1A120F`), `--radius` (1.25rem), `--sombra-cartao`, `--font-sans: "Satoshi"`; utilitários `bg-hachura` (listras 45° em `currentColor`) e `numero-grande`. Item de registro `tema` (`registry:style`).
- Produces: `contraste(a: string, b: string): number` em `scripts/contraste.ts`.

- [ ] **Step 1: Conferir a licença da Satoshi** na página da Fontshare (ITF FFL). Registrar em `DESIGN.md` a conclusão e a escolha (woff2 no repo ou CDN).
- [ ] **Step 2: Scaffold** com `bun create vite`, Tailwind v4 e `bunx shadcn init`. `bun run dev` abre página vazia.
- [ ] **Step 3: Teste que falha** `scripts/contraste.test.ts`:

```ts
test("pares de texto passam 4,5:1", () => {
  for (const [texto, fundo] of PARES_TEXTO) expect(contraste(texto, fundo)).toBeGreaterThanOrEqual(4.5);
});
test("acento como texto sobre branco é reprovado", () => {
  expect(contraste("#6DB6F4", "#FFFFFF")).toBeLessThan(4.5);
});
```
`PARES_TEXTO` lista: foreground/background, foreground/card, muted-foreground/card, primary-foreground/primary, `#1A120F`/acento, sidebar-foreground/sidebar.

- [ ] **Step 4: `bun test scripts/contraste.test.ts`** → FAIL (`contraste` não existe).
- [ ] **Step 5: Implementar** `contraste` (WCAG 2.x, luminância relativa sRGB) e os tokens em `nova.css`, com `.dark` derivado (fundo `#1A120F`, cartão um passo acima, acento igual). Ajustar valores até o teste passar.
- [ ] **Step 6: `bun test`** → PASS.
- [ ] **Step 7: Vitrine de tokens** (`src/vitrine/Tokens.tsx`): cores, tipografia (número grande com decimais apagados), raios, hachura. Item `tema` em `registry.json`; `bunx shadcn build` gera `public/r/tema.json`.
- [ ] **Step 8: Commit local** `feat: tema Nova Digital e checagem de contraste`.

### Task 2: Números e controles

**Files:**
- Create: `registry/nova/lib/numeros.ts`, `registry/nova/lib/numeros.test.ts`, `registry/nova/ui/kpi.tsx`, `registry/nova/ui/chip.tsx`, `registry/nova/ui/abas-pilula.tsx`, `registry/nova/ui/avatares.tsx`, `registry/nova/ui/progresso.tsx`, `src/vitrine/Numeros.tsx`
- Modify: `registry.json`

**Interfaces:**
- Consumes: tokens da Tarefa 1.
- Produces:
  - `partesDoNumero(valor: number, o: { moeda?: boolean; casas?: number }): { inteiro: string; decimais: string | null }` (pt-BR: `"84.658"`, `",24"`).
  - `variacaoPct(atual: number, anterior: number): number | null` (`null` quando `anterior === 0`).
  - `<Kpi rotulo: string; valor: number; moeda?: boolean; variacao?: number | null; sufixo?: string; destaque?: "claro" | "escuro" | "acento"; acao?: ReactNode />`
  - `<ChipVariacao pct: number | null; inverter?: boolean />` (inverter: queda é boa, ex.: tempo de resposta), `<ChipStatus tom: "neutro" | "sucesso" | "alerta" | "erro" | "acento"; children />`, `<Contador n: number />` (círculo preto).
  - `<AbasPilula<T extends string> opcoes: { valor: T; rotulo: string }[]; valor: T; onChange(v: T) />` (role `tablist`, setas do teclado).
  - `<PilhaAvatares nomes: string[]; max?: number />` (iniciais, "+N").
  - `<Progresso valor: number /* 0–100 */; rotulo?: string />`
  - Itens de registro: `kpi`, `chip`, `abas-pilula`, `avatares`, `progresso` (dependem de `tema`).

- [ ] **Step 1: Testes que falham** em `numeros.test.ts`:

```ts
expect(partesDoNumero(84658.24, { moeda: true })).toEqual({ inteiro: "R$ 84.658", decimais: ",24" });
expect(partesDoNumero(124, {})).toEqual({ inteiro: "124", decimais: null });
expect(variacaoPct(106, 100)).toBe(6);
expect(variacaoPct(5, 0)).toBeNull();
expect(variacaoPct(0, 0)).toBeNull();
```
- [ ] **Step 2: `bun test registry/nova/lib`** → FAIL.
- [ ] **Step 3: Implementar** com `Intl.NumberFormat("pt-BR")`.
- [ ] **Step 4: `bun test`** → PASS.
- [ ] **Step 5: Componentes e vitrine** `src/vitrine/Numeros.tsx` com cada variante; `bunx shadcn build` sem erro.
- [ ] **Step 6: Commit local** `feat: KPIs, chips, abas, avatares e progresso`.

### Task 3: Gráficos

**Files:**
- Create: `registry/nova/lib/graficos.ts`, `registry/nova/lib/graficos.test.ts`, `registry/nova/ui/grafico-area.tsx`, `registry/nova/ui/barras-hachuradas.tsx`, `registry/nova/ui/funil.tsx`, `registry/nova/ui/grade-bolinhas.tsx`, `src/vitrine/Graficos.tsx`
- Modify: `registry.json`

**Interfaces:**
- Consumes: tokens (Tarefa 1); `ChartContainer`/`ChartConfig` do shadcn (`chart` como `registryDependencies`), recharts.
- Produces:
  - `etapasDoFunil(etapas: { rotulo: string; quantidade: number }[]): { rotulo: string; quantidade: number; pctDoAnterior: number; pctDoTopo: number }[]` — percentuais inteiros; 0 quando a base é 0.
  - `distribuirBolinhas(pct: number, total = 24): ("cheia" | "media" | "vazia")[]`.
  - `<GraficoArea dados: { rotulo: string; valor: number }[]; formatar?(v: number): string />`
  - `<BarrasHachuradas dados: { rotulo: string; real: number; previsto: number }[]; formatar? />` (real sólido no acento, previsto com `pattern` SVG de listras).
  - `<Funil etapas: { rotulo: string; quantidade: number }[] />` (área em 3 tons do acento, `pctDoAnterior` em pílula branca entre etapas; tabela `sr-only` com os números).
  - `<GradeBolinhas pct: number; rotulo: string />`
  - Itens de registro: `grafico-area`, `barras-hachuradas`, `funil`, `grade-bolinhas`.

- [ ] **Step 1: Testes que falham** em `graficos.test.ts`:

```ts
expect(etapasDoFunil([{ rotulo: "Novos", quantidade: 100 }, { rotulo: "Atendidos", quantidade: 62 }, { rotulo: "Compraram", quantidade: 0 }]))
  .toEqual([
    { rotulo: "Novos", quantidade: 100, pctDoAnterior: 100, pctDoTopo: 100 },
    { rotulo: "Atendidos", quantidade: 62, pctDoAnterior: 62, pctDoTopo: 62 },
    { rotulo: "Compraram", quantidade: 0, pctDoAnterior: 0, pctDoTopo: 0 },
  ]);
expect(etapasDoFunil([{ rotulo: "Novos", quantidade: 0 }, { rotulo: "Atendidos", quantidade: 0 }]).map((e) => e.pctDoAnterior)).toEqual([0, 0]);
expect(distribuirBolinhas(73).filter((b) => b === "cheia")).toHaveLength(18);
expect(distribuirBolinhas(0).every((b) => b === "vazia")).toBe(true);
```
- [ ] **Step 2: `bun test registry/nova/lib`** → FAIL.
- [ ] **Step 3: Implementar** as funções; depois os componentes.
- [ ] **Step 4: `bun test`** → PASS; vitrine `Graficos.tsx` com dados de exemplo, inclusive tudo zero.
- [ ] **Step 5: Commit local** `feat: gráficos de área, barras hachuradas, funil e bolinhas`.

### Task 4: Moldura, kanban e tarefas

**Files:**
- Create: `registry/nova/ui/barra-lateral.tsx`, `registry/nova/ui/barra-superior.tsx`, `registry/nova/ui/abas-inferiores.tsx`, `registry/nova/ui/kanban.tsx`, `registry/nova/ui/cartao-tarefas.tsx`, `src/vitrine/Moldura.tsx`, `src/vitrine/Kanban.tsx`
- Modify: `registry.json`, `DESIGN.md` (completo: quando usar cada peça, contraste, o que não fazer)

**Interfaces:**
- Consumes: `Contador`, `PilhaAvatares`, `Progresso`, `ChipStatus` (Tarefa 2).
- Produces (sem roteador embutido: links chegam como `renderLink`):
  - `<BarraLateral marca: ReactNode; itens: { titulo: string; url: string; icone: LucideIcon; contagem?: number }[]; renderLink(item, conteudo: ReactNode): ReactNode; rodape?: ReactNode />` — fundo `--sidebar`, item ativo com fundo `--sidebar-accent` e texto branco.
  - `<BarraSuperior busca?: ReactNode; acoes?: ReactNode; children? />`
  - `<AbasInferiores itens; renderLink />` — barra flutuante com área segura do iPhone.
  - `<ColunaKanban titulo: string; quantidade: number; children />` (título grande, contagem ao lado).
  - `<CardKanban titulo: string; descricao?: string; progresso?: number; pessoas?: string[]; contadores?: { icone: LucideIcon; valor: number; rotulo: string }[]; destaque?: boolean; topo?: ReactNode; rodape?: ReactNode; asChild?: boolean />`
  - `<CartaoTarefas titulo: string; total: number; variacao?: number | null; tarefas: { titulo: string; detalhe: string; progresso?: number; href?: string }[]; acao?: ReactNode />`
  - Itens de registro: `barra-lateral`, `barra-superior`, `abas-inferiores`, `kanban`, `cartao-tarefas`.

- [ ] **Step 1: Componentes + vitrine** Moldura (lateral + superior + conteúdo) e Kanban (4 colunas, um card `destaque`).
- [ ] **Step 2: Acessibilidade na vitrine:** navegar só com teclado, foco visível em todo link/botão; `aria-current="page"` no item ativo; alvos ≥ 44px nas abas inferiores.
- [ ] **Step 3: `bunx shadcn build`** gera todos os itens; `bun test` e `bunx tsc --noEmit` passam.
- [ ] **Step 4: Commit local** `feat: moldura, kanban, tarefas e DESIGN.md`.

### Task 5: Consultas novas da Visão geral (WakeCRM)

**Files:**
- Modify: `src/server/comercial.ts` (funções novas), `src/server/visao-geral.ts:56-71`
- Test: `src/server/comercial.db.test.ts`, `src/server/comercial.test.ts`

**Interfaces:**
- Produces:
  - `export type EtapaFunil = { rotulo: string; quantidade: number }`
  - `export async function lerFunilCoorte(db: ClienteDb, periodo: Periodo, vendedorId: string | null): Promise<EtapaFunil[]>` — coorte = leads com primeira mensagem no período (mesma regra de `leadsNovos`). Etapas, nesta ordem: `Novos` (coorte), `Em atendimento` (etapa atual em ordem ≥ "Em atendimento", exceto "Encerrado"), `Link enviado` (≥ "Link enviado", exceto "Encerrado"), `Compraram` (mesma contagem de `coorte.compraram`). "Chegou até" é lido da etapa **atual** (o banco não guarda histórico de etapa); a Tarefa 8 mostra essa nota no cartão.
  - `export type PontoDia = { dia: string /* YYYY-MM-DD SP */; faturamento: number; meta: number }`
  - `export async function lerSerieDiaria(db: ClienteDb, periodo: Periodo, vendedorId: string | null): Promise<PontoDia[]>` — um ponto por dia do período (`generate_series`), faturamento de vendas pagas pelo dia SP, `meta` = meta por dia da configuração.
  - `getVisaoGeral` passa a devolver `{ alertas, vendas, comercial, funil: EtapaFunil[], serie: PontoDia[] }`.

- [ ] **Step 1: Testes de banco que falham** (padrão de `comercial.db.test.ts`, com `criarVendedor`, `lead`, `processarVenda`):

```ts
test("funil conta a coorte e respeita o vendedor", async () => { /* 3 leads do A (1 em atendimento, 1 comprou), 1 do B */
  expect(await lerFunilCoorte(db(), outubro, a)).toEqual([
    { rotulo: "Novos", quantidade: 3 }, { rotulo: "Em atendimento", quantidade: 2 },
    { rotulo: "Link enviado", quantidade: 1 }, { rotulo: "Compraram", quantidade: 1 }]);
});
test("funil vazio devolve zeros", …);                       // período sem leads
test("série tem um ponto por dia, zerado sem venda", …);   // outubro → 31 pontos
test("venda 23h30 SP cai no dia SP", …);                   // paga 2026-10-10T02:30Z → dia "2026-10-09"
test("série respeita o vendedor", …);
```
- [ ] **Step 2: `bash scripts/banco-teste.sh && bun run test:db`** → FAIL (funções não existem).
- [ ] **Step 3: Implementar** com SQL de casts explícitos (`$1::date`, `$3::uuid`), dias em `America/Sao_Paulo` como `dinheiro.ts`, `Number(...)` nos agregados; incluir em `getVisaoGeral` no mesmo `Promise.all`.
- [ ] **Step 4: `bun run test:db`** → PASS; `bun run check` → PASS.
- [ ] **Step 5: Commit** `feat(visao-geral): funil da coorte e série diária de faturamento`.

### Task 6: Tema Nova Digital na WakeCRM

**Files:**
- Create: `public/fonts/*` e tokens (via `bunx shadcn add ../novadigital-design-system/public/r/tema.json`; se `add` não aceitar caminho local, servir `public/r` com `bunx serve` e usar `http://localhost:<porta>/r/<item>.json`)
- Modify: `src/styles.css`, `src/routes/__root.tsx:98-112`, `public/manifest.webmanifest`, `public/icons/icon-source.svg`, `public/icons/icon-maskable-source.svg`, `src/features/preferencias/preferencias.ts`, `src/features/preferencias/preferencias.test.ts`, `src/features/configuracoes/TemaEModo.tsx`, `components.json` (alias `nova` se preciso)
- Delete: `src/features/preferencias/SeletorTema.tsx`

**Interfaces:**
- Consumes: só o item `tema`. Os componentes são instalados (em `src/components/nova/`) pela tarefa que os usa: 7, 8 e 9, com o mesmo comando.
- Produces: `Preferencias = { modo: "sistema" | "claro" | "escuro"; densidade: "grande" | "medio" | "pequeno" }`, `PREFERENCIAS_PADRAO.modo === "claro"`. Tokens antigos mantidos por nome para não tocar 25 arquivos: `--gradiente-primario` vira `linear-gradient(135deg, #1A120F, <um passo acima>)`, `--gradiente-primario-suave` vira o acento a 12%; `--quente/--morno/--frio`, `--success/--warning/--info`, `--serie-*` e `--sucesso-whatsapp` ficam, revalidados contra o fundo novo.

- [ ] **Step 1: Testes que falham** em `preferencias.test.ts` (atualizar os que citam `tema`):

```ts
test("tema antigo gravado é ignorado sem perder o resto", () => {
  const s = storage({ "wakecrm.preferencias": JSON.stringify({ tema: "rosa", modo: "escuro", densidade: "grande" }) });
  expect(lerPreferencias(s)).toEqual({ modo: "escuro", densidade: "grande" });
});
test("sem nada gravado abre claro mesmo com sistema escuro", () => {
  const { classes } = rodar(storage(), true);
  expect(classes.has("dark")).toBe(false);
});
test("SCRIPT_INLINE não define data-tema", () => {
  const { html } = rodar(storage(), false);
  expect(html.dataset).toEqual({ densidade: "medio" });
});
```
- [ ] **Step 2: `bun test src/features/preferencias`** → FAIL.
- [ ] **Step 3: Implementar**: remover `tema` de tipo, padrão, `OPCOES`, `aplicarNoDocumento` e `SCRIPT_INLINE` (que também passa a tratar ausência de `modo` como `"claro"`); `TemaEModo` fica só com "Modo" (título "Modo", subtítulo sem temas); apagar `SeletorTema.tsx`.
- [ ] **Step 4: `bun test src/features/preferencias`** → PASS.
- [ ] **Step 5: Instalar o registro e trocar tokens**: `src/styles.css` importa/recebe os tokens Nova (acento `#6DB6F4`), remove blocos `[data-tema="rosa"]`, `--font-sans`/`--font-display` passam a Satoshi; `__root.tsx` sem o `<link>` do Google Fonts (e sem os `preconnect`); `theme-color`, `manifest` e fundo dos ícones `#1A120F`.
- [ ] **Step 6: Contraste**: rodar a checagem da Tarefa 1 com os pares da WakeCRM (temperatura, semânticos, séries contra o fundo novo). Ajustar só o que falhar.
- [ ] **Step 7: `bun run check && bun run build`** → PASS. Abrir `bun run dev`: login, Visão geral, Pipeline, Conversas e Configurações renderizam com a fonte e as cores novas, claro por padrão.
- [ ] **Step 8: Commit** `feat(design): tema Nova Digital na WakeCRM`.

### Task 7: Moldura da WakeCRM

**Files:**
- Modify: `src/components/shell/BarraLateral.tsx`, `src/components/shell/AppShell.tsx`, `src/components/shell/BarraInferior.tsx`, `src/components/shell/MenuUsuario.tsx` (só classes)

**Interfaces:**
- Consumes: `BarraLateral`, `BarraSuperior`, `AbasInferiores` (Tarefa 4 via Tarefa 6). `navegacao.ts` não muda.

- [ ] **Step 0: Instalar** `barra-lateral`, `barra-superior`, `abas-inferiores` com `bunx shadcn add`.
- [ ] **Step 1: `BarraLateral`** usa o componente Nova: marca "Wake Club" (ícone atual, sem degradê verde), itens de `itens`, `renderLink` com `<Link activeOptions={{ exact: item.url === "/" }}>`, contagens atuais, `MenuUsuario` no rodapé.
- [ ] **Step 2: Cabeçalho** do `AppShell` com `BarraSuperior` mantendo `telaCheia`, `--cabecalho` e área segura do iPhone.
- [ ] **Step 3: `BarraInferior`** com `AbasInferiores`, preservando `--barra-inferior` e o esconder em `telaCheia`.
- [ ] **Step 4: `bun test src/components/shell` e `bun run check`** → PASS (`navegacao.test.ts` intacto).
- [ ] **Step 5: Verificação manual** no `bun run dev`, desktop e viewport 390×844: navegar por todos os itens de admin e de atendente; conversa aberta no celular continua em tela cheia; teclado alcança tudo.
- [ ] **Step 6: Commit** `feat(design): moldura Nova Digital`.

### Task 8: Visão geral redesenhada

**Files:**
- Modify: `src/routes/visao-geral.tsx`, `src/features/visao-geral/KpisComerciais.tsx`, `src/features/visao-geral/AlertasOperacao.tsx`, `src/features/visao-geral/PorOrigem.tsx`, `src/features/visao-geral/Atendimento.tsx`, `src/features/visao-geral/DesempenhoVendedores.tsx`
- Create: `src/features/visao-geral/FunilCoorte.tsx`, `src/features/visao-geral/FaturamentoDiario.tsx`

**Interfaces:**
- Consumes: `getVisaoGeral` → `funil: EtapaFunil[]`, `serie: PontoDia[]` (Tarefa 5); `Kpi`, `ChipVariacao`, `Funil`, `BarrasHachuradas`, `CartaoTarefas`, `GradeBolinhas`, `AbasPilula` (Tarefas 2–4).

Layout (referência Elevio + CoreFlow), de cima para baixo:
1. Cabeçalho "Visão geral" + filtros atuais (`FiltroPeriodo`, vendedor) estilizados como pílulas.
2. Linha de KPIs: faturamento (destaque escuro, `variacao` de `vendas.faturamento`), vendas (`vendas.quantidade`), leads novos (`leadsNovos`), conversão da coorte em `GradeBolinhas` (sem variação: regra §8 da spec comercial).
3. `FunilCoorte` (2/3) + `CartaoTarefas` "Pede ação" (1/3) com os itens de `AlertasOperacao` como tarefas (link para a tela de cada um; sem progresso).
4. `FaturamentoDiario`: `BarrasHachuradas` com `real = faturamento`, `previsto = meta`.
5. `PorOrigem`, `Atendimento` (mediana com `ChipVariacao inverter`), `DesempenhoVendedores` re-estilizados.

- [ ] **Step 0: Instalar** `kpi`, `chip`, `abas-pilula`, `funil`, `barras-hachuradas`, `grade-bolinhas`, `cartao-tarefas` (os já instalados pela Tarefa 9 são pulados).
- [ ] **Step 1: `FunilCoorte` e `FaturamentoDiario`** com estado vazio ("Sem leads no período" / "Sem vendas no período") quando tudo é zero; nota "etapa atual dos leads que chegaram no período" sob o funil.
- [ ] **Step 2: Reestilizar** os componentes existentes com os componentes Nova, sem mudar os números que mostram.
- [ ] **Step 3: `bun run check`** → PASS.
- [ ] **Step 4: Verificação manual** com banco local: trocar período e vendedor e conferir que KPIs, funil e série mudam juntos; período vazio mostra os estados vazios; celular 390px sem rolagem horizontal fora dos gráficos.
- [ ] **Step 5: Commit** `feat(design): Visão geral no padrão Nova Digital`.

### Task 9: Pipeline redesenhado

**Files:**
- Modify: `src/routes/pipeline.tsx`, `src/features/pipeline/ColunaEtapa.tsx`, `src/features/pipeline/CardLead.tsx`, `src/features/pipeline/FaixaSomenteLeitura.tsx`, `src/features/visao-geral/Kpis.tsx`, `src/features/visao-geral/PipelinePorEtapa.tsx`
- Create: `src/features/pipeline/progresso.ts`, `src/features/pipeline/progresso.test.ts`

**Interfaces:**
- Consumes: `ColunaKanban`, `CardKanban`, `Kpi`, `PilhaAvatares` (Tarefas 2, 4).
- Produces: `progressoDaEtapa(etapa: Etapa): number | null` — posição em `ETAPAS` até "Aluno com horas" como 0–100; `null` para "Encerrado" e "Aluno sem horas".

- [ ] **Step 0: Instalar** `kanban`, `kpi`, `avatares`, `progresso`, `chip`.
- [ ] **Step 1: Teste que falha** em `progresso.test.ts`:

```ts
expect(progressoDaEtapa("Novo lead")).toBe(0);
expect(progressoDaEtapa("Aluno com horas")).toBe(100);
expect(progressoDaEtapa("Link enviado")).toBe(40);
expect(progressoDaEtapa("Encerrado")).toBeNull();
```
- [ ] **Step 2: `bun test src/features/pipeline`** → FAIL; implementar; → PASS.
- [ ] **Step 3: Colunas e cards**: `ColunaEtapa` usa `ColunaKanban`; `CardLead` usa `CardKanban asChild` dentro do `DialogTrigger` (o clique continua abrindo `OpportunityWorkspace`), com temperatura no `topo`, dono em `PilhaAvatares`, horas e valor no rodapé, `progresso` da etapa e `nToques` como contador. Lead "quente" usa `destaque`. Card não mostra R$ além do valor que já mostra hoje.
- [ ] **Step 4: KPIs e faixa** com `Kpi`; `PipelinePorEtapa` como barras finas no acento.
- [ ] **Step 5: `bun run check`** → PASS; manual: abrir card abre o workspace; rolagem horizontal com encaixe no celular continua.
- [ ] **Step 6: Commit** `feat(design): Pipeline no padrão Nova Digital`.

### Task 10: Varredura, celular e documentos

**Files:**
- Modify: telas restantes só onde o visual quebrar com os tokens novos (classes; sem lógica), `docs/design.md`, `docs/ref/README.md`, `AGENTS.md` (linha "Interface"), `graphify-out/` via `graphify update .`

- [ ] **Step 1: Percorrer todas as rotas** (`/`, `/aprovar`, `/revisar-decisoes`, `/fila-envio`, `/vendas`, `/equipe`, `/configuracoes`, `/inicio`, `/meus-leads`, `/perfil`, `/login`, `/instalar` e as legadas) em desktop e 390×844, claro e escuro e as 3 densidades. Corrigir texto ilegível, degradê verde residual e foco invisível.
- [ ] **Step 2: Celular** segue as referências de celular (cabeçalho com saudação em `/inicio`, listas em cartões) sem mudar as abas por papel.
- [ ] **Step 3: Revisão de interface** com a skill `web-design-guidelines` nas telas 7–9.
- [ ] **Step 4: Documentos**: reescrever `docs/design.md` (padrão Nova Digital, tokens, acento azul, modo claro padrão, onde ficam DS e referências); `docs/ref/README.md` marca as imagens antigas como histórico; `AGENTS.md` aponta para o novo `docs/design.md`.
- [ ] **Step 5: `bun run check && bun run build && git diff --check`** → PASS; `graphify update .`.
- [ ] **Step 6: Commit** `docs(design): padrão Nova Digital` e PR da onda.
