import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AULA } from '../data';
import { GATILHOS } from '../data/gatilhos';
import { embaralhar } from '../core/util';

@Component({
  selector: 'page-gatilhos',
  imports: [RouterLink],
  template: `
    <div class="pagina">
      <h1>⚡ Gatilhos</h1>
      <p class="suave">A banca dá a pista, você diz o nome. É o jeito mais rápido de decorar quem é quem. O que tem ✍️ é reforço criado pelo Claude, não dado em aula.</p>
      <div class="linha">
        <button class="p" [attr.aria-pressed]="modo() === 'jogo'" (click)="modo.set('jogo')">Jogar</button>
        <button class="p" [attr.aria-pressed]="modo() === 'cola'" (click)="modo.set('cola')">Ver a cola</button>
      </div>

      @if (modo() === 'jogo') {
        @if (atual(); as g) {
          <p class="mini suave">Faltam {{ fila().length }} · acertos {{ acertos() }} · erros {{ erros() }}</p>
          <div class="cartao pista" [class.reforco]="ehReforco(g[2])">@if (ehReforco(g[2])) { <span class="chip selo">✍️ Reforço do Claude</span><br /> }{{ g[0] }}</div>
          <div class="opcoes">
            @for (o of opcoes(); track o) {
              <button [class.certa]="escolha() && o === g[1]" [class.errada]="escolha() === o && o !== g[1]" (click)="escolher(o)">{{ o }}</button>
            }
          </div>
          @if (escolha()) {
            <div class="entre">
              <a class="mini" [routerLink]="['/aula', g[2]]">Rever: {{ curto(g[2]) }}</a>
              <button class="prim" (click)="seguir()">Próxima →</button>
            </div>
          }
        } @else {
          <div class="msg ok"><p><strong>Acabou!</strong> {{ acertos() }} acertos, {{ erros() }} erros.</p></div>
          <div class="linha meio"><button (click)="recomecar()">↺ De novo</button></div>
        }
      } @else {
        <div class="rola">
          <table>
            <tr><th>Se a frase fala em…</th><th>Pense em</th></tr>
            @for (g of todos; track g[0]) { <tr><td>{{ ehReforco(g[2]) ? '✍️ ' : '' }}{{ g[0] }}</td><td><a [routerLink]="['/aula', g[2]]"><b>{{ g[1] }}</b></a></td></tr> }
          </table>
        </div>
      }
    </div>
  `,
  styles: `
    .pista { font-size: 1.3rem; font-weight: 650; text-align: center; padding: 28px 16px; margin-bottom: 12px; }
    .opcoes { display: grid; gap: 8px; margin-bottom: 12px; }
    .opcoes button { min-height: 52px; border-width: 2px; }
    .opcoes .certa { background: var(--ok-bg); border-color: var(--ok-linha); }
    .opcoes .errada { background: var(--ruim-bg); border-color: var(--ruim-linha); }
  `,
})
export class GatilhosPage {
  readonly todos = GATILHOS;
  readonly modo = signal<'jogo' | 'cola'>('jogo');
  readonly fila = signal(embaralhar(GATILHOS));
  readonly escolha = signal<string | null>(null);
  readonly acertos = signal(0);
  readonly erros = signal(0);
  readonly atual = computed(() => this.fila()[0]);
  /** a certa mais duas erradas, de preferência da mesma aula (é aí que se confunde) */
  readonly opcoes = computed(() => {
    const g = this.atual();
    if (!g) return [];
    const outras = embaralhar(GATILHOS.filter((x) => x[1] !== g[1]));
    const perto = outras.filter((x) => x[2] === g[2]);
    const erradas = [...perto, ...outras.filter((x) => x[2] !== g[2])].slice(0, 2).map((x) => x[1]);
    return embaralhar([g[1], ...erradas]);
  });

  escolher(o: string) {
    if (this.escolha()) return;
    this.escolha.set(o);
    o === this.atual()[1] ? this.acertos.update((n) => n + 1) : this.erros.update((n) => n + 1);
  }
  seguir() {
    const acertou = this.escolha() === this.atual()[1];
    this.escolha.set(null);
    // quem errou volta ao fim da fila
    this.fila.update(([p, ...resto]) => (acertou ? resto : [...resto, p]));
  }
  recomecar() {
    this.acertos.set(0);
    this.erros.set(0);
    this.fila.set(embaralhar(GATILHOS));
  }
  ehReforco(id: string) {
    return AULA.get(id)?.area === 'extra';
  }
  curto(id: string) {
    return AULA.get(id)?.curto;
  }
}
