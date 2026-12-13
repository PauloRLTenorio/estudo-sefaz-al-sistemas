import { AULAS_ACESSO } from './aulas-acesso';
import { AULAS_CODIGO } from './aulas-codigo';
import { AULAS_ENTREGA } from './aulas-entrega';
import { AULAS_EQUIPE } from './aulas-equipe';
import { AULAS_PROJETO } from './aulas-projeto';
import { Area, Aula } from './types';

export const AREAS: Area[] = [
  { id: 'equipe', nome: 'Organizar o time' },
  { id: 'projeto', nome: 'Desenhar o sistema' },
  { id: 'codigo', nome: 'Escrever o código' },
  { id: 'entrega', nome: 'Publicar e rodar' },
  { id: 'protecao', nome: 'Atender e proteger' },
];

/** a ordem é a da história: do time ao atendimento; o número é a posição no mapa */
export const AULAS: Aula[] = [...AULAS_EQUIPE, ...AULAS_PROJETO, ...AULAS_CODIGO, ...AULAS_ENTREGA, ...AULAS_ACESSO].map((a, i) => ({ ...a, num: i + 1 }));
export const AULA = new Map(AULAS.map((a) => [a.id, a]));
export { QUESTOES, QUESTAO } from './questoes';
export * from './types';
