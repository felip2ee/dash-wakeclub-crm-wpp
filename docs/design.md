# Design e acessibilidade

## Direção

- Público: equipe interna da Wake Club. Admin usa desktop e celular; o atendente usa
  quase só o celular, como PWA instalada.
- Idioma `pt-BR` (`<html lang="pt-BR">` em `src/routes/__root.tsx`), datas em
  `America/Sao_Paulo` via `src/lib/formato.ts`.
- Tom: ferramenta de trabalho direta. Ações principais grandes e alcançáveis com o
  polegar no celular.
- Implementado: abas inferiores por papel no celular, barra lateral no desktop, fila
  "Para avaliar" com dois botões grandes e folha de motivo, "Meu painel" do vendedor com a
  comissão em destaque.

## Padrão visual: Nova Digital

A WakeCRM segue o design system **Nova Digital**, o padrão visual comum às aplicações da
Nova Digital. Spec: `docs/superpowers/specs/2026-12-09-novadigital-design-system-design.md`.

- **Repositório do design system:** `../novadigital-design-system` (irmão deste repo, só
  Git local). Lá ficam o registro shadcn, a vitrine e o `DESIGN.md` com as regras de uso de
  cada peça, contraste e o que não fazer. Em dúvida sobre uma peça, vale o `DESIGN.md` de lá.
- **Referências visuais:** prints de terceiros (Dribbble) em `ref/` do repositório do
  design system. Não entram neste repositório, que é público. Mapa por tela na spec.
- **Imagens antigas** de `docs/ref/ui/` (tema verde/rosa) ficam só como histórico; não são
  mais referência (ver `docs/ref/README.md`).

Linguagem: tela cinza quente, cartões brancos de canto grande sem borda e com sombra
mínima, tinta `#1A120F` para ação e ênfase (botão primário, aba ativa, contador, KPI em
destaque, barra lateral), números grandes em peso leve com decimais menores e esmaecidos,
variação em chip ao lado do número, série prevista em hachura.

## Sistema de tokens

- **Tema Nova** (`src/nova.css`): instalado do registro (`shadcn add`); **não editar à mão**.
  Para mudar um token, mude no design system e reinstale. Traz os nomes do shadcn
  (`--background`, `--card`, `--primary`, `--sidebar*`, `--chart-1..5`), as semânticas
  (`success`, `warning`, `info`, `destructive`), a temperatura do lead (`--quente`,
  `--morno`, `--frio`), o raio `--radius` (1,25rem), `--sombra-cartao` (`shadow-cartao`) e
  os utilitários `bg-hachura` e `numero-grande`.
- **Acento azul** `#6DB6F4` (`--acento`, `--acento-suave`, `--acento-forte`): a variável de
  acento da WakeCRM. É cor de dado, fundo e preenchimento, **nunca texto pequeno** sobre
  branco (2,2:1); texto sobre o acento usa `text-acento-foreground` (tinta).
- **Tokens da WakeCRM** (`src/styles.css`, por cima do tema):
  - `--gradiente-primario` (`bg-gradiente-primario`): destaque escuro (tinta até um passo
    acima) em KPI do vendedor, botão Enviar, bolha da equipe, chip/segmento selecionado.
    No escuro vai para o azul (`#3274b8 → #3a78bc`), porque a tinta é o próprio fundo;
  - `--gradiente-primario-suave`: acento a 12%, fundo da caixa "Sugestão da IA";
  - `--sucesso-whatsapp`: verde do ✓✓ e do status "Conectado";
  - `--serie-lead`, `--serie-equipe`, `--serie-ia`: séries dos relatórios (passos próprios
    no escuro);
  - `--espaco`, `--cabecalho`, `--barra-inferior`: espaçamento da densidade e alturas da
    moldura.
- **Fonte:** Satoshi (pesos 300, 400, 500 e 700) pelo CDN da Fontshare (`<link>` em
  `src/routes/__root.tsx`), sem arquivo de fonte no repositório. `--font-sans` e
  `--font-display` são a Satoshi.
