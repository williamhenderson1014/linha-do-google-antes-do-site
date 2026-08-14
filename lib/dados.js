// Todos os dados desta página são inventados. A escola, os endereços, os textos e os números
// existem só para mostrar uma diferença, e nada aqui é um orçamento nem um diagnóstico do site
// de ninguém. Trocar o conteúdo deste arquivo troca a página inteira.

export const ESCOLA = 'Escola Passo Certo'
export const DOMINIO = 'escolapassocerto.com.br'

// As cinco páginas que a maqueta mostra na linha de resultado. Cada uma tem o que o WordPress
// publica hoje sozinho e o que ficaria escrito à mão.
export const PAGINAS = [
  {
    id: 'inicio',
    tipo: 'servico',
    rotulo: 'Início',
    urlVelha: '/index.php/',
    urlNova: '/',
    tituloHoje: 'Início | Escola Passo Certo',
    descricaoHoje:
      'Escola Passo Certo. Reforço escolar com professores qualificados e acompanhamento individual. Agende sua aula presencial na nossa unidade e conheça a nossa …',
    tituloNovo: 'Reforço escolar online do 6º ano ao 3º médio | Passo Certo',
    descricaoNova:
      'Aula ao vivo, um professor por aluno, no horário que der em casa. Matemática, redação e ciências. Escola de Curitiba, atende o Brasil inteiro.',
  },
  {
    id: 'matematica',
    tipo: 'servico',
    rotulo: 'Reforço de matemática',
    urlVelha: '/index.php/matematica/',
    urlNova: '/reforco-de-matematica/',
    tituloHoje: 'Matemática | Escola Passo Certo',
    descricaoHoje:
      'A nossa metodologia de matemática foi desenvolvida ao longo de anos de experiência em sala de aula, com material próprio e turmas reduzidas na unidade …',
    tituloNovo: 'Reforço de matemática online, aula ao vivo um a um | Passo Certo',
    descricaoNova:
      'Professor de matemática só para o seu filho, ao vivo, com a prova da semana em cima da mesa. Da tabuada à função do segundo grau. Avulsa ou mensal.',
  },
  {
    id: 'redacao',
    tipo: 'servico',
    rotulo: 'Reforço de redação',
    urlVelha: '/index.php/redacao/',
    urlNova: '/reforco-de-redacao/',
    tituloHoje: 'Redação | Escola Passo Certo',
    descricaoHoje:
      'Aulas de redação para o Enem e para os vestibulares. Venha conhecer a nossa escola e converse com a coordenação sobre a turma mais adequada para o seu …',
    tituloNovo: 'Reforço de redação online com correção comentada | Passo Certo',
    descricaoNova:
      'Redação corrigida uma a uma, com o professor lendo junto na tela. Enem e vestibular, dois textos por semana. Tudo online, de qualquer cidade.',
  },
  {
    id: 'professores',
    tipo: 'servico',
    rotulo: 'Nossos professores',
    urlVelha: '/index.php/equipe/',
    urlNova: '/nossos-professores/',
    tituloHoje: 'Equipe | Escola Passo Certo',
    descricaoHoje:
      'Conheça a equipe da Escola Passo Certo. Professores com formação e experiência em sala de aula, prontos para receber o seu filho na nossa unidade em …',
    tituloNovo: 'Os professores que dão a aula online | Passo Certo',
    descricaoNova:
      'Quem entra na chamada com o seu filho, o que cada um ensina e há quanto tempo. A aula é sempre com o mesmo professor, não com quem estiver livre.',
  },
  {
    id: 'post',
    tipo: 'post',
    rotulo: 'Post do blog',
    urlVelha: '/index.php/blog/como-ajudar-filho-matematica/',
    urlNova: '/blog/como-ajudar-seu-filho-com-matematica-em-casa/',
    tituloHoje: 'Como ajudar seu filho com matemática em casa | Escola Passo Certo',
    descricaoHoje:
      'Publicado em . Muitos pais nos procuram com a mesma dúvida e resolvemos escrever este texto. Leia mais e deixe o seu comentário abaixo, a nossa equipe …',
    tituloNovo: 'Como ajudar seu filho com matemática em casa, sem virar professor',
    descricaoNova:
      'O que dá para fazer na mesa da cozinha em vinte minutos, e a hora em que insistir sozinho atrapalha mais do que ajuda. Escrito por quem dá a aula.',
  },
]

