# tema-barro

O Barro é o tema da vitrine nova da Yampi para marcas de feito à mão. A plataforma da Yampi monta o modelo de
cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica
o uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo. Toda seção tem o seu `index.tsx`.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o card e as grades de produto (`card.tsx`), a
  vitrine que a categoria, a coleção e a busca dividem (`listing.tsx`), o que mais de uma seção usa (`shared.tsx`,
  com o título de trecho marcado, o bloco, o selo redondo e as fotos), as ilustrações em SVG que entram onde ainda
  não há foto (`sketch.tsx`), os traçados dos ícones (`icons.ts`), o código do navegador e as ilhas (`client.tsx`)
  e os substitutos de `next/*` (`shims/`).
- `styles/`: as fontes (`fonts.css`) e um CSS só (`theme.css`), com os tokens em `:root`: as cores, o grão do
  papel (`--grain-soft`, `--grain-strong`), o traço à mão (`--scribble`), as bordas rasgada e ondulada e a borda
  irregular das fotos (`--deckle`).
- `public/`: fontes, ícones, as miniaturas dos selects de layout (`editor/`) e as imagens do catálogo, servidos em
  `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, selos, nota, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu, busca, filtros e ordenação são popover;
   carrosséis são scroll-snap, com setas e marcadores do próprio CSS (`::scroll-button`, `::scroll-marker`) onde
   o navegador tem. Uma ilha é um componente `'use client'`, exportado pelo nome, com duas pontas que usam o
   mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento.
5. **Cor só pelos tokens.** As configurações globais escrevem `--c-*` em `:root`; as seções usam os tokens de
   contexto (`--bg`, `--fg`, `--fg-2`, `--line`, `--tint`, `--btn`), que o esquema de cores (`data-scheme`) de cada
   seção troca. Cor fixa no CSS, só no que fica sobre foto, nas sombras e no kraft das ilustrações e da fita
   adesiva, misturado aos tokens.
6. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
7. **Os presets trazem todas as cores e todos os estilos.** Uma configuração que um preset muda e outro não
   deixaria a loja com a do preset anterior ao trocar. Por isso os estilos (cabeçalho, carrinho, rodapé, card,
   galeria do produto, filtros) moram nas configurações globais, e não nas seções: preset só muda o que é global.
8. **Ícone novo** entra com o traçado em `src/icons.ts`, o SVG com o mesmo traçado em `public/icons/` (é o que o
   editor mostra) e a opção nos `schema.json` que escolhem ícone.
9. **Fonte nova** entra em `woff2`, só latin e latin-ext, em `public/fonts/`, com o `@font-face`, a fonte de
   reserva com as métricas ajustadas em `styles/fonts.css` e a opção em `font_heading` e `font_body`. O
   `src/index.tsx` pré-carrega a fonte do texto.
10. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
    confere o formato.
11. **Um CSS só,** sem framework: cada regra pesa em todas as páginas.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (vantagens, compra, garantias,
  história da peça, etapas, comparativo, avaliações, presente, selo, perguntas frequentes e barra de compra
  fixa), sem seção fixa. A contagem regressiva e as pessoas na loja ficam de fora: o prazo e o número são do
  lojista, e ele as acrescenta com dados verdadeiros.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit ao carrinho" (`addKit`, o padrão do componente), com a palavra "carrinho" do tema.
- O grupo "Landing page" das configurações globais escolhe o desenho do kit: a compra (`lp_offer_style`: ficha,
  colagem ou centralizada), a contagem (carimbos, faixa ou bilhete), as garantias (selos, lista ou cartões), as
  avaliações (bilhetes ou lista), a cor do botão de compra e o botão fixo no celular (`lp_mobile_bar`).
- O CSS das classes `landing-*` e `lp-*` fica no fim do `styles/theme.css`, com os tokens do tema.
- Têm `landing` em `pages` as seções do tema pensadas para vender um produto: `piece-story` (história da peça,
  com as fotos dele), `process` (etapas), `compare` (feito à mão x em série), `gift` (presente), `seal` (selo e
  garantia), `notes` (depoimentos em bilhetes), `product-sheet` (ficha da peça) e `sticky-buy` (barra de compra
  fixa, que lê `model.product` e leva ao bloco de compra), além das de conteúdo `banners`, `faq`, `image-text`,
  `journal`, `logos`, `maker`, `rich-text`, `trust-bar` e `video`. Os botões delas levam a `#comprar` na landing
  page quando ficam sem link.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  dá à vitrine de 4 a 6 colunas e aumenta a galeria do produto; o texto longo (`.prose`) fica em 72ch.