- **PWA:** `public/manifest.webmanifest`, `public/sw.js` (sem cache offline de dados),
  `theme-color` `#1A120F`. Os ícones PNG de `public/icons/` são gerados à mão a partir dos
  `*-source.svg` (não há script); os SVG já usam a tinta e o acento azul, os PNG ainda não
  foram regerados.

### Modo e densidade

- Modo: **claro é o padrão**. O escuro é opcional nas preferências (claro, escuro ou igual ao
  sistema) e usa valores derivados do tema, sem redesenho próprio. Classe `.dark` em `<html>`.
- Densidade: `<html data-densidade="grande" | "medio" | "pequeno">` muda o `font-size` base
  (17 / 16 / 14,5 px), o `--radius` (1,5 / 1,25 / 1 rem) e `--espaco` (1,15 / 1 / 0,85).
  Médio é o padrão. Vale para o CRM inteiro, neste navegador.
- Preferências (`src/features/preferencias/`): modo e densidade em
  `localStorage["wakecrm.preferencias"]`. Um script inline no `<head>` (`SCRIPT_INLINE`)
  aplica `data-densidade` e `.dark` antes da hidratação; os testes executam a mesma string.
  Storage bloqueado ou corrompido cai no padrão (claro, médio). Seletores em Configurações
  (`ModoInterface`, `TamanhoInterface`) e em Perfil. Os temas verde/rosa (`data-tema`) foram
  removidos.

## Componentes

- shadcn/ui estilo `new-york`, ícones `lucide` (`components.json`), em `src/components/ui/`.
- **Peças Nova** (cópias do registro, não editar à mão; ressincronize pelo design system):
  `barra-lateral`, `barra-superior`, `abas-inferiores`, `kpi`, `chip` (`ChipVariacao`,
  `ChipStatus`, `Contador`), `avatares`, `progresso`, `funil`,
  `barras-hachuradas`, `grade-bolinhas`, `cartao-tarefas`, `kanban`.
- `chart` não é peça Nova: é o `chart` padrão do shadcn, e a cópia da WakeCRM tem o ajuste do
  Tailwind v4. Nunca sobrescreva `src/components/ui/chart.tsx`.
- **Ressincronizar peças Nova:** sirva o `public/` do repositório do design system numa porta
  local; em `components.json`, troque `"registries": {}` por
  `"registries": {"@nova": "http://localhost:<porta>/r/{name}.json"}` (temporário); rode
  `bunx shadcn add @nova/<item>`; reverta o que o shadcn sobrescrever como efeito de
  dependência (`chart.tsx`, `button.tsx`, `card.tsx`, `package.json`, `bun.lock`); rode o
  prettier nos arquivos sincronizados; por fim volte `registries` para `{}`.
