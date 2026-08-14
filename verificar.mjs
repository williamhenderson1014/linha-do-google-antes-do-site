// Dirige a página real em Chrome headless por CDP, clicando nos botões de verdade.
// Uso: node verificar.mjs http://localhost:3111
const alvo = process.argv[2] || 'http://localhost:3111'

const res = await fetch('http://127.0.0.1:9222/json/new?' + encodeURIComponent(alvo), {
  method: 'PUT',
})
const aba = await res.json()
const ws = new WebSocket(aba.webSocketDebuggerUrl)
let id = 0
const pendentes = new Map()

ws.addEventListener('message', (evento) => {
  const msg = JSON.parse(evento.data)
  if (msg.id && pendentes.has(msg.id)) {
    pendentes.get(msg.id)(msg)
    pendentes.delete(msg.id)
  }
})

await new Promise((ok) => ws.addEventListener('open', ok))

function enviar(metodo, params = {}) {
  return new Promise((ok) => {
    const meu = ++id
    pendentes.set(meu, ok)
    ws.send(JSON.stringify({ id: meu, method: metodo, params }))
  })
}

async function avaliar(expressao) {
  const r = await enviar('Runtime.evaluate', {
    expression: expressao,
    returnByValue: true,
    awaitPromise: true,
  })
  if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails))
  return r.result?.result?.value
}

const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))

await enviar('Page.enable')
await enviar('Runtime.enable')
await enviar('Network.enable')
await enviar('Network.setCacheDisabled', { cacheDisabled: true })
await enviar('Page.reload', { ignoreCache: true })
await espera(2500)

const clicar = (texto) =>
  avaliar(`(() => {
    const b = [...document.querySelectorAll('.opcoes button')].find(x => x.textContent.trim() === ${JSON.stringify(texto)});
    if (!b) return 'NAO ENCONTRADO';
    b.click();
    return 'ok';
  })()`)

const ler = () =>
  avaliar(`(() => ({
    titulos: [...document.querySelectorAll('.resultado .titulo')].map(n => n.textContent),
    caminhos: [...document.querySelectorAll('.resultado .caminho')].map(n => n.textContent),
    descricoes: [...document.querySelectorAll('.resultado .descricao')].map(n => n.textContent),
    marcasBoas: document.querySelectorAll('.resultado .marca[data-tom="bom"]').length,
    marcasNeutras: document.querySelectorAll('.resultado .marca[data-tom="neutro"]').length,
    placar: [...document.querySelectorAll('.placar .numero')].map(n => n.textContent),
    schema: [...document.querySelectorAll('.leitura strong')].map(n => n.textContent),
    tomSchema: [...document.querySelectorAll('.leitura')].map(n => n.getAttribute('data-tom')),
    linhasTabela: document.querySelectorAll('.tabela tbody tr').length,
    chegadas: [...new Set([...document.querySelectorAll('td.chegada')].map(n => n.textContent))],
    linksZerados: [...document.querySelectorAll('.tabela tbody tr td:nth-child(3)')].filter(n => n.textContent.startsWith('0 ')).length,
  }))()`)

const checagens = []
const conferir = (nome, condicao, detalhe = '') =>
  checagens.push({ nome, ok: !!condicao, detalhe })

// Estado inicial: como está hoje.
let e = await ler()
conferir('carregou as 5 linhas de resultado', e.titulos.length === 5, e.titulos.length)
conferir('nenhum título diz online no estado de hoje', e.marcasBoas === 0, e.marcasBoas)
conferir('o post do blog tem marca própria', e.marcasNeutras === 1, e.marcasNeutras)
conferir('placar de páginas de serviço com online começa em 0 de 4', e.placar[0] === '0 de 4', e.placar[0])
conferir('as URLs começam com /index.php/', e.caminhos.every((c) => c.includes('/index.php/')), e.caminhos[0])
conferir('a tabela traz as 19 URLs', e.linhasTabela === 19, e.linhasTabela)
conferir('sem 301 a chegada é uma só', e.chegadas.length === 1 && e.chegadas[0] === '/index.php/ ainda no ar', e.chegadas)
conferir('placar de 301 começa em 0', e.placar[2] === '0', e.placar[2])
const descricaoHoje = e.descricoes[0]

