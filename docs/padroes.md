# Padrões IDF

Decisões que valem para todo sistema da Igreja IDF. A prova visual está nas páginas de conceito (ver README). Aqui ficam as regras.

## Arquitetura de tokens

| Camada | O que é | Quem muda |
|---|---|---|
| 1 · Primitivos | Escalas brutas (paleta, espaço 4-8-12-16-24-32, tipo, movimento) | Só o design system |
| 2 · Semânticos | Papéis: `--bg`, `--surface`, `--text`, `--line`, `--brand*`, `--ok`, `--warn`, `--danger`, `--info`, `--radius`, `--ctl` | Só o design system |
| 3 · Registro | **Operacional** (equipe: 8/12 px, controle 36 px) ou **expressivo** (público: 14/20 px, 44 px, Bricolage nos títulos). PDV usa escala de toque (56 px) | O gerador, pela descrição do sistema |
| 4 · Produto | Só a cor de marca: `--brand`, `--brand-on`, `--brand-text`, `--brand-soft`, `--brand-line`, `--hero` | O gerador, a partir de uma cor |

Estados (`ok`, `warn`, `danger`, `info`) são idênticos em todos os produtos. Todo token existe nos dois temas.

### Tokens de marca (todos derivados de uma cor)

- `--brand`: preenchimento (botão principal, aba ativa).
- `--brand-on`: texto sobre `--brand`, branco ou escuro conforme o contraste (AA, 4,5:1).
- `--brand-text`: links, abas e texto de marca. Ajustado até 4,5:1 sobre `--brand-soft`.
- `--brand-soft`: fundo suave.
- `--brand-line`: contorno, ícone, trilho de switch. Mínimo 3:1 sobre a superfície.
- `--hero`: fundo do menu lateral. Texto branco com 4,5:1.

## Animações padrão

Arquivo: `@idf/ui/motion.css` (importe depois de `tokens.css`). Duração e curva vêm de tokens; anime só `transform` e `opacity`.

| Token | Valor | Uso |
|---|---|---|
| `--t-toque` | 120 ms | Pressionar, hover |
| `--t-troca` | 200 ms | Trocar estado, fade, popover |
| `--t-entra` | 300 ms | Toast, sheet, menu lateral, lista |
| `--ease-entra`, `--ease-sai`, `--ease-troca` | curvas | Entrar desacelera, sair acelera, trocar é suave |

| Atributo ou classe | Efeito | Onde |
|---|---|---|
| `data-anim="fade"`, `"sobe"`, `"desce"`, `"escala"` | Entrada | Item novo, toast, menu da conta, modal |
| `data-anim="sheet"`, `"lateral"` | Entra por baixo ou pela esquerda | Carrinho e menu no celular |
| `data-anim="sai"` | Saída com fade | Remoção |
| `data-anim="erro"`, `"pulso"` | Balança, pulsa | Campo inválido; contador do carrinho ou sino |
| `data-anim-fundo` | Fade do fundo escurecido | Modal e sheet |
| `data-anim-lista` | Filhos em cascata (40 ms, até 8) | Listas e grades |
| `.idf-toque` | Escala 0,97 ao pressionar | Botões e tiles |
| `.idf-spin`, `.idf-skel` | Carregando | Botão em ação, esqueleto de lista |

Regras: movimento explica uma mudança, nunca enfeita; nada acima de 300 ms; o PDV não usa cascata (a venda não espera animação). Com `prefers-reduced-motion`, as durações vão a 0, o esqueleto para e o spinner desacelera.

## Marca em carregamento

Arquivo: `@idf/ui/marca.css` (depois de `motion.css`). O símbolo da igreja são seis traços, cada um uma camada de máscara; a cor padrão é a do texto (`--marca-cor` troca). Duas animações oficiais, só `transform` e `opacity`:

| Variante | Efeito | Uso |
|---|---|---|
| `data-marca="monta"` | Traços chegam dos cantos e se encaixam | Abertura do app (com o nome, `.idf-abertura`), troca de sistema |
| `data-marca="tracos"` | Traços acendem em sequência | Painel ou tela que demora, botão de destaque (`data-tam="pq"`), barra de sincronização |