// O que o Google entende da escola conforme o schema estiver marcado.
export const SCHEMA = {
  local: {
    rotulo: 'Negócio local em Curitiba',
    leitura: 'Escola de Curitiba, atende Curitiba e região.',
    tipo: 'LocalBusiness, endereço em Curitiba, sem área de atendimento declarada',
    saoPaulo:
      'Quem procura de São Paulo encontra uma escola de outra cidade e sai antes de descobrir que a aula é online.',
    curitiba:
      'Aqui o sinal local trabalha a favor, e é por isso que ele não sai do site, muda de lugar.',
  },
  nacional: {
    rotulo: 'Origem em Curitiba, atendimento nacional',
    leitura: 'Escola com origem em Curitiba, aula online, atende o Brasil inteiro.',
    tipo: 'EducationalOrganization com áreaAtendida Brasil, mais Course em cada página de serviço',
    saoPaulo:
      'Quem procura de São Paulo vê uma aula que atende ela, e Curitiba aparece como de onde a escola veio.',
    curitiba:
      'Curitiba continua escrita na página como origem, então quem procura aqui continua achando vocês.',
  },
}

// As 19 páginas com /index.php/ no endereço, e quantos links internos apontam para cada uma.
export const URLS = [
  { velha: '/index.php/', nova: '/', links: 11 },
  { velha: '/index.php/matematica/', nova: '/reforco-de-matematica/', links: 6 },
  { velha: '/index.php/redacao/', nova: '/reforco-de-redacao/', links: 4 },
  { velha: '/index.php/ciencias/', nova: '/reforco-de-ciencias/', links: 3 },
  { velha: '/index.php/ingles/', nova: '/reforco-de-ingles/', links: 2 },
  { velha: '/index.php/equipe/', nova: '/nossos-professores/', links: 3 },
  { velha: '/index.php/sobre/', nova: '/sobre-a-escola/', links: 3 },
  { velha: '/index.php/contato/', nova: '/contato/', links: 5 },
  { velha: '/index.php/planos/', nova: '/planos-e-valores/', links: 4 },
  { velha: '/index.php/perguntas-frequentes/', nova: '/perguntas-frequentes/', links: 2 },
  { velha: '/index.php/depoimentos/', nova: '/depoimentos/', links: 1 },
  { velha: '/index.php/blog/', nova: '/blog/', links: 5 },
  { velha: '/index.php/blog/como-ajudar-filho-matematica/', nova: '/blog/como-ajudar-seu-filho-com-matematica-em-casa/', links: 2 },
  { velha: '/index.php/blog/rotina-de-estudo/', nova: '/blog/montar-uma-rotina-de-estudo-que-o-aluno-cumpre/', links: 2 },
  { velha: '/index.php/blog/nota-baixa-o-que-fazer/', nova: '/blog/nota-baixa-no-bimestre-o-que-fazer/', links: 1 },
  { velha: '/index.php/blog/enem-cronograma/', nova: '/blog/cronograma-de-estudo-para-o-enem/', links: 1 },
  { velha: '/index.php/blog/aula-online-funciona/', nova: '/blog/aula-online-funciona-mesmo/', links: 2 },
  { velha: '/index.php/politica-de-privacidade/', nova: '/politica-de-privacidade/', links: 1 },
  { velha: '/index.php/trabalhe-conosco/', nova: '/trabalhe-conosco/', links: 1 },
]

export const TOTAL_LINKS = URLS.reduce((soma, item) => soma + item.links, 0)
