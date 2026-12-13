import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EDITAL, Item, SITE_AULA1 } from '../data/edital';
import { SeguroPipe } from '../shared/seguro';

@Component({
  selector: 'page-edital',
  imports: [RouterLink, SeguroPipe],
  template: `
    <div class="pagina">
      <h1>📋 Edital x as duas aulas</h1>
      <p class="suave">Os quatro blocos de TI do cargo de Auditor (50 questões). Comparados só com as duas aulas: a de <b>dados e IA</b> e a de <b>sistemas e infra</b>.</p>

      <div class="total">
        <div class="ok"><b>{{ soma('s') }}</b><small>✅ estudados</small></div>
        <div class="meio"><b>{{ soma('m') }}</b><small>🟡 de passagem</small></div>
        <div class="nao"><b>{{ soma('n') }}</b><small>🔴 não vistos</small></div>
      </div>

      <div class="linha">
        <button class="p" [attr.aria-pressed]="falta()" (click)="falta.set(true)">Só o que falta</button>
        <button class="p" [attr.aria-pressed]="!falta()" (click)="falta.set(false)">Tudo</button>
      </div>
      <p class="mini suave">Toque em 🔴 ou 🟡 para aprender em 1 minuto. Esses textos e as aulas ✍️ <b>não vieram das aulas</b>: foram criados pelo Claude para tapar o buraco. Confira na fonte o que for decidir questão.</p>

      @for (b of blocos; track b.nome) {
        <section class="cartao">
          <h2>{{ b.nome }} <small>{{ b.questoes }} questões</small></h2>
          <div class="mapa" aria-hidden="true">@for (i of b.itens; track i.item) { <i [class]="i.sit" [title]="i.nome"></i> }</div>
          @for (i of b.itens; track i.item) {
            @if (!falta() || i.sit !== 's') {
              @if (i.umMinuto) {
                <details>
                  <summary><span>{{ icone(i) }}</span><span><b>{{ i.item }}</b> {{ i.nome }}@if (i.reforco) { <em class="chip selo">✍️ tem reforço</em> }</span></summary>
                  <div class="msg"><p [innerHTML]="i.umMinuto | seguro"></p>@if (i.reforco) { <p><a [routerLink]="['/aula', i.reforco]">✍️ Abrir a aula de reforço →</a></p> }</div>
                </details>
              } @else {
                <p class="linha-item"><span>{{ icone(i) }}</span><span><b>{{ i.item }}</b> {{ i.nome }}
                  @if (i.onde === 2 && i.aula) { · <a [routerLink]="['/aula', i.aula]">ver</a> }
                  @if (i.onde === 1) { · <a [href]="site1" target="_blank" rel="noopener">1ª aula ↗</a> }</span></p>
              }
            }
          } @empty {}
        </section>
      }
      <p class="mini suave">O edital também tem, fora da TI, as demais disciplinas: elas não entram nesta comparação.</p>
    </div>
  `,
  styles: `
    em.chip { font-style: normal; white-space: nowrap; }
    .total { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 12px 0; text-align: center; }
    .total div { border-radius: 12px; padding: 8px 4px; border: 1px solid var(--linha); }
    .total b { font-size: 1.8rem; display: block; line-height: 1.2; }
    .total .ok { background: var(--ok-bg); } .total .meio { background: var(--aviso-bg); } .total .nao { background: var(--ruim-bg); }
    section { margin-top: 14px; }
    h2 { font-size: 1.1rem; } h2 small { font-weight: 400; color: var(--suave); font-size: 0.85rem; }
    .mapa { display: flex; gap: 3px; margin-bottom: 10px; }
    .mapa i { flex: 1; height: 12px; border-radius: 3px; }
    .mapa .s { background: var(--ok-linha); } .mapa .m { background: var(--aviso-linha); } .mapa .n { background: var(--ruim-linha); }
    summary, .linha-item { display: flex; gap: 8px; align-items: baseline; padding: 8px 0; margin: 0; border-top: 1px solid var(--linha); }
    summary { cursor: pointer; list-style: none; }
    summary::-webkit-details-marker { display: none; }
    details .msg { margin: 0 0 10px; }
  `,
})
export class EditalPage {
  readonly blocos = EDITAL;
  readonly site1 = SITE_AULA1;
  readonly falta = signal(true);
  private readonly todos = computed(() => EDITAL.flatMap((b) => b.itens));
  soma(s: Item['sit']) {
    return this.todos().filter((i) => i.sit === s).length;
  }
  icone(i: Item) {
    return { s: '✅', m: '🟡', n: '🔴' }[i.sit];
  }
}
