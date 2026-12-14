# Barro

Tema da vitrine nova da Yampi para marcas de feito à mão: cerâmica, velas, papelaria, decoração, café e
chocolate artesanais e cosmética natural. Papel com textura, colagens de fotos coladas com fita,
sublinhados desenhados à mão e selos redondos contam a história de quem faz. São as seções, os modelos de
página e os componentes que desenham as páginas da loja.

## Usar numa loja

Instale o Barro pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de
código do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Seções da página inicial:** banner principal (colagem, moldura orgânica com selo, bilhete sobre a foto
  ou só a arte), faixa de vantagens, categorias (seixos, etiquetas ou fotos coladas), peças da semana em
  mosaico, vitrine de coleção, feito à mão em etapas, quem faz, diário do ateliê, para presentear,
  depoimentos em bilhetes, feito à mão x em série, selo do ateliê, próximo lote com contagem regressiva,
  perguntas frequentes, cartas do ateliê, imagem com texto, texto, visto em, vídeo e banners.
- **Página de produto:** três layouts (editorial, duas colunas com a compra fixa e colagem), fotos com
  legendas, notas "Cada peça é única" e "Embrulho para presente", garantias perto do botão, história da
  peça, ficha de materiais, medidas e cuidados, selo do ateliê, barra de compra fixa, compre junto,
  avaliações em bilhetes e produtos relacionados.
- **Landing pages:** o kit de conversão desenhado no estilo do tema, com o grupo "Landing page" nas
  configurações (compra, contagem, garantias, avaliações, cor do botão e botão fixo no celular), e as
  seções do tema que valem nelas: história da peça, etapas, comparativo, presente, selo, depoimentos e
  barra de compra fixa.
- **Em cada seção:** esquema de cores (papel, kraft, acento ou tinta), bordas retas, rasgadas ou onduladas,
  espaço em volta e as variantes de layout dela. Nos títulos, um trecho entre asteriscos sai em itálico e
  sublinhado à mão.
- **Estilos para escolher:** cabeçalho caderno, com selo ou lateral; card em moldura de papel, foto colada
  ou etiqueta; sacola em gaveta, janela ou sob o ícone; rodapé bilhete, colunas ou carimbo; fotos do
  produto com tira de miniaturas, miniaturas ao lado ou todas com legendas; filtros num painel, num
  fichário ou em etiquetas no topo.
- **Presets:** Argila (o padrão: creme, terracota e oliva), Anil (azul-anil e ocre, com a Gelasio) e Carvão
  (cinza-carvão e mostarda, com o cabeçalho lateral).

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o catálogo.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, as ilustrações, o CSS, as fontes, os
  ícones e as miniaturas do editor.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install` e `npm run build`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Fontes

As três vêm do Google Fonts e são servidas pelo próprio tema, em `public/fonts/`, só nos subconjuntos
latin e latin-ext. Todas usam a [SIL Open Font License 1.1](https://openfontlicense.org).

- [Alegreya](https://fonts.google.com/specimen/Alegreya), de Juan Pablo del Peral, da Huerta Tipográfica.
- [Alegreya Sans](https://fonts.google.com/specimen/Alegreya+Sans), da Huerta Tipográfica.
- [Gelasio](https://fonts.google.com/specimen/Gelasio), de Eben Sorkin.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença do código é a MIT
([`LICENSE`](LICENSE)).
