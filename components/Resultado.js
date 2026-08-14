import { DOMINIO } from '../lib/dados'

// Uma linha de resultado, do jeito que ela aparece antes de alguém entrar no site.
// modo: 'hoje' é o que o WordPress publica sozinho, 'descricao' é só a descrição reescrita,
// 'juntos' é título e descrição escritos na mesma passada.
export default function Resultado({ pagina, modo, enderecoNovo }) {
  const titulo = modo === 'juntos' ? pagina.tituloNovo : pagina.tituloHoje
  const descricao = modo === 'hoje' ? pagina.descricaoHoje : pagina.descricaoNova
  const url = enderecoNovo ? pagina.urlNova : pagina.urlVelha
  const dizOnline = /online/i.test(titulo)
  const ehPost = pagina.tipo === 'post'

  return (
    <div className="resultado">
      <div className="caminho">
        {DOMINIO}
        {url}
      </div>
      <p className="titulo">{titulo}</p>
      <p className="descricao">{descricao}</p>
      <span className="marca" data-tom={ehPost ? 'neutro' : dizOnline ? 'bom' : 'ruim'}>
        {ehPost
          ? 'post do blog, aqui o título fala do assunto e quem tem que dizer online é a página de serviço pra onde ele leva'
          : dizOnline
            ? 'diz online na linha que aparece antes do clique'
            : 'a linha que aparece antes do clique não diz que a aula é online'}
      </span>
    </div>
  )
}
