import { Component, computed, signal } from '@angular/core';

interface Cartao {
  id: number;
  col: number;
}

@Component({
  selector: 'lab-kanban',
  template: `
    <label class="faixa">Limite de WIP em "Fazendo" <output>{{ limite() }}</output>
      <input type="range" min="1" max="5" [value]="limite()" (input)="limite.set(+$any($event.target).value)" />
    </label>
    <div class="quadro">
      @for (nome of colunas; track nome; let c = $index) {
        <div [class.cheia]="c === 1 && na(1).length >= limite()">
          <b>{{ nome }}</b><small>{{ na(c).length }}{{ c === 1 ? ' / ' + limite() : '' }}</small>
          @for (x of na(c); track x.id) {
            <button (click)="puxar(x)" [disabled]="c === 3" class="entra">NF {{ x.id }}</button>
          }
        </div>
      }
    </div>
    <p class="mini suave">Toque num cartão para puxá-lo para a coluna seguinte.</p>
    @if (aviso()) { <div class="msg entra aviso" role="status"><p>{{ aviso() }}</p></div> }
    <div class="controles"><button class="p liso" (click)="zerar()">↺ Recomeçar</button></div>
  `,
  styles: `
    .quadro { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; }
    .quadro > div { background: var(--sup2); border: 2px solid var(--linha); border-radius: 10px; padding: 6px 4px; display: flex; flex-direction: column; gap: 5px; min-height: 190px; text-align: center; }
    .quadro > div.cheia { border-color: var(--ruim-linha); background: var(--ruim-bg); }
    .quadro b { font-size: 0.78rem; }
    .quadro button { min-height: 34px; padding: 2px; font-size: 0.8rem; }
  `,
})
export class LabKanban {
  readonly colunas = ['A fazer', 'Fazendo', 'Testando', 'Feito'];
  private readonly inicio = [1, 2, 3, 4, 5].map((id) => ({ id, col: 0 }));
  readonly cartoes = signal<Cartao[]>(this.inicio);
  readonly limite = signal(2);
  readonly aviso = signal('');
  na(c: number) {
    return this.cartoes().filter((x) => x.col === c);
  }
  puxar(x: Cartao) {
    if (x.col === 0 && this.na(1).length >= this.limite()) {
      this.aviso.set('Coluna cheia! O limite de WIP não deixa começar outra. Termine uma antes: é assim que o gargalo aparece.');
      return;
    }
    this.cartoes.update((l) => l.map((y) => (y.id === x.id ? { ...y, col: y.col + 1 } : y)));
    this.aviso.set(this.na(3).length === 5 ? 'Tudo entregue. Repare: sem sprint, só fluxo.' : '');
  }
  zerar() {
    this.cartoes.set(this.inicio);
    this.aviso.set('');
  }
}