- Peças da WakeCRM: `CardDegrade` (`ui/card-degrade.tsx`, KPI em destaque escuro do "Meu
  painel" e de Vendas, com ⓘ), `ChipTemperatura` (Quente / Morno / Frio, fundo sólido) e
  `AvatarIniciais` (iniciais do nome, cor derivada do nome).
- Shell (`src/components/shell/`): `AppShell` monta a moldura com `BarraSuperior` (faixa
  branca no topo com o estado do número), `BarraLateral` (desktop: lateral escura, item
  ativo em pílula `--sidebar-accent`, usuário no rodapé via `MenuUsuario`) e `BarraInferior`
  (celular: `AbasInferiores`, pílula escura flutuante, item ativo em pílula). `navegacao.ts`
  define itens por papel e `rotaInicial`; `itensNav.tsx` liga os itens ao roteador.
- Telas redesenhadas no layout das referências: **Visão geral** (KPIs com variação,
  faturamento diário, funil com %, "Pede ação") e **Pipeline** (KPIs em 2×2, kanban com
  títulos grandes e contador, um card em destaque escuro por quadro). As demais telas herdam
  tokens e componentes.

## Regras de contraste

Os pares do tema são medidos no design system (`scripts/contraste.test.ts` de lá). Aqui:

- Texto ≥ 4,5:1; elemento não textual (item ativo, anel de foco, marca) ≥ 3:1.
- Branco sobre `--gradiente-primario`: 18,5:1 e 15,7:1 no claro; 4,85:1 e 4,57:1 no escuro.
  O degradê escuro marca seleção, então fica ≥ 3:1 contra cartão e `muted`.
- Anel de foco: `--ring` é a tinta no claro e o acento no escuro. Em elemento preenchido com
  a tinta ou o degradê (botão primário, chip selecionado), o anel usa `ring-2` com
  `ring-offset-2 ring-offset-background`; sem o espaço, ele some na cor do próprio botão.
- Link dentro de texto (`text-primary`) é a tinta, igual ao texto: fica **sempre
  sublinhado**, não só no hover.
- Cor semântica como texto no escuro usa os tons claros do tema; no cartão em destaque do
  escuro (que é claro), use chip preenchido.
- Pendente: as séries `--serie-*` não foram revalidadas no escuro para contraste de texto.

## Interação

Use HTML semântico, navegação por teclado, foco visível e contraste adequado. Rotule
controles e campos. Erro de validação fica ao lado do campo; operação assíncrona mostra
progresso e resultado. Respeite `prefers-reduced-motion`.

Regras deste projeto:

- Navegação no iOS instalado usa `window.location.href`, nunca `window.open()`.
- Permissão de push é pedida por gesto direto do usuário.
- Texto de mensagem, dado do lead e texto da IA são texto não confiável: renderize como texto.
- Ação irreversível pede confirmação (aquecido em dois passos, vincular venda, marcar mês
  pago).

## Layout e revisão

- Celular (abaixo de `md`), no jeito do WhatsApp iOS: com uma conversa aberta (`?lead=` em `/`
  e `/meus-leads`, `conversaAberta` em `navegacao.ts`) somem o cabeçalho e a barra inferior, e
  a conversa ocupa `100dvh`. O viewport usa `viewport-fit=cover`; cabeçalhos, Composer,
  sheets e drawer descontam `env(safe-area-inset-*)`.
- O Composer segue o WhatsApp iOS: `[＋] [campo em pílula] [microfone | enviar]`. O `＋`
  abre foto ou vídeo, documento e localização; o campo cresce até ~5 linhas e depois rola
  por dentro; à direita fica o microfone com o campo vazio e o enviar com texto. Enter
  envia no desktop (Shift+Enter quebra linha); no toque (`(hover: none) and (pointer:
coarse)`), Enter quebra linha e o envio é pelo botão.
- Campos (`input`, `textarea`, `select`) ficam com no mínimo 16px no celular, em qualquer
  densidade, para o iOS não dar zoom ao focar (`src/styles.css`). Nunca desligar o zoom com
  `maximum-scale` ou `user-scalable=no`.
- A barra inferior (`AbasInferiores`) é uma pílula sólida na cor da lateral (`bg-sidebar`),
  fixa acima da área segura, com alvos de pelo menos 44px; a aba ativa é uma pílula
  `--sidebar-accent` com texto branco. As abas continuam as mesmas por papel. O espaço dela
  é `--barra-inferior`: o `<main>` reserva esse padding; telas de altura fixa usam
  `altura-tela-com-barra` (termina acima da barra, como `/aprovar`) ou
  `altura-tela-sob-barra` (a lista rola por baixo e reserva o espaço no scroll interno).
- Celular segue as referências de celular do design system: cabeçalho com saudação no
  `/inicio` e listas em cartões.

- Estados que cada tela operacional precisa ter: carregando, vazio, erro e sem permissão.
- Pendências conhecidas: altura das telas antigas no celular (`h-[calc(100dvh-...)]`) e área
  útil no iPhone instalado (safe-area, teclado sobre o Composer) precisam de conferência
  em aparelho; PWA, push e retorno do WhatsApp dependem de teste em iPhone na Tela de Início.
- Revisão visual do redesign Nova Digital feita em 09/12/2026 com banco local semeado
  (1440 e 390 px, claro e escuro); não substitui o teste em aparelho.

## Manutenção

Mudança visual ou de interação atualiza o token/componente na fonte (o design system, para
peças e tema Nova; `src/styles.css`, para os tokens da WakeCRM) e esta página quando uma
regra muda. Em revisões, use as skills `web-design-guidelines` e `shadcn`.
