# A linha do Google antes do site

Maqueta de uma escola de reforço 100% online, feita para discutir um ponto só e não o desenho das
telas. Next.js, uma página, todos os dados inventados dentro de `lib/dados.js`, sem backend, sem
banco e sem nenhuma chamada externa. A escola, o domínio, os textos, os endereços e a contagem de
links são de exemplo, e nenhum número da página é um orçamento.

## Para que existe

O escopo pedido tem quatorze itens: h1, meta description, 301 nas URLs com `/index.php/`, alt-text,
schema do setor educacional, sitemap, robots, reorganização do blog, ajustes de texto. Dá para
discutir item por item durante semanas.

Três deles decidem o resultado, e os três se encontram no mesmo lugar: a linha que a mãe lê no
Google antes de qualquer página do site abrir. É lá que o primeiro contato acontece, e é lá que
uma escola de Curitiba que dá aula online é lida como escola presencial de Curitiba.

A página mostra as mesmas cinco linhas de resultado e quatro chaves mudam o que está escrito nelas.

## As quatro chaves

**1. O que já foi reescrito.** Em Como está hoje, o WordPress publica sozinho: título com o nome da
página e o nome da escola, descrição cortada no meio de uma frase sobre unidade e aula presencial.

Em Só as descrições, que é o item exatamente como foi pedido, a descrição fica boa e o título
continua o mesmo. O placar embaixo não sai de 0 de 4, porque a parte que a mãe lê primeiro não foi
tocada. Esse é o ponto inteiro da maqueta.

Em Título e descrição juntos, o placar vai a 4 de 4. É o mesmo trabalho, feito na mesma passada,
com o título entrando junto.

O post do blog tem marca cinza de propósito. O título dele fala do assunto, e quem tem que dizer
online é a página de serviço para onde ele leva.

**2. Como o schema marca a escola.** O schema do setor educacional carrega endereço. Marcado como
negócio local, Curitiba vira a área de atendimento e o Google entende escola de Curitiba. Marcado
como organização com atendimento nacional, Curitiba continua na página como origem e o atendimento
é o país. A cidade não sai, muda de lugar, e os dois blocos de leitura mostram o que muda para quem
procura de São Paulo e para quem procura de Curitiba.

**3. As 19 URLs com /index.php/.** Liga o 301 e os endereços trocam nas linhas de resultado e na
tabela do fim.

**4. Os links dentro dos posts e do menu.** Essa é a chave que costuma ficar de fora. Com o 301
ligado e os links ainda apontando para o endereço antigo, a última coluna da tabela inteira vira
passa pelo desvio, e a conta de links velhos fica em 59. Ligando as duas, tudo chega direto e a
conta zera.

## Rodar

```
npm install
npm run dev
```

Build de produção com `npm run build`. Para servir no GitHub Pages, `PAGES=1 npm run build` gera
`out/` já com o basePath do repositório.

## Conferir

`verificar.mjs` dirige a página em Chrome headless por CDP, clicando nos botões de verdade e lendo
o DOM depois de cada clique. São 28 checagens.

```
google-chrome --headless --remote-debugging-port=9222 --user-data-dir=/tmp/perfil about:blank &
npm run build && npx next start -p 3111 &
node verificar.mjs http://localhost:3111
```

## Estrutura

```
app/page.js            a página, as quatro chaves e os placares
app/globals.css        todo o estilo
components/Resultado.js uma linha de resultado do Google
components/Enderecos.js a tabela das 19 URLs
lib/dados.js           todos os dados inventados, trocar aqui troca a página
verificar.mjs          as 28 checagens em Chrome headless
```
