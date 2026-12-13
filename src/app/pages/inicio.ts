import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AREAS, AULA, AULAS, QUESTOES, TOTAL_AULA } from '../data';
import { LABS } from '../labs/registro';
import { Store } from '../core/store';

/** a história que costura tudo: cada parada responde a uma pergunta */
const CENAS: Record<string, string> = {
  scrum: 'Pediram um emissor de nota fiscal. Como o time se organiza?',
  'kanban-xp': 'Como ver o que está empacado e não entregar código ruim?',
  arquitetura: 'O sistema vai ser um bloco só ou várias peças?',
  api: 'Como as peças (e outros órgãos) pedem coisas umas às outras?',
  testes: 'Como saber se funciona antes de o contribuinte descobrir?',
  git: 'Várias pessoas no mesmo código: como não se atropelar?',
  nuvem: 'Onde o sistema vai morar?',
  devops: 'Como publicar toda semana sem derrubar?',
  containers: 'Como fazer rodar igual em qualquer máquina e repor o que cai?',
  itil: 'No ar, e caiu no último dia do prazo. E agora?',
  acesso: 'Quem pode entrar, e o que pode fazer?',
};

@Component({
  selector: 'page-inicio',
  imports: [RouterLink],
  template: `
    <div class="pagina">
      <h1>Sistemas e infraestrutura, em uma história só</h1>
      <p class="suave">A SEFAZ vai criar um sistema de nota fiscal. Siga as {{ totalAula }} paradas: em cada uma, uma ideia, uma coisa para mexer e as questões da banca.</p>
      <div class="linha">
        <a class="botao prim" [routerLink]="['/aula', proxima().id]">{{ store.estado().ultima ? 'Continuar' : 'Começar' }}: {{ proxima().curto }} →</a>
        <a class="botao" routerLink="/gatilhos">⚡ 5 minutos: gatilhos</a>
      </div>
      <div class="geral">
        <div class="entre mini"><span>{{ feitas() }} de {{ total }} aulas e reforços</span><span>{{ respondidas() }} de {{ nQuestoes }} questões</span></div>
        <div class="barra"><i [style.width.%]="(feitas() / total) * 100"></i></div>
      </div>
      <p class="msg aviso mini"><strong>Pouco tempo?</strong> Faça primeiro Scrum, DevOps, API REST e Arquitetura.</p>

      @for (area of areas; track area.id) {
        @if (area.id === 'extra') {
          <div class="separa">
            <h2>✍️ Reforço criado pelo Claude</h2>
            <p>Daqui para baixo é o que o edital pede e <b>não foi dado em aula</b>. Foi escrito para tapar o buraco; não veio das aulas.</p>
          </div>
        } @else {
          <h2 class="area" [style.--acc]="'var(--' + area.id + ')'">{{ area.nome }}</h2>
        }
        <ol class="estrada" [style.--acc]="'var(--' + area.id + ')'">
          @for (a of porArea(area.id); track a.id) {
            <li [class.feita]="store.estado().feitas[a.id]" [class.extra]="a.area === 'extra'">
              <span class="marco">{{ store.estado().feitas[a.id] ? '✓' : a.rotulo }}</span>
              <a class="cartao" [routerLink]="['/aula', a.id]">
                <span class="ico" aria-hidden="true">{{ a.icone }}</span>
                <span class="txt">
                  <b>{{ a.area === 'extra' ? '✍️ ' : '' }}{{ a.curto }}</b>
                  <span class="cena">{{ cenas[a.id] }}</span>
                  <small>{{ a.minutos }} min@if (a.destaque) { · <i>{{ a.destaque }}</i> }</small>
                </span>
              </a>
            </li>
          }
        </ol>
      }

      <h2 class="area">Para fixar</h2>
      <div class="linha">
        <a class="botao" routerLink="/labs">🧪 {{ nLabs }} simulações</a>
        <a class="botao" routerLink="/simulado">⏱️ Simulado</a>
        <a class="botao" routerLink="/edital">📋 O que falta do edital</a>
      </div>
    </div>
  `,
  styles: `
    .separa { margin: 30px 0 12px; padding: 12px 14px; border: 2px dashed var(--extra); border-radius: var(--r); }
    .separa h2 { color: var(--extra); font-size: 1.1rem; margin-bottom: 4px; }
    .separa p { margin: 0; font-size: 0.92rem; }
    .extra a.cartao { border-style: dashed; border-width: 2px; border-left-width: 5px; }
    .extra .marco { border-style: dashed; font-size: 0.85rem; }
    .geral { margin: 16px 0 12px; }
    .geral .barra { margin-top: 5px; }
    .area { margin: 24px 0 10px; font-size: 1.05rem; color: var(--acc); }
    .estrada { list-style: none; margin: 0; padding: 0; }
    .estrada li { position: relative; display: grid; grid-template-columns: 34px 1fr; gap: 10px; align-items: center; padding-bottom: 10px; }
    .estrada li::before { content: ''; position: absolute; left: 16px; top: 0; bottom: 0; width: 3px; background: color-mix(in srgb, var(--acc) 35%, var(--linha)); }
    .marco { position: relative; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-weight: 800; background: var(--sup); border: 3px solid var(--acc); }
    .feita .marco { background: var(--acc); color: var(--prim-ink); }
    a.cartao { display: flex; gap: 12px; align-items: center; margin: 0; padding: 12px 14px; text-decoration: none; color: inherit; border-left: 5px solid var(--acc); }
    a.cartao:hover { border-color: var(--acc); }
    .ico { font-size: 2rem; }
    .txt { display: grid; gap: 2px; line-height: 1.35; }
    .cena { font-size: 0.93rem; }
    small { color: var(--suave); }
    small i { font-style: normal; font-weight: 700; color: var(--aviso); }
  `,
})
export class InicioPage {
  readonly store = inject(Store);
  readonly areas = AREAS;
  readonly cenas = CENAS;
  readonly total = AULAS.length;
  readonly totalAula = TOTAL_AULA;
  readonly nQuestoes = QUESTOES.length;
  readonly nLabs = LABS.length;
  readonly feitas = computed(() => AULAS.filter((a) => this.store.estado().feitas[a.id]).length);
  readonly respondidas = computed(() => QUESTOES.filter((q) => this.store.estado().respostas[q.id]).length);
  readonly proxima = computed(() => {
    const s = this.store.estado();
    const ultima = s.ultima ? AULA.get(s.ultima) : undefined;
    if (ultima && !s.feitas[ultima.id]) return ultima;
    return AULAS.find((a) => !s.feitas[a.id]) ?? AULAS[0];
  });

  porArea(id: string) {
    return AULAS.filter((a) => a.area === id);
  }
}