Esqueleto (`.idf-skel`) continua nas listas e tabelas; spinner (`.idf-spin`) nas ações de menos de 1 s. O PDV nunca usa a marca. Com `prefers-reduced-motion`, os traços ficam inteiros e a marca pulsa de leve em opacidade. Não distorcer nem trocar a proporção. A fonte é PNG (símbolo com 259 px): nítida até uns 130 px; para mais, trocar as máscaras por SVG vetorial.

## Os cinco padrões

1. **Menu lateral igual ao do Pastinho.** 236 px na cor `--hero`, abas em pílula (ativa em branco), botão de recolher embaixo (80 px recolhido). Celular: barra superior com logo e barra de abas flutuante embaixo. Pontos de corte 699 px e 1024 px.
2. **Avatar e avisos no canto superior direito.** Pílula fixa com tema, sino (contador e painel) e avatar (menu da conta: Minha conta, Meus sistemas, tema, Sair).
3. **Venda simples (PDV e Lojinha).** Abre na venda. Destaques: Mais vendidos hoje, combos, categorias, selo de estoque baixo, Repetir última. Pagamento no carrinho. `F2` cobra, `Esc` volta. PDV abre com o menu recolhido.
4. **Front seguro.** Cookie `HttpOnly` e cabeçalho anti-CSRF, CSP rígida, sem HTML cru nem `eval`, service worker sem cache de dado pessoal ou financeiro, servidor recalcula dinheiro, idempotência na venda, reautenticação em ação sensível, telemetria sem dado pessoal, `npm audit` no CI.
5. **Erro sempre explicado.** Mensagem, código, status, número da requisição e detalhes técnicos. Stack sempre em sistema interno; fora da tela em sistema público (vai para o Sentry). Chave `mostrarStack` no pacote para mudar a política.

## Limpeza da stack antes de exibir ou copiar

Remover query string, e-mails, tokens (`Bearer`, `token=`, `sessao=`) e caminhos do computador; no máximo 12 linhas.

## PWA

Todo sistema é instalável (`manifest.webmanifest` com ícones 192, 512 e maskable, `display: standalone`, `theme_color` = `--hero`). Estados tratados: convite de instalação (Android e iPhone), sem conexão (fila com "Pendente de envio") e nova versão disponível. Dinheiro nunca é dado como pago antes da confirmação do servidor.

## Paleta de categorias (`--serie-1` a `--serie-6`)

Arquivo: `@idf/ui/series.css` (depois de `tokens.css`). Uma cor por categoria (turma, modelo de culto, origem), a mesma em todas as telas, atribuída por posição na ordem em que o sistema de origem entrega as categorias; depois da sexta, recomeça. Cada token tem valor para o tema claro e para o escuro, validado com o validador da skill `dataviz` (luminosidade, croma, separação para daltonismo entre vizinhas) e com 3:1 sobre a superfície (`test/series.test.mjs`). `--serie-N-tom` guarda o tom original do Pastinho, para tinta suave (`color-mix(in srgb, var(--serie-N-tom) 14%, var(--surface))`) e faixa, onde o nome sempre acompanha. Série única (uma medida ao longo do tempo) usa `--brand`. A cor nunca é a única informação.

## Gráficos

Arquivo: `@idf/ui/graficos.css` (depois de `tokens.css`, `motion.css`, `series.css` e `primitivos.css`). Traz os tokens `--graf-*` e as classes `idf-*` dos gráficos; a página `docs/visual/06-graficos.html` mostra cada um funcionando com os arquivos reais. O gráfico é desenhado pelo sistema (SVG, Recharts ou outro); o design system decide **como ele se parece e se comporta**.

