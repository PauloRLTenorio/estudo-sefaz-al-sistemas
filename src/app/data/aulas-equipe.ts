import { Aula } from './types';

export const AULAS_EQUIPE: Aula[] = [
  {
    id: 'scrum', num: 0, area: 'equipe', icone: '🏃', minutos: 8, destaque: 'Quase certo na prova',
    titulo: 'Scrum: o jogo em ciclos', curto: 'Scrum',
    em30s: 'Ciclos de duração fixa (sprints de 1 a 4 semanas). Três papéis: PO decide O QUE, Scrum Master destrava, desenvolvedores decidem COMO.',
    passos: [
      {
        tipo: 'texto', titulo: 'Antes: o que é "ágil"',
        html: `<p>A SEFAZ quer um emissor de nota fiscal. No modelo antigo, escrevia-se tudo antes e entregava-se no fim. No <b>ágil</b>, entrega-se um pedaço que funciona, ouve-se o usuário e ajusta-se.</p>
<p>O Manifesto Ágil diz o que vale <b>MAIS</b> (o outro lado não é jogado fora):</p>
<div class="grade">
<div><b>Pessoas e interações</b>mais que processos e ferramentas</div>
<div><b>Software funcionando</b>mais que documentação extensa</div>
<div><b>Colaborar com o cliente</b>mais que negociar contrato</div>
<div><b>Responder à mudança</b>mais que seguir um plano</div>
</div>
<div class="caixa analogia"><b>Projeto x processo</b><p><b>Projeto</b> tem começo e fim (criar o emissor). <b>Processo</b> se repete sem fim (atender chamados).</p></div>`,
      },
      {
        tipo: 'texto', titulo: 'Os três papéis',
        html: `<div class="grade">
<div><b>👑 Product Owner (PO)</b>Dono do produto. <b>Maximiza o valor</b> e <b>ordena o Product Backlog</b> (a lista de tudo que o sistema precisa).</div>
<div><b>🛠 Scrum Master</b>Líder-servidor e facilitador. Ensina o Scrum e <b>remove impedimentos</b>. Não dá ordens.</div>
<div><b>💻 Desenvolvedores</b>Fazem o trabalho. <b>Decidem como</b> transformar o backlog em incremento e organizam o próprio dia.</div>
</div>
<div class="caixa analogia"><b>Imagem</b><p>Num restaurante: o PO escolhe o cardápio, os desenvolvedores cozinham, o Scrum Master tira da frente o que atrapalha a cozinha.</p></div>`,
      },
      { tipo: 'lab', lab: 'sprint' },
      {
        tipo: 'texto', titulo: 'Artefatos e os dois "prontos"',
        html: `<ul class="fluxo"><li><b>Product Backlog</b><br />tudo o que falta, em ordem</li><li><b>Sprint Backlog</b><br />o recorte desta sprint</li><li><b>Incremento</b><br />o que ficou pronto e usável</li></ul>
<div class="grade">
<div><b>Definition of Ready</b>O item está claro o bastante para <b>começar</b>.</div>
<div><b>Definition of Done</b>O item cumpre os requisitos para ser <b>entregue</b>.</div>
</div>
<div class="caixa"><b>Story points</b><p>Medem o tamanho de cada item (estimados em rodadas como o <b>Planning Poker</b>). O histórico mostra quanto o time consegue entregar por ciclo.</p></div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'O Scrum Master distribui as tarefas do dia na Daily.', certo: false, porque: 'A Daily é dos desenvolvedores; eles mesmos se organizam.' },
          { texto: 'Quem ordena o Product Backlog é o Product Owner.', certo: true, porque: 'É a principal responsabilidade dele, junto de maximizar o valor.' },
          { texto: 'A Sprint Review avalia como o time trabalhou.', certo: false, porque: 'A Review avalia o PRODUTO; o jeito de trabalhar é a Retrospective.' },
        ],
      },
      { tipo: 'questao', id: 'daily' },
      { tipo: 'questao', id: 'servidor' },
      { tipo: 'questao', id: 'planning' },
      { tipo: 'questao', id: 'retro' },
      { tipo: 'resumo', itens: ['PO: o quê e em que ordem.', 'Developers: como.', 'Scrum Master: facilita e destrava.', 'Planning → Daily (15 min) → Review (produto) → Retrospective (jeito de trabalhar).'] },
    ],
    pegadinhas: ['Daily é evento dos DESENVOLVEDORES, não é reunião de cobrança do Scrum Master.', 'Review olha o PRODUTO; Retrospective olha o PROCESSO.', 'Ready = pode começar. Done = pode entregar.', 'Para ser Scrum, papéis, eventos e artefatos são implementados por completo.'],
    cartoes: [
      ['Quem maximiza o valor e ordena o Product Backlog?', 'O Product Owner.'],
      ['Quanto dura a Daily Scrum e de quem é?', '15 minutos, dos desenvolvedores.'],
      ['Review x Retrospective?', 'Review: avalia o produto com interessados. Retrospective: melhora o jeito de trabalhar.'],
      ['Quanto dura uma sprint?', 'Duração fixa, em geral de 1 a 4 semanas.'],
      ['Ready x Done?', 'Ready: requisitos para começar. Done: requisitos para entregar.'],
    ],
  },
  {
    id: 'kanban-xp', num: 0, area: 'equipe', icone: '🗂️', minutos: 7,
    titulo: 'Kanban e XP (com TDD)', curto: 'Kanban e XP',
    em30s: 'Kanban: fluxo contínuo num quadro, com LIMITE de trabalho em andamento. XP: qualidade de código, programação em par e teste escrito ANTES.',
    passos: [
      {
        tipo: 'texto', titulo: 'Kanban: ver o fluxo',
        html: `<p>Não tem sprint. O trabalho anda em <b>fluxo contínuo</b> por colunas (a fazer → fazendo → testando → feito).</p>
<div class="grade">
<div><b>WIP</b>É o trabalho em andamento. O que o Kanban impõe é o <b>limite de WIP</b>.</div>
<div><b>Sistema puxado</b>O time <b>puxa</b> um cartão quando abre vaga; ninguém empurra.</div>
<div><b>Throughput (vazão)</b>Quanto se entrega <b>por período</b> (ex.: 40 pontos por mês).</div>
<div><b>Gargalo</b>A coluna onde tudo empaca (bottleneck). Menos passagens de bastão (handoffs) também ajuda.</div>
</div>`,
      },
      { tipo: 'lab', lab: 'kanban' },
      {
        tipo: 'texto', titulo: 'XP: Extreme Programming',
        html: `<p>Foco em <b>qualidade do software</b> e <b>retorno rápido</b>.</p>
<div class="grade">
<div><b>👥 Programação em par</b>Um escreve, o outro revisa em tempo real.</div>
<div><b>🧪 TDD</b>Teste primeiro, código depois.</div>
<div><b>🔁 Integração contínua</b>Juntar e testar o código várias vezes ao dia.</div>
</div>
<div class="caixa"><b>De grande a pequeno</b><p><b>Épico</b> (emissor de nota) → <b>história de usuário</b> ("quero baixar o relatório em CSV") → <b>tarefas</b> (o que o programador faz).</p></div>`,
      },
      { tipo: 'lab', lab: 'tdd' },
      {
        tipo: 'teste', itens: [
          { texto: 'No Kanban, o trabalho é organizado em sprints de duração fixa.', certo: false, porque: 'Sprint é do Scrum. Kanban é fluxo contínuo.' },
          { texto: 'No TDD, a etapa vermelha consiste em escrever um teste que falha.', certo: true, porque: 'Vermelho: teste falha. Verde: código passa. Depois, refatorar.' },
        ],
      },
      { tipo: 'questao', id: 'kanban' },
      { tipo: 'questao', id: 'escopo' },
      { tipo: 'questao', id: 'xp' },
      { tipo: 'questao', id: 'tdd' },
      { tipo: 'resumo', itens: ['Kanban: fluxo contínuo, visual, limite de WIP, sistema puxado.', 'XP: par, TDD, integração contínua.', 'TDD: vermelho (teste falha) → verde (passa) → refatora.'] },
    ],
    pegadinhas: ['WIP é o trabalho em andamento; o Kanban LIMITA o WIP.', 'Ágil NÃO exige escopo completo no planejamento.', 'No TDD o vermelho é escrever o TESTE, não o código de produção.', 'Refatorar melhora o código SEM mudar o que ele faz.'],
    cartoes: [
      ['O que o Kanban limita?', 'O trabalho em andamento (WIP).'],
      ['O que é throughput?', 'Quantidade entregue por intervalo de tempo.'],
      ['Ordem do TDD?', 'Red (teste que falha) → Green (código passa) → Refactor.'],
      ['Três práticas do XP?', 'Programação em par, TDD e integração contínua.'],
    ],
  },
];
