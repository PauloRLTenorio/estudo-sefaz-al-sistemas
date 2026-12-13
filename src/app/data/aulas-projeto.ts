import { Aula } from './types';

export const AULAS_PROJETO: Aula[] = [
  {
    id: 'arquitetura', num: 0, area: 'projeto', icone: '🏗️', minutos: 9,
    titulo: 'Monolito, SOA, microsserviços e DDD', curto: 'Arquitetura',
    em30s: 'Monolito: tudo num bloco. SOA: serviços grandes reutilizáveis. Microsserviços: pedaços pequenos e independentes, cada um com seu banco. DDD: o negócio guia o código.',
    passos: [
      {
        tipo: 'texto', titulo: 'Um bloco ou várias peças?',
        html: `<div class="grade">
<div><b>🧱 Monolito</b>Um código só, implantado junto. Mais simples de começar; a manutenção pesa. (Existe o monolito <b>modular</b>: separado em módulos, ainda um bloco.)</div>
<div><b>🔌 SOA</b>Serviços <b>grandes e reutilizáveis</b>, integrados (um barramento, <b>ESB</b>, roteia e converte mensagens).</div>
<div><b>🧩 Microsserviços</b>Serviços <b>pequenos e autônomos</b>, por capacidade de negócio, idealmente <b>cada um com seu banco</b>. Falam por API ou mensagens.</div>
</div>
<div class="caixa analogia"><b>A diferença que cai</b><p><b>Granularidade</b>: SOA tem grãos grandes; microsserviços, grãos finos. O que se busca: <b>baixo acoplamento</b> (depender pouco) e <b>alta coesão</b> (cada peça com um assunto).</p></div>
<div class="caixa reforco"><b>Três camadas (está no edital)</b><p><b>Apresentação</b> (a tela) → <b>Negócio</b> (as regras) → <b>Dados</b> (o banco). Cada camada só conversa com a vizinha.</p></div>`,
      },
      { tipo: 'lab', lab: 'derrubar' },
      {
        tipo: 'texto', titulo: 'DDD: o negócio manda no desenho',
        html: `<p><b>Domain-Driven Design</b>: o domínio (as regras do negócio) orienta o código.</p>
<div class="grade">
<div><b>Linguagem ubíqua</b>Auditor e programador usam as mesmas palavras, na conversa e no código.</div>
<div><b>Contexto delimitado</b>Uma fronteira onde cada palavra tem um significado só.</div>
</div>
<div class="caixa analogia"><b>Imagem</b><p>"Contribuinte" no <b>IPVA</b> é o dono do carro; no <b>ICMS</b>, é quem faz circular mercadoria. Dois contextos, dois modelos. <b>Não</b> se força um modelo global único.</p></div>
<div class="caixa"><b>Dois níveis</b><p><b>Estratégico</b>: define os contextos e como se relacionam. <b>Tático</b>: modela por dentro (entidades, objetos de valor, agregados).</p></div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'Na SOA, os serviços costumam ser mais finos que nos microsserviços.', certo: false, porque: 'É o contrário: SOA tem granularidade mais grossa.' },
          { texto: 'No DDD, o mesmo termo pode ter significados diferentes em contextos delimitados diferentes.', certo: true, porque: 'É para isso que existe a fronteira do contexto.' },
        ],
      },
      { tipo: 'questao', id: 'banco-proprio' },
      { tipo: 'questao', id: 'cloud-native' },
      { tipo: 'questao', id: 'mesmo-servidor' },
      { tipo: 'questao', id: 'ddd-global' },
      { tipo: 'resumo', itens: ['Monolito x SOA x microsserviços: a diferença é o tamanho e a independência das peças.', 'Microsserviço: banco próprio, implanta e escala sozinho.', 'DDD: linguagem ubíqua + contexto delimitado.'] },
    ],
    pegadinhas: ['Microsserviços NÃO precisam da mesma linguagem nem do mesmo servidor.', 'DDD NÃO quer um modelo único e global.', 'SOA: grão grosso e ESB. Microsserviços: grão fino.', 'Acoplamento se quer BAIXO; coesão, ALTA.'],
    cartoes: [
      ['SOA x microsserviços: principal diferença?', 'Granularidade: SOA tem serviços maiores; microsserviços, menores e autônomos.'],
      ['O que é contexto delimitado?', 'Fronteira em que um termo tem significado único e o modelo é consistente.'],
      ['O que é linguagem ubíqua?', 'O mesmo vocabulário entre especialistas do negócio e desenvolvedores, inclusive no código.'],
      ['As três camadas?', 'Apresentação, negócio e dados.'],
    ],
  },
  {
    id: 'api', num: 0, area: 'projeto', icone: '📨', minutos: 8, destaque: 'Cai muito',
    titulo: 'API REST: o garçom entre sistemas', curto: 'API REST',
    em30s: 'O cliente pede, o servidor responde. Sem memória entre pedidos (stateless). O verbo HTTP diz a ação; a URI diz sobre o quê.',
    passos: [
      {
        tipo: 'texto', titulo: 'A ideia',
        html: `<p>Uma <b>API</b> é o balcão por onde um sistema pede coisas a outro. <b>REST</b> é um estilo de montar esse balcão sobre HTTP; API que segue as regras é <b>RESTful</b>.</p>
<div class="caixa analogia"><b>Imagem</b><p><code>GET /notas/123</code> → "me traz a nota 123". Resposta: <code>200 OK</code> e os dados (geralmente <b>JSON</b>; pode ser XML ou CSV).</p></div>
<div class="grade">
<div><b>Cliente-servidor</b>um pede, outro responde</div>
<div><b>Stateless</b>cada pedido traz tudo; o servidor não guarda a sessão</div>
<div><b>Cache</b>a resposta diz se pode ser reaproveitada</div>
<div><b>Interface uniforme</b>recursos identificados por URI</div>
<div><b>Em camadas</b>pode haver intermediários no caminho</div>
<div><b>Código sob demanda</b>opcional</div>
</div>`,
      },
      {
        tipo: 'texto', titulo: 'Os verbos',
        html: `<div class="rola"><table><tr><th>Verbo</th><th>Faz</th></tr>
<tr><td><code>GET</code></td><td>consulta</td></tr><tr><td><code>POST</code></td><td>envia dados, ex.: cria</td></tr>
<tr><td><code>PUT</code></td><td>cria ou <b>substitui o recurso inteiro</b></td></tr><tr><td><code>PATCH</code></td><td>altera <b>parte</b></td></tr>
<tr><td><code>DELETE</code></td><td>remove</td></tr><tr><td><code>HEAD</code></td><td>como GET, só cabeçalhos</td></tr><tr><td><code>OPTIONS</code></td><td>quais opções de comunicação existem</td></tr></table></div>
<div class="caixa reforco"><b>Ferramenta</b><p><b>Swagger</b> (OpenAPI) documenta a API.</p></div>`,
      },
      { tipo: 'lab', lab: 'rest' },
      {
        tipo: 'texto', titulo: 'Três vizinhos que confundem',
        html: `<div class="grade">
<div><b>WebSocket</b>conexão que fica <b>aberta</b>, nos dois sentidos (ex.: chat). REST não faz isso</div>
<div><b>Webhook</b>o outro sistema <b>avisa você</b> quando o evento acontece (ex.: "pagamento confirmado"). É o espírito da arquitetura <b>orientada a eventos</b></div>
<div><b>API gateway / proxy reverso</b>uma <b>portaria</b> na frente dos serviços: decide para quem vai cada pedido e divide a carga (ex.: Nginx)</div>
</div>
<div class="caixa reforco"><b>Novidade</b><p><b>MCP</b> (Model Context Protocol): protocolo para uma IA chamar ferramentas e sistemas. É parente das APIs, mas <b>não é REST</b>.</p></div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'PATCH substitui o recurso inteiro.', certo: false, porque: 'Quem substitui inteiro é o PUT; PATCH altera parte.' },
          { texto: 'Em uma API REST o servidor pode iniciar o envio de mensagens aos clientes conectados.', certo: false, porque: 'REST é pedido e resposta. Envio iniciado pelo servidor pede outra tecnologia, como WebSocket.' },
        ],
      },
      { tipo: 'questao', id: 'rest-sessao' },
      { tipo: 'questao', id: 'rest-bidirecional' },
      { tipo: 'questao', id: 'rest-estado' },
      { tipo: 'resumo', itens: ['Stateless: o servidor não guarda a sessão do cliente.', 'GET lê, POST cria, PUT substitui, PATCH remenda, DELETE apaga.', 'A comunicação começa sempre no cliente.'] },
    ],
    pegadinhas: ['REST é STATELESS: "o servidor deve manter o estado" é ERRADO.', 'REST não é bidirecional.', 'PUT troca tudo; PATCH troca um pedaço.', 'Código sob demanda é o único princípio opcional.'],
    cartoes: [
      ['O que significa stateless?', 'Cada requisição leva todo o contexto; o servidor não guarda a sessão.'],
      ['PUT x PATCH?', 'PUT substitui o recurso inteiro; PATCH altera parte.'],
      ['O que faz o HEAD?', 'Como o GET, mas devolve só os cabeçalhos.'],
      ['Formato mais comum numa API REST?', 'JSON (pode ser XML ou CSV).'],
    ],
  },
];
