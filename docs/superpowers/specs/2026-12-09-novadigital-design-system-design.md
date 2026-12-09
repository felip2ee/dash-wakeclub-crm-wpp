# Design system Nova Digital e redesign visual da WakeCRM

Data: 2026-12-09. Status: aprovado pelo dono em conversa (design curto); este documento
é a versão completa para planejamento.

## Intenção

O dono quer um padrão visual único para todos os sistemas, dashboards e relatórios da
Nova Digital. A WakeCRM é a primeira aplicação a adotá-lo. O motivo principal agora é o
design: o visual atual (tema verde/rosa das imagens de `docs/ref/ui/`) deixa de ser a
referência. Novas informações (IA, comercial, operacional, tarefas, financeiro) vêm
**depois**, em projeto separado, já em cima do visual novo.

## Referências

Prints do Dribbble do estúdio Ronas IT, tirados pelo dono em 08 e 09/12/2026 (Elevio,
CoreFlow, Freyt, Kovault, CapitalFlow, RetailIQ, Dispatch, quadro de tarefas, telas de
celular). As imagens são de terceiros: **não entram neste repositório, que é público**.
Estão nas capturas de tela do dono e são copiadas para `ref/` do repositório do design
system. `ref/` nunca vai para remoto público (fica no `.gitignore` se o repo for
publicado).

Mapa de referência por tela:

| Tela | Referência principal | Apoio |
| --- | --- | --- |
| Moldura desktop | Elevio (barra lateral escura, busca + botão preto) | Dispatch |
| Visão geral | Elevio (funil em área, tarefas prioritárias) | CoreFlow (KPIs, taxa em bolinhas), Kovault/CapitalFlow (números, barras hachuradas) |
| Pipeline | Elevio (kanban com títulos grandes, card escuro de destaque) | quadro de tarefas (chips, contadores) |
| Celular | telas de celular (Marketing Team, Analytics) | — |
| Demais telas | herdam tokens e componentes | — |

Do material usamos paleta, tipografia e padrões de layout. Nomes de produto ("Elevio",
"CoreFlow"), ilustrações, fotos e logos da Ronas IT não são copiados.

## Linguagem visual (núcleo comum a todas as referências)

- Fundo claro neutro; cartões brancos, cantos grandes, sem borda, sombra mínima.
- Preto `#1A120F` como cor de ação e ênfase: botão primário em pílula, aba ativa,
  contador em círculo, KPI ou card em destaque com fundo escuro, barra lateral.
- Tipografia Satoshi. Números grandes em peso leve/regular; casas decimais menores e
  esmaecidas (`84.658,24` com `,24` em cinza).
- Variação como chip pequeno ao lado do número ("+12% ↗", verde/vermelho semântico).
- Gráficos: série real em cor sólida do acento; série prevista/secundária com hachura
  diagonal; funil em área com % entre etapas; grade de bolinhas (taxa); bolhas
  sobrepostas (participação); barras finas de progresso.
- Abas em pílula para período (Semana, Mês, Trimestre, 6 meses, Ano).
- Chips de status, pilha de avatares, contadores circulares pretos.
- Navegação: barra lateral escura com seções (navegação, membros, projetos) **ou**
  pílulas no topo. As duas existem no design system.
- Celular: abas inferiores, cabeçalho com saudação, listas em cartões.

## Cor

- Núcleo neutro igual em todas as apps: `#1A120F`, branco `#FFFFFF`, escala de cinzas
  quentes derivada para fundo, texto secundário e divisórias.
- Uma variável de acento por aplicação (`--acento`, mais seus passos claros para
  hachura/fundo). Padrão do design system: azul `#6DB6F4`.
- **WakeCRM usa o azul `#6DB6F4`** (decisão do dono).
- Cores semânticas (sucesso, alerta, erro, info) e temperatura do lead (quente, morno,
  frio) seguem existindo como tokens próprios, independentes do acento.
- Contraste mínimo 4,5:1 para texto. O azul `#6DB6F4` sobre branco **não** atinge 4,5:1:
  ele é cor de dado/fundo/preenchimento, nunca de texto pequeno; texto sobre o acento
  usa `#1A120F`.

## Abordagens consideradas

1. **Registro shadcn (escolhida).** Todas as apps seguem a stack da WakeCRM (React +
   Tailwind v4 + shadcn), decisão do dono. Cada app instala tema e componentes com
   `npx shadcn add <url>` e atualiza da mesma forma.
2. Pacote npm `@novadigital/ui`: versionamento forte, mas exige build, publicação e
   registro privado sem ganho para o tamanho atual. Descartado.
3. Copiar arquivos entre apps: mais barato no dia 1, mas cada app diverge. Descartado.

Uma rodada anterior considerou núcleo CSS agnóstico para stacks misturadas; o dono
depois fixou a mesma stack em todas as apps, então não se aplica.

## Repositório do design system

- Local: `../novadigital-design-system` (irmão deste repo), só Git local nesta rodada;
  remoto fica para quando a segunda app adotar (exige autorização). O código do design
  system pode ser público: ele entra na WakeCRM, que é pública (decisão do dono). Só os
  prints de terceiros ficam fora de qualquer remoto público.
- Conteúdo:
  - `registry.json` e itens do registro shadcn;
  - item de tema: tokens CSS para Tailwind v4 (`@theme inline` + variáveis), fonte
    Satoshi auto-hospedada (`@font-face`, woff2), raios, sombras, escala tipográfica;
  - itens de componente (lista abaixo);
  - `DESIGN.md`: regras de uso, quando usar cada peça, contraste, o que não fazer;
  - vitrine: página que renderiza todas as peças com dados de exemplo;
  - `ref/`: as imagens de referência.