- O layout da página de produto (`product_layout`) é global: editorial (o nome no alto, num título só para os
  olhos, com o `h1` da ProductView escondido; foto e compra num cartão de papel lado a lado; a descrição vira a
  história da peça, em texto largo e com capitular), duas colunas (as fotos rolam e a compra fica fixa ao lado,
  com a descrição em acordeão ou abas) e colagem (as fotos coladas com fita, `Plates` com `data-kind="collage"`).
- As fotos (`product_gallery`) vêm da ProductView (tira de miniaturas ou miniaturas ao lado) ou de `Plates`,
  todas à vista e com legendas; em `Plates`, a foto é a do produto, e não a da variação escolhida.
- As ilhas ficam dentro de `<yampi-island>`, que a plataforma desenha com `display: contents`: para a grade da
  página, a `.product` é filha da `.product-page`, mas no seletor ela é neta (use o seletor de descendente).
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto: o que
  muda de peça para peça vai nas especificações, e a ficha da peça (`product-sheet`) junta esse cartão aos
  textos do lojista que valem para todas (materiais, cuidados).

## Estilo do tema

- **Segmento:** feito à mão e artesanal: cerâmica, velas, papelaria, decoração, café e chocolate artesanais e
  cosmética natural, de ateliês pequenos que vendem a história de quem faz.
- **Tom:** autoral e próximo, de ateliê. Os textos falam com "você" e contam o processo ("Feito à mão, sem
  pressa", "Cada peça é única", "Chega embrulhado, com cartão"): peça, lote, fornada, ateliê, bancada, sacola.
  A urgência vem da escassez real (lote pequeno, estoque baixo) e de prazos do lojista, sempre com o aviso
  `manual`; nada de número inventado por padrão.
- **Tipografia:** Alegreya nos títulos, serifada de caligrafia, com um itálico expressivo no trecho marcado e no
  nome das peças; Alegreya Sans no texto, humanista e legível. A Gelasio é a serifada clássica do Anil. Rótulos
  em maiúsculas espaçadas, com um traço à mão antes.
- **Cores:** `--c-bg` creme-papel, `--c-surface` kraft, `--c-text` marrom-tinta, `--c-accent` terracota (botão,
  selos, números), `--c-support` verde-oliva (sublinhados, ícones e ilustrações) e `--frame`, o papel claro das
  molduras, bilhetes e cartões, que escurece no esquema escuro (`light-dark()`).
- **Formas e ritmo:** papel com grão (`--paper`), molduras de borda irregular (`--deckle`), fita adesiva, pesponto
  tracejado, bordas de seção rasgadas ou onduladas, selos redondos com texto em volta e o botão recortado à mão
  (`--rb`). Cantos quase retos (`--radius` de 3px) e sombra de papel (`--shadow-paper`). Na rolagem, os blocos
  sobem de leve e os sublinhados se desenham.
- **Variações:** cabeçalho caderno, com selo ou lateral; menu em gaveta numerada ou tela cheia; sacola em
  gaveta, janela ou sob o ícone; rodapé bilhete, colunas com borda rasgada ou carimbo; card em moldura de papel,
  foto colada ou etiqueta pendurada; produto editorial, em duas colunas ou em colagem; fotos em tira, ao lado ou
  com legendas; filtros num painel, num fichário ou em etiquetas; banner em colagem, moldura, bilhete ou só a
  arte; categorias em seixos, etiquetas ou fotos coladas.
- **Presets:** Argila (o padrão: terracota e oliva, cabeçalho caderno, produto editorial, card em moldura),
  Anil (azul-anil e ocre, Gelasio, botão reto em maiúsculas, papel marcado, fotos de borda reta, cabeçalho com
  selo, duas colunas, fichário, foto colada, rodapé carimbo) e Carvão (escuro, mostarda e sálvia, botão em
  pílula, cabeçalho lateral, colagem, etiquetas no topo, card etiqueta).
- **Fotos:** luz natural e fundo de mesa, bancada ou tecido cru: as peças, as mãos trabalhando e o embrulho. Sem
  rosto identificável nem logo. Onde não há foto, o tema desenha as ilustrações de `sketch.tsx`, nas cores dele.
- **Evite:** branco frio de estúdio, cor saturada, canto arredondado demais, ícone sem traço à mão e a cara de
  loja de departamentos (selo em cima de selo, preço gritando).

## Antes de dar por pronto

- `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste (o
  `yampi theme push` devolve o link), em 390, 768, 1440 e 1920 px de largura e nos três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release
  (`gh release create vX.Y.Z`) com as notas do `catalog.changes`, em **Mudanças incompatíveis** (com a
  migração), **Novidades** e **Correções**, e publica essa versão no catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
