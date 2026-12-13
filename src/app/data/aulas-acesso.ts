import { Aula } from './types';

export const AULAS_ACESSO: Aula[] = [
  {
    id: 'itil', num: 0, area: 'protecao', icone: '🎧', minutos: 8,
    titulo: 'ITIL v4: quando o serviço falha', curto: 'ITIL v4',
    em30s: 'Incidente: restaurar rápido. Problema: achar a causa. Mudança: avaliar risco e autorizar. Liberação: disponibilizar. Service desk: ponto único de contato.',
    passos: [
      {
        tipo: 'texto', titulo: 'As quatro práticas e a central',
        html: `<p>ITIL são <b>boas práticas</b> para gerir serviços de TI e criar valor junto com o usuário.</p>
<div class="caixa analogia"><b>A história</b><p>"O sistema de notas caiu!" O usuário liga para a <b>central de serviços (service desk)</b>. <b>Incidente</b>: põe no ar já, nem que seja com um quebra-galho. <b>Problema</b>: descobre por que caiu. <b>Mudança</b>: autoriza a correção. <b>Liberação</b>: entrega a versão corrigida.</p></div>
<div class="grade">
<div><b>🚑 Incidente</b>restaurar o serviço o mais rápido possível</div>
<div><b>🔍 Problema</b>causas reais e potenciais; soluções de contorno e <b>erros conhecidos</b></div>
<div><b>✅ Controle de mudanças</b>padrão (pré-autorizada), normal (avaliada), emergencial (rápida)</div>
<div><b>🚀 Liberação</b>deixar o novo disponível para uso</div>
</div>`,
      },
      { tipo: 'lab', lab: 'qual-itil' },
      {
        tipo: 'texto', titulo: 'O caminho do incidente, e dois números',
        html: `<ul class="fluxo"><li>1. Detecção</li><li>2. Registro</li><li>3. Classificação (impacto, equipe, solução conhecida?)</li><li>4. Diagnóstico</li><li>5. Resolução</li><li>6. Encerramento</li></ul>
<p>Se já existe solução conhecida, pula do 3 direto para o 5.</p>
<div class="grade">
<div><b>RPO</b>quanto de <b>dado</b> se aceita perder (olha para trás, até a última cópia)</div>
<div><b>RTO</b>quanto <b>tempo</b> fora do ar se aceita (olha para a frente)</div>
<div><b>SLA</b>nível de serviço combinado (ex.: 99,9% no ar ≈ 8h45 fora por ano)</div>
</div>`,
      },
      {
        tipo: 'texto', titulo: 'Risco removido x risco imposto',
        html: `<p>No ITIL, um serviço <b>tira</b> riscos do consumidor e também <b>coloca</b> outros.</p>
<div class="grade">
<div><b>➖ Removido</b>o que deixa de ser problema seu. Contratou servidor na nuvem: <b>a falha do seu hardware</b> já não é sua preocupação</div>
<div><b>➕ Imposto</b>o que passa a existir por usar o serviço. Ex.: o provedor ficar fora do ar, ou você depender dele</div>
</div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'Investigar a causa raiz é o propósito do gerenciamento de incidentes.', certo: false, porque: 'É do gerenciamento de problemas. Incidente restaura.' },
          { texto: 'RTO é o tempo aceitável para restaurar o serviço.', certo: true, porque: 'RPO é sobre perda de dados.' },
        ],
      },
      { tipo: 'questao', id: 'itil-incidente' },
      { tipo: 'questao', id: 'itil-riscos' },
      { tipo: 'questao', id: 'itil-cms' },
      { tipo: 'questao', id: 'itil-classificacao' },
      { tipo: 'resumo', itens: ['Incidente apaga o fogo; problema acha quem acendeu.', 'Service desk é o ponto único de contato.', 'RPO = dados; RTO = tempo.'] },
    ],
    pegadinhas: ['"Reduzir a probabilidade identificando causas" é PROBLEMA, não incidente.', 'Erro conhecido é problema já analisado, ainda sem solução definitiva.', 'Mudança padrão já nasce pré-autorizada.'],
    cartoes: [
      ['Objetivo do gerenciamento de incidentes?', 'Restaurar o serviço o mais rápido possível.'],
      ['Objetivo do gerenciamento de problemas?', 'Reduzir probabilidade e impacto de incidentes achando as causas.'],
      ['O que é o service desk?', 'O ponto único de contato com os usuários.'],
      ['RPO x RTO?', 'RPO: perda de dados aceitável. RTO: tempo para voltar.'],
    ],
  },
  {
    id: 'acesso', num: 0, area: 'protecao', icone: '🔐', minutos: 9,
    titulo: 'Quem é você e o que pode: autenticação, OAuth 2.0 e JWT', curto: 'Autenticação, OAuth e JWT',
    em30s: 'Identificação diz quem, autenticação prova, autorização libera. OAuth 2.0 delega autorização. JWT é um token com três partes: cabeçalho, conteúdo e assinatura.',
    passos: [
      {
        tipo: 'texto', titulo: 'Três perguntas',
        html: `<ul class="fluxo"><li><b>Identificação</b><br />quem você diz ser? (e-mail)</li><li><b>Autenticação</b><br />prove (senha, celular)</li><li><b>Autorização</b><br />o que você pode fazer?</li></ul>
<div class="grade">
<div><b>Algo que você sabe</b>senha, PIN</div>
<div><b>Algo que você tem</b>celular, chave de segurança</div>
<div><b>Algo que você é</b>digital, rosto</div>
</div>
<div class="caixa cuidado"><b>⚠ Multifator (MFA)</b><p>Dois ou mais <b>tipos</b> diferentes. Senha + PIN não é MFA: os dois são "o que você sabe".</p></div>
<div class="grade">
<div><b>Need-to-know</b>só <b>vê</b> o necessário para o seu trabalho</div>
<div><b>Privilégio mínimo</b>só <b>faz</b> o necessário para o seu trabalho</div>
</div>`,
      },
      {
        tipo: 'texto', titulo: 'OAuth 2.0: a chave de manobrista',
        html: `<p>Você deixa um aplicativo ver suas fotos <b>sem entregar a senha</b>. É <b>autorização delegada</b>; o <b>escopo</b> limita o que ele pode.</p>
<div class="grade">
<div><b>Resource Owner</b>você, dono dos dados</div>
<div><b>Client</b>o aplicativo que quer acessar</div>
<div><b>Authorization Server</b>confere e emite o token</div>
<div><b>Resource Server</b>guarda os dados e aceita o token</div>
</div>
<p><b>OpenID Connect</b> acrescenta <b>autenticação</b> ao OAuth 2.0. O transporte é protegido por <b>TLS</b> (HTTPS).</p>`,
      },
      { tipo: 'lab', lab: 'oauth' },
      {
        tipo: 'texto', titulo: 'JWT',
        html: `<p><b>JSON Web Token</b>: <code>cabeçalho.conteúdo.assinatura</code>.</p>
<div class="grade">
<div><b>Header</b>tipo e algoritmo</div>
<div><b>Payload</b>as <b>claims</b>: <code>iss</code> emissor, <code>sub</code> quem, <code>aud</code> para quem, <code>exp</code> validade</div>
<div><b>Assinatura</b>detecta adulteração</div>
</div>
<div class="caixa cuidado"><b>⚠ Assinado não é secreto</b><p>O conteúdo de um JWT apenas assinado <b>pode ser lido</b> por qualquer um. O servidor não precisa guardar sessão (stateless).</p></div>
<div class="grade">
<div><b>Ele autentica ou autoriza?</b>o JWT só <b>carrega declarações</b>. Se uma delas é o papel (ex.: <code>role: auditor</code>), a aplicação pode usar para autorizar</div>
<div><b>Refresh token</b>um segundo token que renova o acesso vencido sem novo login, até um limite</div>
</div>`,
      },
      { tipo: 'lab', lab: 'jwt' },
      {
        tipo: 'teste', itens: [
          { texto: 'O OAuth 2.0 é um protocolo de autenticação.', certo: false, porque: 'É de autorização delegada. A autenticação vem com o OpenID Connect.' },
          { texto: 'Senha e reconhecimento facial formam uma autenticação multifator.', certo: true, porque: 'Conhecimento + inerência.' },
        ],
      },
      { tipo: 'questao', id: 'need-to-know' },
      { tipo: 'questao', id: 'jwt-sessao' },
      { tipo: 'questao', id: 'oauth-tls' },
      { tipo: 'resumo', itens: ['Identificar → autenticar → autorizar.', 'OAuth 2.0 autoriza; OpenID Connect autentica.', 'JWT: header.payload.assinatura, legível por qualquer um.'] },
    ],
    pegadinhas: ['OAuth 2.0 é AUTORIZAÇÃO.', 'JWT assinado não é criptografado.', 'Dois fatores do mesmo tipo não são MFA.'],
    cartoes: [
      ['Autenticação x autorização?', 'Autenticação prova quem é; autorização define o que pode.'],
      ['As três partes do JWT?', 'Header, payload e assinatura.'],
      ['Os quatro papéis do OAuth 2.0?', 'Resource owner, client, authorization server e resource server.'],
      ['O que o OpenID Connect acrescenta?', 'Autenticação sobre o OAuth 2.0.'],
    ],
  },
];
