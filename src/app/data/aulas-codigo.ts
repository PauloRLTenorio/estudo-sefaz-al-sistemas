import { Aula } from './types';

export const AULAS_CODIGO: Aula[] = [
  {
    id: 'testes', num: 0, area: 'codigo', icone: '🧪', minutos: 8,
    titulo: 'Testes de software', curto: 'Testes',
    em30s: 'Unitário: uma peça sozinha. Integração: peças conversando. Regressão: o que funcionava continua? Carga: volume previsto. Estresse: além do limite.',
    passos: [
      {
        tipo: 'texto', titulo: 'A escada dos testes',
        html: `<ul class="fluxo"><li><b>Unitário</b><br />uma função ou classe, isolada</li><li><b>Integração</b><br />componentes conversando</li><li><b>Sistema</b><br />o sistema todo x requisitos</li><li><b>Aceitação</b><br />o cliente aprova?</li></ul>
<div class="grade">
<div><b>Ponta a ponta (E2E)</b>percorre o caminho inteiro do usuário</div>
<div><b>Regressão</b>a mudança quebrou algo que já funcionava?</div>
<div><b>Carga</b>desempenho com o volume <b>previsto</b></div>
<div><b>Estresse</b><b>acima</b> do previsto, para achar o limite</div>
</div>
<div class="caixa analogia"><b>Imagem: o desconto</b><p>Unitário: "10% de R$ 100 dá R$ 90?". Integração: "a maquininha recebe os R$ 90 que o pedido calculou?".</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Dublês, e testar parado ou rodando',
        html: `<p>Quando a peça de verdade não está disponível, usa-se um <b>dublê</b>:</p>
<div class="grade">
<div><b>Stub</b>só <b>devolve a resposta pronta</b></div>
<div><b>Mock</b>responde e <b>confere se foi chamado</b> como o esperado</div>
<div><b>Spy</b><b>registra</b> as chamadas (pode executar a função original)</div>
<div><b>Driver</b>finge ser quem <b>chama</b> a peça (teste de baixo para cima)</div>
</div>
<div class="grade">
<div><b>SAST (estático)</b>olha o <b>código parado</b>. Caixa branca.</div>
<div><b>DAST (dinâmico)</b>ataca o sistema <b>rodando</b>. Caixa preta.</div>
</div>`,
      },
      { tipo: 'lab', lab: 'qual-teste' },
      {
        tipo: 'teste', itens: [
          { texto: 'O stub verifica se as chamadas ocorreram com os argumentos esperados.', certo: false, porque: 'Quem verifica é o mock; o stub só entrega respostas prontas.' },
          { texto: 'SAST analisa o código sem executá-lo.', certo: true, porque: 'S de estático. DAST é o dinâmico, com a aplicação rodando.' },
        ],
      },
      { tipo: 'questao', id: 'micro-testes' },
      { tipo: 'questao', id: 'regressao' },
      { tipo: 'resumo', itens: ['Unitário → integração → sistema → aceitação.', 'Regressão protege o que já funcionava.', 'Stub responde; mock confere; spy anota; driver chama.', 'SAST parado; DAST rodando.'] },
    ],
    pegadinhas: ['Se o teste depende do banco de verdade, já é integração, não unitário.', 'Carga é o volume previsto; estresse passa do limite.', 'Mock ≠ stub: o mock VERIFICA.'],
    cartoes: [
      ['O que o teste de regressão verifica?', 'Se uma mudança afetou o que já funcionava.'],
      ['Stub x mock?', 'Stub dá respostas prontas; mock também verifica as chamadas.'],
      ['SAST x DAST?', 'SAST: estático, código parado. DAST: dinâmico, aplicação rodando.'],
      ['Carga x estresse?', 'Carga: volume previsto. Estresse: acima do limite.'],
    ],
  },
  {
    id: 'git', num: 0, area: 'codigo', icone: '🌿', minutos: 5, destaque: 'Você já domina boa parte',
    titulo: 'Git: a máquina do tempo do código', curto: 'Git',
    em30s: 'Commit é uma foto. Branch é um ponteiro móvel para um commit. HEAD é onde você está. add → commit (local) → push (remoto).',
    passos: [
      {
        tipo: 'texto', titulo: 'As três palavras',
        html: `<div class="grade">
<div><b>Commit</b>uma versão registrada do projeto</div>
<div><b>Branch</b>um <b>ponteiro móvel</b> para um commit; uma linha de desenvolvimento. Não é cópia do repositório.</div>
<div><b>HEAD</b>a sua posição atual</div>
</div>
<ul class="fluxo"><li><b>Arquivos</b><br />você edita</li><li><code>git add</code><br />área de preparação (staging)</li><li><code>git commit</code><br />repositório local</li><li><code>git push</code><br />repositório remoto</li></ul>
<div class="caixa cuidado"><b>⚠ Cópias</b><p><b>clone</b> copia o repositório para a sua máquina; <b>fork</b> cria uma cópia no servidor (ex.: GitHub).</p></div>
<div class="caixa"><b>Trazer novidades</b><p><code>fetch</code> só baixa. <code>pull</code> baixa <b>e integra</b>. <code>checkout -b nome</code> cria o branch e já muda para ele.</p></div>`,
      },
      { tipo: 'lab', lab: 'git' },
      {
        tipo: 'teste', itens: [
          { texto: 'git commit envia as alterações ao repositório remoto.', certo: false, porque: 'Commit grava no repositório local; quem envia é o push.' },
          { texto: 'git pull busca e integra as mudanças do remoto.', certo: true, porque: 'fetch + integração.' },
        ],
      },
      { tipo: 'questao', id: 'branch-copia' },
      { tipo: 'questao', id: 'branch-ponteiro' },
      { tipo: 'resumo', itens: ['add → commit → push.', 'Branch = ponteiro móvel; HEAD = onde estou.', 'merge integra um branch no branch atual.'] },
    ],
    pegadinhas: ['Branch NÃO é cópia do repositório.', 'commit é local; push é que publica.', 'fetch não altera seus arquivos; pull integra.'],
    cartoes: [
      ['O que é um branch?', 'Um ponteiro móvel para um commit (uma linha de desenvolvimento).'],
      ['fetch x pull?', 'fetch só baixa; pull baixa e integra.'],
      ['clone x fork?', 'clone: cópia local. fork: cópia no servidor.'],
      ['O que o git add faz?', 'Coloca as mudanças na área de preparação (staging).'],
    ],
  },
];
