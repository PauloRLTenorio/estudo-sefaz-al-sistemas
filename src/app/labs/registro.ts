import { Type } from '@angular/core';
import { LabOauth, LabQualItil, LabQualTeste, LabSprint, LabTdd } from './comuns';
import { LabCamadas, LabCap, LabImplantar, LabK8s, LabPipeline } from './entrega';
import { LabKanban } from './kanban';
import { LabApagar, LabChaves, LabDns, LabFirewall, LabHash, LabInjecao, LabQualAtaque, LabRisco, LabZeroTrust } from './reforco';
import { LabDerrubar, LabGit, LabJwt, LabRest } from './sistemas';

export interface Lab {
  id: string;
  aula: string;
  icone: string;
  titulo: string;
  faca: string;
  observe: string;
  comp: Type<unknown>;
  /** simulação de uma aula de reforço (não dada em aula) */
  reforco?: boolean;
}

export const LABS: Lab[] = [
  { id: 'sprint', aula: 'scrum', icone: '🔁', titulo: 'Uma sprint em 6 cenas', faca: 'Avance as cenas.', observe: 'Quem acende em cada uma.', comp: LabSprint },
  { id: 'kanban', aula: 'kanban-xp', icone: '🗂️', titulo: 'Quadro Kanban com limite', faca: 'Puxe as notas até "Feito". Mude o limite.', observe: 'O que acontece quando a coluna enche.', comp: LabKanban },
  { id: 'tdd', aula: 'kanban-xp', icone: '🚦', titulo: 'O ciclo do TDD', faca: 'Gire o ciclo.', observe: 'O que se escreve primeiro.', comp: LabTdd },
  { id: 'derrubar', aula: 'arquitetura', icone: '💥', titulo: 'Derrube um pedaço', faca: 'Escolha a arquitetura e derrube uma peça.', observe: 'Quanto do sistema vai junto.', comp: LabDerrubar },
  { id: 'rest', aula: 'api', icone: '📨', titulo: 'Fale com a API', faca: 'Envie os verbos. Depois desmarque o token.', observe: 'PUT x PATCH, e o servidor sem memória.', comp: LabRest },
  { id: 'qual-teste', aula: 'testes', icone: '🧪', titulo: 'Qual teste é?', faca: 'Ligue cada situação ao teste.', observe: 'Volume previsto x acima do limite.', comp: LabQualTeste },
  { id: 'git', aula: 'git', icone: '🌿', titulo: 'Branches ao vivo', faca: 'branch → checkout → commit → checkout → merge.', observe: 'O que se move é só o ponteiro.', comp: LabGit },
  { id: 'camadas', aula: 'nuvem', icone: '🍕', titulo: 'Quem cuida de cada camada', faca: 'Troque o modelo.', observe: 'Onde fica o sistema operacional.', comp: LabCamadas },
  { id: 'cap', aula: 'nuvem', icone: '✂️', titulo: 'Parta a rede (CAP)', faca: 'Parta, atualize em A e leia em B.', observe: 'O que cada sistema sacrifica.', comp: LabCap },
  { id: 'pipeline', aula: 'devops', icone: '🚂', titulo: 'O trem do CI/CD', faca: 'Faça um commit e avance, nos dois modos.', observe: 'Onde entra o humano.', comp: LabPipeline },
  { id: 'implantar', aula: 'devops', icone: '🔀', titulo: 'Trocando a versão', faca: 'Compare as estratégias.', observe: 'Qual derruba, qual vai aos poucos.', comp: LabImplantar },
  { id: 'k8s', aula: 'containers', icone: '🫛', titulo: 'O Kubernetes repõe', faca: 'Derrube Pods e mude o desejado.', observe: 'Ele volta ao estado declarado.', comp: LabK8s },
  { id: 'qual-itil', aula: 'itil', icone: '🎧', titulo: 'Incidente, problema, mudança ou liberação?', faca: 'Classifique cada chamado.', observe: 'Restaurar x descobrir a causa.', comp: LabQualItil },
  { id: 'oauth', aula: 'acesso', icone: '🛂', titulo: 'OAuth 2.0 passo a passo', faca: 'Avance o fluxo.', observe: 'O app nunca vê sua senha.', comp: LabOauth },
  { id: 'jwt', aula: 'acesso', icone: '🎫', titulo: 'Adultere um JWT', faca: 'Troque o perfil para admin.', observe: 'Dá para ler, não dá para falsificar.', comp: LabJwt },
  { id: 'firewall', aula: 'barreiras', reforco: true, icone: '🧱', titulo: 'Firewall e WAF em ação', faca: 'Ligue um, depois o outro.', observe: 'O que cada um deixa passar.', comp: LabFirewall },
  { id: 'dns', aula: 'caminhos', reforco: true, icone: '📖', titulo: 'Do nome ao IP', faca: 'Avance a consulta.', observe: 'Quem só aponta e quem responde.', comp: LabDns },
  { id: 'qual-ataque', aula: 'ataques', reforco: true, icone: '🎣', titulo: 'Que ataque é?', faca: 'Ligue cada caso ao nome.', observe: 'A pista que decide.', comp: LabQualAtaque },
  { id: 'injecao', aula: 'ataques', reforco: true, icone: '💉', titulo: 'Injeção de SQL', faca: 'Digite o truque. Depois marque a parametrizada.', observe: 'Quando o texto vira comando.', comp: LabInjecao },
  { id: 'zerotrust', aula: 'zero-trust', reforco: true, icone: '🛂', titulo: 'Perímetro x zero trust', faca: 'Invada nos dois modelos.', observe: 'Até onde o invasor anda.', comp: LabZeroTrust },
  { id: 'risco', aula: 'riscos', reforco: true, icone: '⚖️', titulo: 'Matriz de risco', faca: 'Mexa na probabilidade e no impacto.', observe: 'Quando muda a resposta.', comp: LabRisco },
  { id: 'chaves', aula: 'certificado', reforco: true, icone: '🔑', titulo: 'Qual chave usar?', faca: 'Escolha o objetivo e a chave.', observe: 'Sigilo e assinatura são opostos.', comp: LabChaves },
  { id: 'hash', aula: 'forense', reforco: true, icone: '🧬', titulo: 'O hash denuncia', faca: 'Mude um caractere da cópia.', observe: 'O hash muda inteiro.', comp: LabHash },
  { id: 'apagar', aula: 'forense', reforco: true, icone: '🧽', titulo: 'Apagar não é sumir', faca: 'Apague, recupere; depois sobrescreva.', observe: 'Quando não há volta.', comp: LabApagar },
];

export const LAB = new Map(LABS.map((l) => [l.id, l]));