- Hospedagem pública do registro (URL) fica fora deste escopo. A WakeCRM consome o
  registro por caminho local ou arquivo; o mecanismo exato é decisão do plano.

### Componentes

Nesta rodada entram as peças que a WakeCRM usa, mais a vitrine. Peças da tabela sem
consumidor na WakeCRM (navegação em pílulas, bolhas, lista de atividade, seções de
membros/projetos) ficam para quando uma app precisar.

| Grupo | Peças |
| --- | --- |
| Moldura | barra lateral escura (navegação, membros, seções, usuário/sair); barra superior com busca e ação primária; variante de navegação em pílulas no topo; moldura de celular com abas inferiores |
| Números | cartão de KPI (rótulo, número, chip de variação); KPI em destaque escuro; cartão com degradê do acento |
| Gráficos | área/linha; barras com hachura para previsto; funil em área com %; grade de bolinhas; bolhas sobrepostas; barra de progresso |
| Controles | abas em pílula; chip de status; pilha de avatares; contador circular; botão pílula preto |
| Listas | cartão de tarefas prioritárias (título, prazo, progresso); lista de atividade; tabela |
| Kanban | coluna com título grande e contagem; card com descrição, progresso, avatares e contadores; variante escura de destaque |

Gráficos reaproveitam `recharts` + `ChartConfig` do shadcn, já instalados na WakeCRM.
Hachura via `pattern` SVG.

## WakeCRM

- Instala o tema e os componentes do registro; `src/styles.css` passa a refletir os
  tokens Nova Digital com acento azul.
- Fontes: Satoshi substitui Inter e Space Grotesk; o `<link>` do Google Fonts em
  `src/routes/__root.tsx` sai.
- Moldura: barra lateral escura em `src/components/shell` (são 9 itens de navegação
  admin, por isso lateral e não pílulas). Itens e permissões de `navegacao.ts` não mudam.
- Temas verde e rosa (`data-tema`) saem, junto com o seletor de tema nas
  configurações. Densidade (`data-densidade`) fica.
- Telas existentes recebem o visual novo sem mudar dado, ação, rota ou permissão.
  Visão geral e Pipeline são redesenhadas no layout das referências (KPIs, funil,
  kanban); as demais herdam tokens e componentes.
- Dados: Visão geral e Pipeline **podem ganhar consultas novas só de leitura** em
  `src/server/` para preencher o layout (variação em todos os KPIs, série temporal,
  previsto vs real, % entre etapas do funil, progresso/contadores no card). Sem tabela
  nova, sem escrita, com SQL tipado, testes e revisão (decisão do dono). Elemento cujo
  dado não existe no banco fica de fora, sem valor simulado.
- Modo: **claro passa a ser o padrão** (decisão do dono); escuro continua opcional nas
  preferências, com valores derivados.
- Celular: aplica as referências de celular, mantendo as abas atuais por papel.
- PWA: `theme-color` e `manifest` passam a `#1A120F`.
- `docs/design.md` é reescrito para o padrão Nova Digital; `docs/ref/README.md` deixa
  de valer como referência visual obrigatória (as imagens antigas ficam como
  histórico até o dono decidir removê-las).

## Metas, não metas e anti-metas

- Meta: todas as telas da WakeCRM no padrão Nova Digital, com o mesmo comportamento.
- Meta: design system reutilizável, documentado e com vitrine, pronto para a próxima app.
- Não meta agora: novas áreas de informação (IA, tarefas, financeiro etc.), hospedagem
  pública do registro, adoção nas outras apps, novas tabelas ou escritas no banco.
  Consultas novas de leitura só para Visão geral e Pipeline.
- Anti-meta: perder função, rota, permissão, acessibilidade ou fluxo do celular (iOS
  instalado, `wa.me`, push) por causa do redesign. Visual bonito com regressão é falha.
- Anti-meta: copiar marca, nome ou ilustração da Ronas IT.

## Restrições

- Português do Brasil em tela; datas via `src/lib/formato.ts`.
- Botão oculto não é controle de acesso; redesign não toca autorização.
- Contraste ≥ 4,5:1 para texto; foco visível; alvos de toque grandes no celular.
- Licença da Satoshi (Fontshare, ITF Free Font License): uso comercial e embutir em
  site/app permitidos. Distribuir os arquivos da fonte como produto avulso não é. O
  plano confirma a licença antes de versionar os woff2; se não permitir em repo
  público, carrega a fonte do CDN da Fontshare (decisão do agente).

## Decisões do dono

- Design é a prioridade; informações novas vêm depois.
- Tudo no modelo das referências (fonte, cor, layout).
- Vira o design system da Nova Digital para todas as aplicações, todas na stack da
  WakeCRM.
- WakeCRM com acento azul.
- Código do design system pode ficar público; só os prints ficam privados.
- Modo claro como padrão.
- Visão geral e Pipeline podem ganhar consultas novas só de leitura.

## Decisões do agente (corrigíveis)

- Núcleo neutro + um acento por app.
- Barra lateral na WakeCRM.
- Só modo claro tem fidelidade às referências. O modo escuro atual continua
  funcionando com valores derivados (barra lateral e destaques já são escuros), sem
  redesenho próprio.
- Densidade mantida; temas verde/rosa removidos.
- Visão geral e Pipeline são as telas redesenhadas com layout novo; o resto herda.
- Repositório do design system local, sem remoto nesta rodada; prints fora de remoto
  público.
- Mapa de referência por tela (tabela em "Referências").
- Só as peças usadas pela WakeCRM entram nesta rodada.
- Fallback da fonte: CDN da Fontshare.

## Deixado para o construtor

Nomes exatos de tokens e componentes, estrutura de pastas do registro, mecanismo de
consumo local do registro, ordem de migração das telas, como a vitrine é servida.
