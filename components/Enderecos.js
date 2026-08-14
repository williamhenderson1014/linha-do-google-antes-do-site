import { DOMINIO, URLS } from '../lib/dados'

// As 19 páginas com /index.php/. O ponto da tabela é a última coluna: trocar o endereço sem
// trocar os links que apontam para ele deixa o site inteiro andando por desvio.
export default function Enderecos({ enderecoNovo, linksRefeitos }) {
  return (
    <div className="tabela">
      <div className="tabela-rolagem">
        <table>
          <thead>
            <tr>
              <th>Endereço antigo</th>
              <th>Endereço novo</th>
              <th>Links internos</th>
              <th>Como a visita chega</th>
            </tr>
          </thead>
          <tbody>
            {URLS.map((item) => {
              const parado = !enderecoNovo
              const desvio = enderecoNovo && !linksRefeitos
              const chegada = parado
                ? '/index.php/ ainda no ar'
                : desvio
                  ? 'passa pelo desvio'
                  : 'chega direto'
              const tom = parado ? 'ruim' : desvio ? 'ruim' : 'bom'
              return (
                <tr key={item.velha}>
                  <td>
                    {DOMINIO}
                    {item.velha}
                  </td>
                  <td>{enderecoNovo ? DOMINIO + item.nova : 'sem 301'}</td>
                  <td>
                    {linksRefeitos && enderecoNovo ? 0 : item.links} apontando pro velho
                  </td>
                  <td className="chegada" data-tom={tom}>
                    {chegada}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
