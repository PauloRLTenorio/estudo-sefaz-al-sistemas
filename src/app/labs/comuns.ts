import { Component, computed, signal } from '@angular/core';

/** ---- base: ligar cada situação à categoria certa ---- */
export interface Caso {
  texto: string;
  certa: string;
  porque: string;
}

export const MODELO = `
  @if (caso(); as c) {
    <p class="mini suave">{{ i() + 1 }} de {{ casos.length }} · acertos: {{ acertos() }}</p>
    <div class="palco"><p style="margin:0;font-weight:650">{{ c.texto }}</p></div>
    <div class="controles">
      @for (o of opcoes; track o) {
        <button class="p" [disabled]="escolha() !== null" [attr.aria-pressed]="escolha() === o" (click)="escolher(o)">{{ o }}</button>
      }
    </div>
    @if (escolha(); as e) {
      <div class="msg entra" [class.ok]="e === c.certa" [class.ruim]="e !== c.certa" role="status">
        <p><strong>{{ e === c.certa ? 'Isso!' : 'Era: ' + c.certa + '.' }}</strong> {{ c.porque }}</p>
      </div>
      <div class="controles"><button class="prim p" (click)="seguir()">{{ i() + 1 < casos.length ? 'Próximo →' : 'Ver resultado' }}</button></div>
    }
  } @else {
    <div class="msg ok"><p><strong>Você acertou {{ acertos() }} de {{ casos.length }}.</strong></p></div>
    <div class="controles"><button class="p" (click)="recomecar()">↺ De novo</button></div>
  }
`;

export abstract class Classificar {
  abstract readonly opcoes: string[];
  abstract readonly casos: Caso[];
  readonly i = signal(0);
  readonly acertos = signal(0);
  readonly escolha = signal<string | null>(null);
  caso() {
    return this.casos[this.i()];
  }
  escolher(o: string) {
    this.escolha.set(o);
    if (o === this.caso().certa) this.acertos.update((n) => n + 1);
  }
  seguir() {
    this.escolha.set(null);
    this.i.update((n) => n + 1);
  }
  recomecar() {
    this.i.set(0);
    this.acertos.set(0);
    this.escolha.set(null);
  }
}

@Component({ selector: 'lab-qual-teste', template: MODELO })
export class LabQualTeste extends Classificar {
  readonly opcoes = ['Unitário', 'Integração', 'Regressão', 'Carga', 'Estresse', 'Aceitação'];
  readonly casos: Caso[] = [
    { texto: 'A função que calcula a multa é testada sozinha, sem banco de dados.', certa: 'Unitário', porque: 'Uma peça isolada.' },
    { texto: 'Depois de mudar o cálculo do IPVA, roda-se de novo os testes do ICMS que já passavam.', certa: 'Regressão', porque: 'Procura estrago no que já funcionava.' },
    { texto: 'Simular o último dia do prazo com o dobro do pico já visto, até o sistema cair.', certa: 'Estresse', porque: 'Passa do limite esperado.' },
    { texto: 'O módulo de emissão grava a nota no módulo de arquivo e confere se chegou.', certa: 'Integração', porque: 'Duas peças conversando.' },
    { texto: 'Os auditores usam o sistema e dizem se atende ao que pediram.', certa: 'Aceitação', porque: 'Critérios do negócio.' },
    { texto: 'Medir o tempo de resposta com os 5 mil usuários previstos.', certa: 'Carga', porque: 'Volume previsto.' },
  ];
}

@Component({ selector: 'lab-qual-itil', template: MODELO })
export class LabQualItil extends Classificar {
  readonly opcoes = ['Incidente', 'Problema', 'Mudança', 'Liberação'];
  readonly casos: Caso[] = [
    { texto: 'O portal caiu agora. A equipe reinicia o servidor para voltar logo.', certa: 'Incidente', porque: 'Restaurar o mais rápido possível.' },
    { texto: 'O portal cai toda segunda. Alguém vai descobrir por quê.', certa: 'Problema', porque: 'Investigar causa.' },
    { texto: 'Avaliar o risco de trocar o banco de dados e autorizar, com data marcada.', certa: 'Mudança', porque: 'Avaliar risco e autorizar.' },
    { texto: 'A versão corrigida fica disponível para os auditores usarem.', certa: 'Liberação', porque: 'Disponibilizar o novo.' },
    { texto: 'Registrar um erro conhecido com sua solução de contorno.', certa: 'Problema', porque: 'Erro conhecido é do gerenciamento de problemas.' },
  ];
}

/** ---- base: passo a passo com atores ---- */
export interface Etapa {
  titulo: string;
  texto: string;
  quem: number[];
}

export const PASSOS = `
  <div class="atores">
    @for (a of atores; track a.nome; let n = $index) {
      <div [class.on]="etapa().quem.includes(n)"><span aria-hidden="true">{{ a.icone }}</span><small>{{ a.nome }}</small></div>
    }
  </div>
  <ol class="trilho">
    @for (e of etapas; track e.titulo; let n = $index) {
      <li [class.on]="n === i()" [class.foi]="n < i()"><button (click)="i.set(n)" [attr.aria-label]="e.titulo">{{ n + 1 }}</button></li>
    }
  </ol>
  <div class="palco"><p style="margin:0 0 4px"><b>{{ etapa().titulo }}</b></p><p style="margin:0">{{ etapa().texto }}</p></div>
  <div class="controles">
    <button class="p" (click)="i.set(i() - 1)" [disabled]="i() === 0">← Voltar</button>
    <button class="p prim" (click)="i.set((i() + 1) % etapas.length)">{{ i() + 1 < etapas.length ? 'Próximo →' : '↺ Recomeçar' }}</button>
  </div>
`;
export const ESTILO = `
  .atores { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
  .atores div { flex: 1 1 72px; text-align: center; border: 2px solid var(--linha); border-radius: 12px; padding: 6px 4px; opacity: 0.35; transition: opacity .2s, transform .2s; }
  .atores div.on { opacity: 1; border-color: var(--acc); background: var(--prim-fraco); transform: translateY(-3px); }
  .atores span { display: block; font-size: 1.6rem; }
  .atores small { display: block; line-height: 1.2; font-weight: 700; }
  .trilho { display: flex; gap: 4px; list-style: none; padding: 0; margin: 0 0 8px; }
  .trilho li { flex: 1; }
  .trilho button { width: 100%; min-height: 34px; padding: 0; }
  .trilho .on button { background: var(--acc); border-color: var(--acc); color: var(--prim-ink); }
  .trilho .foi button { background: var(--prim-fraco); }
`;