// Só as descrições reescritas: título continua o do WordPress.
await clicar('Só as descrições')
await espera(200)
e = await ler()
conferir('descrição mudou ao reescrever só as descrições', e.descricoes[0] !== descricaoHoje, e.descricoes[0].slice(0, 40))
conferir('título continua o de hoje com só as descrições', e.titulos[0] === 'Início | Escola Passo Certo', e.titulos[0])
conferir('nenhuma página de serviço diz online com só as descrições', e.placar[0] === '0 de 4', e.placar[0])

// Título e descrição juntos.
await clicar('Título e descrição juntos')
await espera(200)
e = await ler()
conferir('as 4 páginas de serviço dizem online quando título e descrição vão juntos', e.placar[0] === '4 de 4', e.placar[0])
conferir('as 4 marcas de serviço ficam verdes', e.marcasBoas === 4, e.marcasBoas)

// Schema.
conferir('schema começa em negócio local', e.schema[0] === 'Negócio local em Curitiba', e.schema[0])
conferir('leitura de São Paulo em vermelho com schema local', e.tomSchema[1] === 'ruim', e.tomSchema[1])
conferir('leitura de Curitiba fica verde nos dois casos', e.tomSchema[2] === 'bom', e.tomSchema[2])
await clicar('Origem em Curitiba, atendimento nacional')
await espera(200)
e = await ler()
conferir('schema troca para atendimento nacional', e.schema[0] === 'Origem em Curitiba, atendimento nacional', e.schema[0])
conferir('leitura de São Paulo fica verde com atendimento nacional', e.tomSchema[1] === 'bom', e.tomSchema[1])
conferir('leitura de Curitiba continua verde', e.tomSchema[2] === 'bom', e.tomSchema[2])

// URLs trocadas, links ainda velhos: tudo passa por desvio.
await clicar('Trocadas com 301')
await espera(200)
e = await ler()
conferir('as URLs das linhas de resultado perdem o /index.php/', e.caminhos.every((c) => !c.includes('/index.php/')), e.caminhos[1])
conferir('placar de 301 vai a 19', e.placar[2] === '19', e.placar[2])
conferir('com links velhos tudo passa pelo desvio', e.chegadas.length === 1 && e.chegadas[0] === 'passa pelo desvio', e.chegadas)
conferir('contagem de links internos velhos segue em 59', e.placar[1] === '59', e.placar[1])

// Links refeitos na mesma passada.
await clicar('Refeitos na mesma passada')
await espera(200)
e = await ler()
conferir('com os links refeitos tudo chega direto', e.chegadas.length === 1 && e.chegadas[0] === 'chega direto', e.chegadas)
conferir('as 19 linhas mostram 0 links velhos', e.linksZerados === 19, e.linksZerados)
conferir('placar de links internos velhos zera', e.placar[1] === '0', e.placar[1])

// Voltar para o estado de hoje e conferir que a página volta inteira.
await clicar('Como está hoje')
await clicar('Como estão')
await clicar('Apontando pro endereço antigo')
await espera(200)
e = await ler()
conferir('volta para 0 de 4 ao desfazer tudo', e.placar[0] === '0 de 4', e.placar[0])
conferir('volta para /index.php/ ao desfazer tudo', e.caminhos.every((c) => c.includes('/index.php/')), e.caminhos[0])

const passaram = checagens.filter((c) => c.ok).length
for (const c of checagens) {
  console.log(`${c.ok ? 'ok  ' : 'FALHA'} ${c.nome}${c.ok ? '' : '  ->  ' + JSON.stringify(c.detalhe)}`)
}
console.log(`\n${passaram} de ${checagens.length} checagens`)
ws.close()
process.exit(passaram === checagens.length ? 0 : 1)
