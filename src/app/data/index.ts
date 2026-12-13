import { AULAS_ACESSO } from './aulas-acesso';
import { AULAS_CODIGO } from './aulas-codigo';
import { AULAS_ENTREGA } from './aulas-entrega';
import { AULAS_EQUIPE } from './aulas-equipe';
import { AULAS_PROJETO } from './aulas-projeto';
import { AULAS_REFORCO } from './aulas-reforco';
import { Area, Aula } from './types';

export const AREAS: Area[] = [
  { id: 'equipe', nome: 'Organizar o time' },
  { id: 'projeto', nome: 'Desenhar o sistema' },
  { id: 'codigo', nome: 'Escrever o código' },
  { id: 'entrega', nome: 'Publicar e rodar' },
  { id: 'protecao', nome: 'Atender e proteger' },
  { id: 'extra', nome: '✍️ Reforço criado pelo Claude' },
];

/** a ordem é a da história: do time ao atendimento. O reforço (não dado em aula) vem depois, numerado à parte */
const DA_AULA = [...AULAS_EQUIPE, ...AULAS_PROJETO, ...AULAS_CODIGO, ...AULAS_ENTREGA, ...AULAS_ACESSO];
export const TOTAL_AULA = DA_AULA.length;
export const TOTAL_REFORCO = AULAS_REFORCO.length;
export const AULAS: Aula[] = [...DA_AULA, ...AULAS_REFORCO].map((a, i) => ({ ...a, num: i + 1, rotulo: i < DA_AULA.length ? `${i + 1}` : `R${i + 1 - DA_AULA.length}` }));
export const AULA = new Map(AULAS.map((a) => [a.id, a]));
export { QUESTOES, QUESTAO } from './questoes';
export * from './types';