**Escolha da forma, antes da cor.** Um número só é cartão de número (`idf-kpi`), não um gráfico de uma barra. Parte de um todo é barra segmentada (`idf-seg`), não rosca nem pizza. Uma razão contra um limite é medidor (`idf-medidor`). Duas medidas de escalas diferentes viram dois gráficos pequenos; **nunca eixo duplo**.

**Cor.** Série única (uma medida, um ranking) usa `--graf-destaque`, que é o `--brand-line` da marca (contorno com 3:1 sobre a superfície; o laranja puro de uma marca clara não chega a isso). Várias séries usam `--serie-1` a `--serie-6`, a mesma cor para a mesma categoria em todas as telas; mais de seis, agrupe o resto em "Outros" (`--graf-outros`) em vez de repetir cores. Magnitude (calendário de calor, funil) usa a escala `--graf-seq-1` a `-5`, de um matiz só, o da marca. Acima/abaixo de uma referência usa `--graf-div-menos`, `--graf-div-centro` e `--graf-div-mais`. O texto sobre um preenchimento de série usa `--serie-N-sobre`, que passa em contraste nos dois temas (`test/graficos.test.mjs`). Texto nunca usa a cor da série: valor e rótulo ficam em `--text` e `--soft`, e a cor vai numa marca ao lado.

**Marcas.** Barra até 24 px (`--graf-barra-max`), com ponta de dado arredondada em 4 px e base reta; linha de 2 px; ponto final de 8 px com anel de 2 px na cor da superfície; 2 px de vão entre preenchimentos que se tocam (sem borda); grade em hairline sólida, nunca tracejada. Rótulo direto só no extremo ou na ponta, nunca em todo ponto.

**Interação.** Legenda sempre que houver duas séries ou mais; como botão, liga e desliga a série (ao menos uma fica ligada). Dica (`idf-dica`) no hover e no foco do teclado; nos gráficos de linha e área, as setas percorrem os pontos e Esc fecha. Todo gráfico tem **visão em tabela** (`idf-tabela-vista`) com os mesmos dados e, quando fizer sentido, exportação em CSV. Filtros de período ficam numa barra única acima de tudo que eles controlam, nunca dentro do cartão.

**Estados.** Carregando usa `idf-skel` com o formato do gráfico (sem salto de layout); vazio explica o motivo e oferece uma ação; erro usa o painel `idf-erro` com o código de suporte.

**Movimento.** Entrada dos gráficos por `data-anim` (`linha`, `cresce-x`, `cresce-y`, `pop`, `surge`) com `--t-grafico` (600 ms), `--t-grafico-linha` (1200 ms) e `--graf-cascata` (60 ms); tudo vai a zero em "reduzir movimento". A regra de animar só `transform` e `opacity` tem **uma exceção, o traço da linha** (`stroke-dashoffset`, só em `<path pathLength="1">`), porque é o que faz a linha "se desenhar".

**Acessibilidade.** Cor nunca é a única informação (legenda, rótulo seletivo, dica e tabela). Status usa ícone e texto. Botões de legenda e de alternar têm 44 px em tela de toque.

## Shell e núcleo sem framework

- `@idf/ui/shell.css`: o contrato em classes `idf-*` e atributos `data-*` dos padrões 1 e 2 (menu lateral de 236 px, 80 px recolhido, pílula com tema, sino e avatar, barra de abas flutuante no celular; cortes em 700 e 1024 px). O comentário no topo do arquivo mostra o HTML.
- `@idf/ui/primitivos.css`: `idf-cartao`, `idf-kpis`, `idf-vazio`, `idf-carregando` e o painel de erro `idf-erro`.
- `@idf/ui/graficos.css`: tokens e componentes de gráfico (ver "Gráficos").
- `@idf/core` (TypeScript puro, sem DOM obrigatório): `criarCliente` (cookie, cabeçalho anti-CSRF configurável, Problem Details para `ErroApp`, nunca guarda token), `montarPainelErro` e `limparStack` (regra do padrão 5), `criarMenuRecolhido`, `criarTema` e `criarEstado` (a ponte com React, Vue ou JS puro é `assinar` + `ler`).