export abstract class Passos {
  abstract readonly atores: { icone: string; nome: string }[];
  abstract readonly etapas: Etapa[];
  readonly i = signal(0);
  etapa() {
    return this.etapas[this.i()];
  }
}

@Component({ selector: 'lab-sprint', template: PASSOS, styles: ESTILO })
export class LabSprint extends Passos {
  readonly atores = [
    { icone: '👑', nome: 'Product Owner' },
    { icone: '🛠', nome: 'Scrum Master' },
    { icone: '💻', nome: 'Devs' },
    { icone: '🙋', nome: 'Interessados' },
  ];
  readonly etapas: Etapa[] = [
    { titulo: 'Product Backlog', texto: 'O PO ordena a lista do que o emissor de notas precisa: o mais valioso no topo.', quem: [0] },
    { titulo: 'Sprint Planning', texto: 'O time define a META da sprint e monta o Sprint Backlog. Os devs decidem como fazer.', quem: [0, 1, 2] },
    { titulo: 'Daily Scrum (15 min)', texto: 'Todo dia os desenvolvedores conferem o andamento e replanejam o dia.', quem: [2] },
    { titulo: 'Incremento', texto: 'Um pedaço pronto e usável, que cumpre a Definition of Done.', quem: [2] },
    { titulo: 'Sprint Review', texto: 'Mostra o PRODUTO aos interessados e colhe feedback.', quem: [0, 1, 2, 3] },
    { titulo: 'Retrospective', texto: 'O time olha para o próprio JEITO de trabalhar e combina melhorias.', quem: [0, 1, 2] },
  ];
}

@Component({ selector: 'lab-oauth', template: PASSOS, styles: ESTILO })
export class LabOauth extends Passos {
  readonly atores = [
    { icone: '🙂', nome: 'Você (dono)' },
    { icone: '📱', nome: 'App (client)' },
    { icone: '🛂', nome: 'Autorizador' },
    { icone: '🗄️', nome: 'Recursos' },
  ];
  readonly etapas: Etapa[] = [
    { titulo: 'O app pede', texto: 'O aplicativo quer ver suas fotos e pede autorização.', quem: [0, 1] },
    { titulo: 'Você autoriza', texto: 'Na tela do servidor de autorização você entra e concorda com o escopo. O app não vê sua senha.', quem: [0, 2] },
    { titulo: 'Volta um código', texto: 'No fluxo mais comum (authorization code), o app recebe um código de autorização.', quem: [1, 2] },
    { titulo: 'Código vira token', texto: 'O app troca o código por um token de acesso.', quem: [1, 2] },
    { titulo: 'Usa o token', texto: 'O app apresenta o token ao servidor de recursos.', quem: [1, 3] },
    { titulo: 'Recebe as fotos', texto: 'Se o token vale e o escopo permite, os dados são entregues.', quem: [1, 3] },
  ];
}

@Component({
  selector: 'lab-tdd',
  template: `
    <div class="ciclo">
      @for (f of fases; track f.nome; let n = $index) {
        <button [style.--c]="f.cor" [class.on]="n === i()" (click)="i.set(n)">{{ f.nome }}</button>
      }
    </div>
    <pre class="palco"><code>{{ fases[i()].codigo }}</code></pre>
    <div class="msg" [class.ruim]="i() === 0" [class.ok]="i() > 0"><p>{{ fases[i()].texto }}</p></div>
    <div class="controles"><button class="p prim" (click)="i.set((i() + 1) % 3)">Girar o ciclo →</button></div>
  `,
  styles: `
    .ciclo { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
    .ciclo button { border: 3px solid var(--c); }
    .ciclo .on { background: var(--c); color: #fff; }
    pre { white-space: pre-wrap; font-size: 0.85rem; margin: 10px 0 0; }
    pre code { background: none; border: 0; padding: 0; }
  `,
})
export class LabTdd {
  readonly i = signal(0);
  readonly fases = [
    { nome: '🔴 Vermelho', cor: '#c8102e', codigo: 'teste:\n  multa(100) deve ser 10\n\n// a função multa() ainda nem existe', texto: 'Escreve-se o TESTE primeiro. Ele falha, e tem de falhar.' },
    { nome: '🟢 Verde', cor: '#0e8a68', codigo: 'multa(v) {\n  x = v * 10; y = x / 100;\n  return y;\n}', texto: 'Escreve-se o código mínimo para o teste passar, mesmo feio.' },
    { nome: '🔵 Refatorar', cor: '#1c6fd1', codigo: 'multa(valor) {\n  return valor * 0.10;\n}', texto: 'Melhora-se o código SEM mudar o comportamento. O teste continua verde.' },
  ];
}
