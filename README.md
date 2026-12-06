# IDF Design System

🔗 **Repositório:** <https://github.com/Thiago-lemes/IDF-design-system>

> **Em uma frase:** é o "kit de identidade" dos sistemas da Igreja IDF. Quem for criar um sistema novo diz **o nome, para que serve e a cor**, e todo o resto (aparência, menus, segurança, mensagens de erro) já vem pronto e igual aos demais.

## O que é este projeto

Um **guia vivo de como os sistemas da IDF devem ser**, mais as ferramentas para aplicá-lo. Ele reúne em um só lugar:

- **Regras:** os cinco padrões (menu, topo, venda, segurança, erros) em [`docs/padroes.md`](docs/padroes.md).
- **Peças prontas:** CSS (`@idf/ui`) e código TypeScript sem framework (`@idf/core`) para o menu, o tema claro/escuro, o painel de erro e o cliente da API.
- **Ferramentas:** um gerador de tema a partir de nome e cor, e um sincronizador que leva as peças para dentro de cada projeto.
- **Skills do Claude Code:** receitas que fazem o assistente criar ou adaptar um sistema do jeito da IDF.

> **Importante:** este repositório **não é uma biblioteca para instalar**. Nenhum sistema depende dele para compilar. Cada sistema leva uma **cópia** do que precisa (veja [Como um sistema usa o design system](#como-um-sistema-usa-o-design-system)).

## Comece por aqui

| Eu quero... | Vá para |
| --- | --- |
| Entender o projeto sem ser da área técnica | [Para quem não é de tecnologia](#para-quem-não-é-de-tecnologia) |
| **Ver** como fica, sem instalar nada | Abra [`docs/visual/index.html`](docs/visual/index.html) no navegador |
| **Criar** um sistema novo | [Como usar, caminho A](#a-criar-um-sistema-novo) |
| **Alinhar** um sistema que já existe | [Como usar, caminho B](#b-alinhar-um-sistema-que-já-existe) |
| **Atualizar** um sistema depois que o design system mudou | [Como usar, caminho C](#c-atualizar-um-sistema-depois) |
| Mexer no próprio design system | [Mexer neste repositório](#mexer-neste-repositório) |

---

## Para quem não é de tecnologia

### O problema que isso resolve

A Igreja IDF tem vários sistemas: **Kids** (check-in das crianças), **Lojinha**, **PDV** (o caixa), **Admin** e outros que ainda vão nascer. Se cada um fosse construído do zero, cada um ficaria com um visual, um menu e um jeito de errar diferentes. Quem usa vários sistemas se perderia, e cada novo sistema custaria semanas só para ficar "apresentável".

### A analogia

Pense numa **rede de franquias**. Toda loja da rede tem o mesmo padrão: uniforme, balcão, cardápio, regras de higiene. Mas cada loja pode ter seu nome e sua cor. Aqui é igual:

| Na franquia | Neste projeto |
| --- | --- |
| Manual da marca | Os **padrões** (`docs/padroes.md`) |
| Kit de montagem da loja (balcão, placas, uniforme) | Os **componentes e estilos** (`packages/ui`) |
| Consultor que monta a loja nova para você | O **gerador** (`packages/create-idf-app`) |
| Treinamento do gerente | As **skills** do Claude Code (`skills/`) |

### Ver como fica

Abra o arquivo [`docs/visual/index.html`](docs/visual/index.html) no navegador (duplo clique, sem instalar nada). São seis páginas para mexer: a família visual, o catálogo de componentes (digite um nome e uma cor e veja tudo se ajustar), os padrões funcionando (menu, tela de venda, painel de erro), as animações padrão, a marca da igreja em carregamento e os gráficos (troque a cor da marca e o tema e veja o padrão se ajustar). Os dados são exemplos inventados.

### O que uma pessoa ganha com isso

- **Quem usa os sistemas:** tudo parece uma coisa só. Aprendeu a usar um, sabe usar os outros.
- **Quem constrói:** o sistema novo nasce em minutos, já bonito, acessível e seguro.
- **A igreja:** menos retrabalho, menos erros e mais confiança, porque as boas práticas são aplicadas sempre da mesma forma.

### O que já vem decidido (você não precisa pensar nisso)

1. **Menu lateral igual em todos os sistemas.** No celular, ele vira uma barra de abas na parte de baixo da tela.
2. **Avatar e avisos no canto superior direito.** Sempre no mesmo lugar: tema claro/escuro, sino de avisos e menu da conta.
3. **Venda simples (PDV e Lojinha).** A tela abre já na venda, com os itens mais vendidos à mão, para atender rápido.
4. **Segurança desde o começo.** Dados pessoais e dinheiro são tratados com cuidado: o servidor sempre confere os valores, e ações sensíveis pedem confirmação de identidade.
5. **Erro sempre explicado.** Se algo der errado, a pessoa vê uma mensagem clara e um código para passar ao suporte, em vez de uma tela quebrada ou um aviso misterioso.

Além disso, **todo sistema pode ser instalado no celular** como se fosse um aplicativo (isso se chama PWA) e **o texto sempre fica legível**, porque a cor escolhida é ajustada automaticamente para ter bom contraste com o fundo.

### Um exemplo do dia a dia

Alguém da equipe quer criar o sistema da "Lojinha IDF". Ela informa:

- **Nome:** Lojinha IDF
- **Sobre:** estoque, vendas e caixa
- **Cor:** um verde (`#0b7a68`)

O gerador devolve o visual completo da Lojinha, com o verde aplicado em botões, menu e destaques, sem que ninguém precise escolher espaçamentos, tamanhos de letra ou tons de cinza.

---

## Para quem desenvolve

### Glossário rápido

| Termo | Em português simples |
| --- | --- |
| **Design system** | Conjunto de regras e peças visuais reutilizáveis. |
| **Token** | Um "apelido" para um valor visual. Em vez de repetir a cor `#0b7a68` em cem lugares, usa-se `--brand`; trocou o token, mudou em todo lugar. |
| **Contraste AA** | Padrão internacional de legibilidade: o texto precisa se destacar o bastante do fundo (razão mínima de 4,5 para 1). |
| **PWA** | Site que se instala no celular e funciona como aplicativo. |
| **Skill** | Receita que ensina o Claude Code (assistente de programação) a fazer uma tarefa do jeito da IDF. |
| **Plugin** | Pacote que entrega as skills prontas para instalar. |

### O que tem em cada pasta

| Pasta | O que é | Situação |
| --- | --- | --- |
| `packages/ui` | `@idf/ui`: tokens em CSS, animações (`motion.css`), marca em carregamento (`marca.css`), cálculo automático de cor com contraste AA, **o CSS do shell** (`shell.css`: menu lateral, topo com tema, sino e avatar, barra de abas no celular), **os primitivos** (`primitivos.css`: cartão, indicadores, estado vazio, carregando, painel de erro) a **paleta de categorias** (`series.css`: `--serie-1` a `--serie-6`) e os **gráficos** (`graficos.css`: legenda, dica, ranking, barra segmentada, medidor, calendário de calor, funil, animações de entrada e escalas de cor) | Pronto, com testes. **Falta:** botão, campos, tabela, selo, alerta, aviso rápido e diálogo (hoje vivem no CSS do hub e do Pastinho) |
| `packages/core` | `@idf/core`: TypeScript puro, sem framework. Cliente da API (cookie, cabeçalho anti-CSRF, erros no formato Problem Details), painel de erro (remove dado sensível e gera o código de suporte), menu recolhido, tema claro/escuro e o estado que liga tudo a React, Vue ou JS puro | Pronto, com testes. Em uso no hub; o Pastinho ainda não migrou |
| `packages/create-idf-app` | O gerador (`idf-app.mjs`): recebe nome + cor e entrega `tema.css`, `manifest.webmanifest` e `idf.json`. E o **sincronizador** (`idf-sync.mjs`): copia para o projeto o CSS e o núcleo e confere se a cópia está em dia | Pronto, com testes. **Falta:** gerar o projeto inteiro (menu, service worker, ícones) |
| `skills/idf-novo-sistema` | Skill para criar sistema novo, escrever telas e revisar | Pronta (v0.1) |
| `skills/idf-adotar-arquitetura` | Skill que adapta um projeto **que já existe** ao padrão, por fases (começa com um diagnóstico). Leva junto `references/arquitetura-front.md` | Pronta (v0.1) |
| `.claude-plugin` | Empacota as skills como plugin | Pronto |
| `docs/padroes.md` | Os cinco padrões, a arquitetura de tokens, as animações e a marca em carregamento, em detalhe | Pronto |
| `docs/visual/` | Páginas HTML autônomas para o desenvolvedor ver e mexer (conceito, componentes, padrões, animações, marca) | Prontas. São demonstrações: ainda não são o código real do `@idf/ui` |

### Como um sistema usa o design system

**O design system é um guia, não uma dependência.** Nenhum sistema da IDF importa pacotes daqui para compilar. Os nomes `@idf/ui` e `@idf/core` são só os nomes das pastas desta casa, não pacotes para instalar.

O que acontece, em português simples: quem cria ou atualiza um sistema **consulta** o design system (pelas skills) e leva uma **cópia** dos arquivos que precisa para dentro do projeto, na pasta `src/idf/`. Daí em diante o projeto anda sozinho e compila em qualquer máquina, sem este repositório por perto. É como copiar a receita para o seu caderno.

- **A cópia é só leitura.** Cada arquivo tem um cabeçalho dizendo de onde veio, e o `idf-lock.json` guarda a impressão digital de cada um. Para mudar o menu, o tema ou as cores, muda-se **aqui** e sincroniza-se de novo.
- **Atualizar é um comando** (`idf-sync.mjs`) ou uma frase para a skill ("atualize o design system neste projeto"). Ele mostra o que mudou, avisa se alguém editou a cópia à mão e não sobrescreve sem permissão.
- **O custo desse modelo é o desvio:** a cópia é uma foto de um momento. Se ninguém sincronizar, o projeto envelhece. Por isso existe o `--verificar`.

## Como usar

Pré-requisito: **Node 20 ou mais recente**. Não há dependências para instalar.

Há três caminhos, conforme a situação. O jeito mais simples é pelo **Claude Code** com as skills; os comandos abaixo mostram o que acontece por baixo e servem para quem prefere a linha de comando.

### Preparação (uma vez): instalar as skills

No Claude Code:

```
/plugin marketplace add Thiago-lemes/IDF-design-system
/plugin install idf-design-system
```

Alternativa manual: copiar a pasta de uma skill para `.claude/skills/` do seu projeto. A `idf-adotar-arquitetura` funciona sozinha, pois leva a arquitetura junto. Já a `idf-novo-sistema` também precisa do gerador (`packages/create-idf-app`) e de `docs/padroes.md`, então para ela prefira o plugin.

### A. Criar um sistema novo

**Pelo Claude Code** (recomendado). Peça em uma frase e a skill `idf-novo-sistema` conduz o resto:

> "Crie o sistema Lojinha IDF, para estoque, vendas e caixa, com a cor #0b7a68."

**Pela linha de comando**, só o tema:

```bash
node packages/create-idf-app/bin/idf-app.mjs   --nome "Lojinha IDF" --sobre "Estoque, vendas e caixa" --cor "#0b7a68" --saida ./meu-app
```

Isso cria, dentro de `./meu-app`:

| Arquivo | O que é |
| --- | --- |
| `src/tema.css` | As cores da marca (claro e escuro), já ajustadas para ter contraste AA |
| `public/manifest.webmanifest` | Dados para instalar o sistema no celular (PWA) |
| `idf.json` | Registro do sistema: nome, descrição, cor e perfil (equipe ou público) |

| Opção | Para que serve |
| --- | --- |
| `--nome` | Nome do sistema |
| `--sobre` | Uma frase dizendo para que ele serve |
| `--cor` | A cor da marca, em hexadecimal (ex.: `#0b7a68`) |
| `--saida` | Pasta onde os arquivos serão criados |
| `--publico` *(opcional)* | Para o público em geral: botões e letras maiores, visual mais acolhedor. Sem ele, o visual é o "de equipe", mais compacto |
| `--simular` *(opcional)* | Só mostra o relatório de contraste, sem criar nenhum arquivo |

Dica: rode primeiro com `--simular` para ver se a cor escolhida passa no contraste. Em seguida, leve o CSS e o núcleo para o projeto com o caminho C (o primeiro `idf-sync` é a "instalação").

> O gerador ainda não monta o projeto inteiro (menu, service worker, ícones). Hoje ele entrega o tema; o restante vem da skill e da cópia sincronizada.

### B. Alinhar um sistema que já existe

No Claude Code, dentro do projeto, peça: *"adapte este projeto ao padrão IDF"*. A skill `idf-adotar-arquitetura` começa por um **diagnóstico** (o que já bate, o que falta) e depois adapta **por fases**, para você revisar cada passo em vez de receber tudo de uma vez.

### C. Atualizar um sistema depois

Quando o design system mudar, traga a mudança para o projeto. Pelo Claude Code, diga *"atualize o design system neste projeto"* (skill `idf-novo-sistema`, Modo 4). Pela linha de comando:

```bash
# copia (ou atualiza) o CSS e o núcleo em src/idf e grava o idf-lock.json
node packages/create-idf-app/bin/idf-sync.mjs --destino ../meu-app/src/idf

# só confere: está em dia? alguém editou a cópia? (sai com código 1 se algo divergir)
node packages/create-idf-app/bin/idf-sync.mjs --destino ../meu-app/src/idf --verificar
```

`--forcar` sobrescreve um arquivo que foi editado à mão no projeto; use só depois de decidir o que fazer com a edição. Uma boa prática é rodar o `--verificar` no CI do projeto.

### Qual skill escolher?

| Situação | Skill |
| --- | --- |
| Criar um sistema do zero | `idf-novo-sistema` |
| Alinhar um sistema existente ao padrão | `idf-adotar-arquitetura` |
| Atualizar um projeto depois de mudanças aqui | `idf-novo-sistema` (Modo 4, sincronizar) |

### Mexer neste repositório

Para quem vai evoluir o próprio design system:

```bash
npm test    # testes do @idf/ui, do gerador/sincronizador e do @idf/core
```

Regra de ouro: **mude aqui, sincronize nos projetos.** Nunca edite a cópia em `src/idf` de um sistema; ela é só leitura e a próxima sincronização avisaria da divergência.

---

## Próximos passos

O que já foi feito: o shell (menu lateral, topo, barra de abas), o painel de erro, os primitivos, a paleta de categorias e o `@idf/core`, usados pelo hub da secretaria. Em ordem de prioridade:

1. **Componentes prontos que faltam:** botão, campos, alertas, aviso rápido (toast), diálogo, tabela, selo. Hoje estão no CSS do hub e do Pastinho (`web/src/estilos.css`, `componentes/`); extrair para o `@idf/ui`.
2. **Migrar o Pastinho** para usar a cópia sincronizada do shell, do núcleo e das séries (`idf-sync.mjs`), em um passo separado, para não misturar mudanças nos dois sistemas.
3. **`@idf/react`:** o adaptador React fino hoje mora no hub (`web/src/compartilhado/shell/`). Só vira pacote quando houver um segundo sistema em React.
4. **Venda e uso offline:** tela de venda e o suporte a PWA (instalação, funcionamento sem internet, fila de envio).
5. **Guardas automáticas:** o hub já barra cor solta, HTML cru e arquivo grande no ESLint; levar essas regras para um pacote comum e acrescentar `npm audit` no CI.
6. **Como os sistemas recebem o design system:** decidido. Nenhum sistema depende dele; cada um tem uma cópia em `src/idf`, mantida pelo `idf-sync.mjs` (ver "Como um sistema usa o design system").
7. **Gerador completo e prova real:** gerar um sistema de ponta a ponta (menu, service worker, ícones).

## Quer saber mais?

Os detalhes técnicos de cada regra (tamanhos, cores derivadas, política de erros, PWA) estão em [`docs/padroes.md`](docs/padroes.md).
