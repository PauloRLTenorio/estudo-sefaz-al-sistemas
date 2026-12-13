import { Aula } from './types';

export const AULAS_ENTREGA: Aula[] = [
  {
    id: 'nuvem', num: 0, area: 'entrega', icone: '☁️', minutos: 8,
    titulo: 'Nuvem, serverless, escala e teorema CAP', curto: 'Nuvem e CAP',
    em30s: 'IaaS: você cuida do sistema operacional para cima. PaaS: só do código e dados. SaaS: só usa. CAP: com a rede partida, escolha consistência OU disponibilidade.',
    passos: [
      {
        tipo: 'texto', titulo: 'Cinco marcas da nuvem',
        html: `<div class="grade">
<div><b>Autosserviço sob demanda</b>você provisiona quando precisa</div>
<div><b>Amplo acesso pela rede</b>vários tipos de aparelho</div>
<div><b>Recursos compartilhados</b>um conjunto atende muitos clientes</div>
<div><b>Elasticidade rápida</b>cresce e encolhe com a demanda</div>
<div><b>Serviço medido</b>paga pelo que usa</div>
</div>
<div class="caixa analogia"><b>Pizza</b><p><b>IaaS</b>: alugam a cozinha (máquinas, rede, disco). <b>PaaS</b>: a cozinha já pronta, você só faz a receita (ex.: Heroku). <b>SaaS</b>: pizza entregue (ex.: Google Docs). Nuvem <b>pública</b> é compartilhada; <b>privada</b>, exclusiva de uma organização.</p></div>`,
      },
      { tipo: 'lab', lab: 'camadas' },
      {
        tipo: 'texto', titulo: 'Serverless e escala',
        html: `<p><b>Serverless</b>: há servidores, mas o provedor cuida deles. Em <b>FaaS</b>, um evento dispara uma função e paga-se por execução e duração.</p>
<div class="grade">
<div><b>Escala horizontal</b>mais <b>instâncias</b> iguais (scale-out / scale-in)</div>
<div><b>Escala vertical</b>mais CPU ou memória na <b>mesma</b> instância</div>
</div>
<div class="caixa analogia"><b>Elástico</b><p><b>Escalabilidade</b> é conseguir crescer. <b>Elasticidade</b> é crescer <b>e encolher</b> sozinho conforme a demanda, pagando só pelo pico enquanto ele dura.</p></div>
<div class="grade">
<div><b>Multi-tenant</b>uma mesma aplicação atende vários clientes (inquilinos), cada um com os <b>dados isolados</b>: banco próprio, esquema próprio ou uma coluna que separa. Comum em SaaS</div>
<div><b>DBaaS</b>banco de dados entregue como serviço</div>
<div><b>Arquitetura distribuída</b>vários nós em rede, com cópias dos dados (<b>replicação</b>): mais disponibilidade e resposta de um nó mais perto</div>
</div>`,
      },
      {
        tipo: 'texto', titulo: 'Teorema CAP',
        html: `<p>Num sistema distribuído:</p>
<div class="grade">
<div><b>C: consistência</b>toda leitura vê a última escrita</div>
<div><b>A: disponibilidade</b>todo nó que funciona responde</div>
<div><b>P: tolerância à partição</b>segue mesmo com nós sem se falar</div>
</div>
<p><b>Durante uma partição</b>, não dá para ter C e A ao mesmo tempo.</p>
<div class="caixa"><b>BASE</b><p>O jeito dos sistemas que preferem responder: <b>basicamente disponível</b>, <b>estado flexível</b> (os nós podem divergir por um instante) e <b>consistência eventual</b> (depois que a mudança se espalha, todos concordam).</p></div>`,
      },
      { tipo: 'lab', lab: 'cap' },
      {
        tipo: 'teste', itens: [
          { texto: 'No serverless não existem servidores.', certo: false, porque: 'Existem; quem os administra é o provedor.' },
          { texto: 'Aumentar a memória da mesma máquina é escala horizontal.', certo: false, porque: 'É vertical. Horizontal é somar instâncias.' },
        ],
      },
      { tipo: 'questao', id: 'paas' },
      { tipo: 'resumo', itens: ['IaaS → PaaS → SaaS: cada vez menos coisa para você cuidar.', 'Horizontal soma máquinas; vertical engorda a máquina.', 'CAP: na partição, CP ou AP.'] },
    ],
    pegadinhas: ['Em PaaS o provedor cuida do sistema operacional, mas a APLICAÇÃO é sua.', 'Serverless tem servidor, só que não é você quem cuida.', 'O CAP só obriga a escolher quando há partição.'],
    cartoes: [
      ['Em IaaS, quem cuida do sistema operacional?', 'O cliente.'],
      ['Em PaaS, o que é do cliente?', 'A aplicação e os dados.'],
      ['Horizontal x vertical?', 'Horizontal: mais instâncias. Vertical: mais recursos na mesma.'],
      ['CP x AP?', 'CP recusa ou espera para não dar dado velho; AP responde mesmo que desatualizado.'],
    ],
  },
  {
    id: 'devops', num: 0, area: 'entrega', icone: '♾️', minutos: 9, destaque: 'Cai muito',
    titulo: 'DevOps, CI/CD e jeitos de implantar', curto: 'DevOps e CI/CD',
    em30s: 'Desenvolvimento e operação juntos, com automação. CI: integrar e testar sempre. Entrega contínua: pronto para produção, um humano decide. Implantação contínua: vai sozinho.',
    passos: [
      {
        tipo: 'texto', titulo: 'DevOps e DevSecOps',
        html: `<p><b>DevOps</b>: quem faz e quem opera dividem a responsabilidade; automação e retorno da produção permitem entregar com frequência. <b>DevSecOps</b>: a segurança entra em <b>todas</b> as fases, não só no fim.</p>
<div class="rola"><table><tr><th>Ferramenta</th><th>Para quê</th></tr>
<tr><td>Git</td><td>versionar código</td></tr><tr><td>Jenkins, GitHub Actions</td><td>automatizar o pipeline</td></tr>
<tr><td>Terraform</td><td>infraestrutura como código</td></tr><tr><td>Docker</td><td>empacotar em contêiner</td></tr>
<tr><td>Kubernetes</td><td>orquestrar contêineres</td></tr><tr><td>Prometheus e Grafana</td><td>coletar e mostrar métricas</td></tr></table></div>`,
      },
      { tipo: 'lab', lab: 'pipeline' },
      {
        tipo: 'texto', titulo: 'Como trocar a versão sem derrubar',
        html: `<div class="grade">
<div><b>Recreate</b>desliga a velha, sobe a nova (há parada)</div>
<div><b>Rolling</b>troca em lotes</div>
<div><b>Blue-green</b>dois ambientes iguais; vira a chave</div>
<div><b>Canary</b>a nova para poucos, depois amplia</div>
<div><b>A/B</b>grupos veem versões diferentes para comparar</div>
<div><b>Shadow</b>a nova recebe cópia do tráfego, sem responder ao usuário</div>
</div>`,
      },
      { tipo: 'lab', lab: 'implantar' },
      {
        tipo: 'teste', itens: [
          { texto: 'Na entrega contínua toda mudança aprovada nos testes vai automaticamente para produção.', certo: false, porque: 'Isso é implantação contínua. Na entrega contínua, alguém decide publicar.' },
          { texto: 'No canary, a versão nova vai primeiro para uma parcela pequena dos usuários.', certo: true, porque: 'Reduz o risco e valida em produção.' },
        ],
      },
      { tipo: 'questao', id: 'cicd' },
      { tipo: 'questao', id: 'distribuicao' },
      { tipo: 'questao', id: 'bluegreen' },
      { tipo: 'questao', id: 'devops-papel' },
      { tipo: 'resumo', itens: ['CI → entrega contínua (humano aprova) → implantação contínua (automática).', 'Blue-green: troca de ambiente e volta rápida. Canary: aos poucos.', 'DevSecOps: segurança desde o começo.'] },
    ],
    pegadinhas: ['Delivery ≠ Deployment: a diferença é a aprovação manual.', 'DevOps é cultura e práticas, não um cargo ou uma ferramenta.', 'Blue-green usa DOIS ambientes; rolling troca em lotes no mesmo.'],
    cartoes: [
      ['O que é integração contínua?', 'Integrar mudanças pequenas com frequência, com build e testes automáticos.'],
      ['Entrega x implantação contínua?', 'Entrega: pronto, humano decide. Implantação: vai sozinho.'],
      ['O que é blue-green?', 'Dois ambientes idênticos; o tráfego troca de um para o outro.'],
      ['O que é infraestrutura como código?', 'Descrever a infraestrutura em arquivos versionados (ex.: Terraform).'],
    ],
  },
  {
    id: 'containers', num: 0, area: 'entrega', icone: '📦', minutos: 8,
    titulo: 'Docker e Kubernetes', curto: 'Contêineres',
    em30s: 'Imagem é o molde; contêiner é a instância rodando, compartilhando o kernel da máquina. Kubernetes orquestra: a menor unidade é o Pod.',
    passos: [
      {
        tipo: 'texto', titulo: 'Docker',
        html: `<ul class="fluxo"><li><b>Dockerfile</b><br />a receita</li><li><code>docker build</code></li><li><b>Imagem</b><br />molde somente leitura</li><li><code>docker run</code></li><li><b>Contêiner</b><br />rodando</li></ul>
<div class="caixa analogia"><b>Contêiner x máquina virtual</b><p>A VM traz um sistema operacional inteiro. O contêiner <b>compartilha o kernel</b> do hospedeiro: é mais leve.</p></div>
<div class="grade">
<div><b>Docker Hub</b>registro de imagens</div>
<div><b>Compose</b>vários contêineres descritos num YAML</div>
<div><b>Daemon e CLI</b>você digita na CLI; o daemon executa</div>
<div><b>Podman</b>alternativa ao Docker, sem daemon central (está no edital)</div>
</div>`,
      },
      {
        tipo: 'texto', titulo: 'Kubernetes (K8s)',
        html: `<p>Você declara o <b>estado desejado</b>; os controladores trabalham para mantê-lo.</p>
<div class="grade">
<div><b>Plano de controle</b>coordena o cluster e agenda os Pods</div>
<div><b>Nó de trabalho</b>o <b>kubelet</b> garante os Pods rodando</div>
<div><b>Pod</b>menor unidade; <b>um ou mais</b> contêineres que dividem rede e armazenamento</div>
<div><b>ReplicaSet</b>mantém o número de cópias</div>
<div><b>Deployment</b>gerencia atualizações</div>
<div><b>Service</b>endereço estável para os Pods</div>
</div>
<div class="caixa reforco"><b>Alta disponibilidade</b><p>O plano de controle pode (e em produção deve) ter várias máquinas, para não haver ponto único de falha.</p></div>`,
      },
      { tipo: 'lab', lab: 'k8s' },
      {
        tipo: 'teste', itens: [
          { texto: 'Cada contêiner tem seu próprio kernel.', certo: false, porque: 'Contêineres compartilham o kernel do hospedeiro.' },
          { texto: 'A imagem é uma instância em execução do contêiner.', certo: false, porque: 'É o contrário: o contêiner é a instância da imagem.' },
        ],
      },
      { tipo: 'questao', id: 'namespace' },
      { tipo: 'questao', id: 'pod' },
      { tipo: 'questao', id: 'plano-controle' },
      { tipo: 'resumo', itens: ['Dockerfile → imagem → contêiner.', 'Pod: um ou mais contêineres com rede e armazenamento comuns.', 'K8s mantém o estado desejado e repõe o que cai.'] },
    ],
    pegadinhas: ['Um Pod PODE ter vários contêineres.', 'Imagem é o molde; contêiner é a execução.', 'O cluster não é de um nó só por regra.'],
    cartoes: [
      ['Imagem x contêiner?', 'Imagem é o molde somente leitura; contêiner é a instância em execução.'],
      ['O que é um Pod?', 'A menor unidade implantável do Kubernetes; um ou mais contêineres.'],
      ['Para que serve o Service?', 'Dar um endereço estável para acessar os Pods.'],
      ['Contêiner x VM?', 'Contêiner compartilha o kernel; VM tem sistema operacional próprio.'],
    ],
  },
];
