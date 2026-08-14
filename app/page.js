'use client'

import { useState } from 'react'
import { PAGINAS, SCHEMA, URLS, TOTAL_LINKS } from '../lib/dados'
import Resultado from '../components/Resultado'
import Enderecos from '../components/Enderecos'

function Controle({ rotulo, valor, opcoes, aoTrocar }) {
  return (
    <div className="controle">
      <span>{rotulo}</span>
      <div className="opcoes">
        {opcoes.map((opcao) => (
          <button
            key={opcao.valor}
            type="button"
            data-ativo={valor === opcao.valor ? 'sim' : 'nao'}
            onClick={() => aoTrocar(opcao.valor)}
          >
            {opcao.texto}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Pagina() {
  const [modo, setModo] = useState('hoje')
  const [schema, setSchema] = useState('local')
  const [enderecoNovo, setEnderecoNovo] = useState(false)
  const [linksRefeitos, setLinksRefeitos] = useState(false)

  const leitura = SCHEMA[schema]
  const servicos = PAGINAS.filter((pagina) => pagina.tipo === 'servico')
  const dizemOnline = servicos.filter((pagina) =>
    /online/i.test(modo === 'juntos' ? pagina.tituloNovo : pagina.tituloHoje),
  ).length
  const linksVelhos = enderecoNovo && linksRefeitos ? 0 : TOTAL_LINKS

  return (
    <main className="pagina">
      <header className="cabecalho">
        <h1>A linha do Google antes do site</h1>
        <p>
          Uma escola de reforço 100% online, com base em Curitiba e alunos no país inteiro, pede
          três coisas: h1 e meta description em todas as páginas, 301 nas URLs com /index.php/ e
          schema do setor educacional. Esta página existe para mostrar onde essas três se
          encontram, que é na linha que a mãe lê antes de decidir se clica.
        </p>
        <p>
          Os botões abaixo mudam o que está escrito. Nada aqui é o site de ninguém, os dados são
          inventados.
        </p>
      </header>

      <div className="controles">
        <Controle
          rotulo="O que já foi reescrito"
          valor={modo}
          aoTrocar={setModo}
          opcoes={[
            { valor: 'hoje', texto: 'Como está hoje' },
            { valor: 'descricao', texto: 'Só as descrições' },
            { valor: 'juntos', texto: 'Título e descrição juntos' },
          ]}
        />
        <Controle
          rotulo="Como o schema marca a escola"
          valor={schema}
          aoTrocar={setSchema}
          opcoes={[
            { valor: 'local', texto: 'Negócio local em Curitiba' },
            { valor: 'nacional', texto: 'Origem em Curitiba, atendimento nacional' },
          ]}
        />
        <Controle
          rotulo="As 19 URLs com /index.php/"
          valor={enderecoNovo ? 'trocadas' : 'paradas'}
          aoTrocar={(valor) => setEnderecoNovo(valor === 'trocadas')}
          opcoes={[
            { valor: 'paradas', texto: 'Como estão' },
            { valor: 'trocadas', texto: 'Trocadas com 301' },
          ]}
        />
        <Controle
          rotulo="Os links dentro dos posts e do menu"
          valor={linksRefeitos ? 'refeitos' : 'velhos'}
          aoTrocar={(valor) => setLinksRefeitos(valor === 'refeitos')}
          opcoes={[
            { valor: 'velhos', texto: 'Apontando pro endereço antigo' },
            { valor: 'refeitos', texto: 'Refeitos na mesma passada' },
          ]}
        />
      </div>

      <section className="secao">
        <h2>O primeiro contato</h2>
        <p className="legenda">
          A mãe digita e lê cinco linhas. Ela decide ali, antes de qualquer página abrir. Deixe em
          Só as descrições e repare no título: ele continua sendo o que o WordPress montou
          sozinho, e é a parte que ela lê primeiro.
        </p>

        <div className="serp">
          <div className="busca">
            <span className="lupa">Buscar</span>
            <span>reforço escolar de matemática online</span>
          </div>
          {PAGINAS.map((pagina) => (
            <Resultado
              key={pagina.id}
              pagina={pagina}
              modo={modo}
              enderecoNovo={enderecoNovo}
            />
          ))}
        </div>

        <div className="placar">
          <div>
            <span className="numero">
              {dizemOnline} de {servicos.length}
            </span>
            <span className="rotulo">
              páginas de serviço que dizem online antes do clique
            </span>
          </div>
          <div>
            <span className="numero">{linksVelhos}</span>
            <span className="rotulo">links internos apontando pro endereço antigo</span>
          </div>
          <div>
            <span className="numero">{enderecoNovo ? URLS.length : 0}</span>
            <span className="rotulo">de {URLS.length} URLs com 301 no lugar</span>
          </div>
        </div>
      </section>

      <section className="secao">
        <h2>O que o Google entende da escola</h2>
        <p className="legenda">
          O schema do setor educacional carrega endereço. Marcado de um jeito, Curitiba vira a
          área de atendimento. Marcado de outro, Curitiba continua na página como origem e o
          atendimento é o país. A cidade não sai, muda de lugar.
        </p>

        <div className="leitura" data-tom={schema === 'nacional' ? 'bom' : 'ruim'}>
          <strong>{leitura.rotulo}</strong>
          {leitura.leitura}
          <span className="tipo">{leitura.tipo}</span>
        </div>

        <div className="leitura" data-tom={schema === 'nacional' ? 'bom' : 'ruim'}>
          <strong>Mãe procurando de São Paulo</strong>
          {leitura.saoPaulo}
        </div>

        <div className="leitura" data-tom="bom">
          <strong>Mãe procurando de Curitiba</strong>
          {leitura.curitiba}
        </div>
      </section>

      <section className="secao">
        <h2>As 19 URLs, e os links que apontam pra elas</h2>
        <p className="legenda">
          O 301 resolve quem chega de fora. Quem já está dentro do site continua clicando nos
          links dos posts e do menu, e esses ainda apontam pro endereço antigo. Ligue as duas
          chaves e a última coluna muda de uma vez.
        </p>
        <Enderecos enderecoNovo={enderecoNovo} linksRefeitos={linksRefeitos} />
      </section>

      <footer className="rodape">
        Maqueta com dados inventados. A escola, o domínio, os endereços, os textos e a contagem de
        links não existem, foram escritos para mostrar uma diferença. Nenhum número desta página é
        um orçamento, e nada aqui é um diagnóstico de um site real.
      </footer>
    </main>
  )
}
