import { Component, DestroyRef, computed, inject, signal } from '@angular/core';

@Component({
  selector: 'lab-camadas',
  template: `
    <div class="controles">
      @for (m of modelos; track m.nome; let n = $index) { <button class="p" [attr.aria-pressed]="i() === n" (click)="i.set(n)">{{ m.nome }}</button> }
    </div>
    <div class="pilha">
      @for (c of camadas; track c; let n = $index) {
        <div [class.meu]="n < modelos[i()].meus"><span>{{ c }}</span><b>{{ n < modelos[i()].meus ? 'você' : 'provedor' }}</b></div>
      }
    </div>
    <div class="msg"><p>{{ modelos[i()].frase }}</p></div>
  `,
  styles: `
    .pilha div { display: flex; justify-content: space-between; padding: 4px 12px; margin: 3px 0; border-radius: 8px; background: var(--sup2); border: 1px solid var(--linha); font-size: 0.9rem; transition: background .25s; }
    .pilha div.meu { background: var(--prim-fraco); border-color: var(--acc); }
  `,
})
export class LabCamadas {
  readonly camadas = ['Aplicação', 'Dados', 'Ambiente de execução', 'Middleware', 'Sistema operacional', 'Virtualização', 'Servidores', 'Armazenamento', 'Rede'];
  readonly modelos = [
    { nome: 'No seu prédio', meus: 9, frase: 'On-premises: tudo é seu.' },
    { nome: 'IaaS', meus: 5, frase: 'Do sistema operacional para cima é seu.' },
    { nome: 'PaaS', meus: 2, frase: 'Só a aplicação e os dados. O sistema operacional é do provedor.' },
    { nome: 'SaaS', meus: 0, frase: 'O provedor opera tudo; você usa e configura acessos.' },
  ];
  readonly i = signal(1);
}

@Component({
  selector: 'lab-cap',
  template: `
    <div class="nos">
      <div class="palco"><b>Nó A</b><br />preço: R$ {{ a() }}</div>
      <button class="p" (click)="partir()" [attr.aria-pressed]="partida()">{{ partida() ? '✂️ rede partida' : '🔗 rede ok' }}</button>
      <div class="palco"><b>Nó B</b><br />preço: R$ {{ b() }}</div>
    </div>
    <div class="controles">
      <button class="p" (click)="mudar()">Atualizar preço no nó A</button>
      <button class="p" (click)="ler('CP')">Ler em B (sistema CP)</button>
      <button class="p" (click)="ler('AP')">Ler em B (sistema AP)</button>
    </div>
    @if (fala()) { <div class="msg entra"><p>{{ fala() }}</p></div> }
  `,
  styles: `.nos { display: grid; grid-template-columns: 1fr auto 1fr; gap: 8px; align-items: center; text-align: center; }`,
})
export class LabCap {
  readonly a = signal(100);
  readonly b = signal(100);
  readonly partida = signal(false);
  readonly fala = signal('');
  partir() {
    this.partida.update((v) => !v);
    if (!this.partida()) this.b.set(this.a());
    this.fala.set(this.partida() ? 'Os nós não se falam. Agora atualize o preço e leia em B.' : 'Rede de volta: B recebeu o preço atual.');
  }
  mudar() {
    this.a.update((v) => v - 10);
    if (!this.partida()) this.b.set(this.a());
    this.fala.set(this.partida() ? 'Só o A mudou.' : 'Com a rede boa, os dois mudam: tem C e A.');
  }
  ler(m: 'CP' | 'AP') {
    if (!this.partida() || this.a() === this.b()) this.fala.set(`B responde R$ ${this.b()}, atualizado.`);
    else this.fala.set(m === 'CP' ? 'CP: B recusa ou espera. Escolheu CONSISTÊNCIA e perdeu disponibilidade.' : `AP: B responde R$ ${this.b()}, desatualizado. Escolheu DISPONIBILIDADE e perdeu consistência.`);
  }
}

@Component({
  selector: 'lab-pipeline',
  template: `
    <div class="controles">
      <button class="p" [attr.aria-pressed]="!auto()" (click)="modo(false)">Entrega contínua</button>
      <button class="p" [attr.aria-pressed]="auto()" (click)="modo(true)">Implantação contínua</button>
    </div>
    <ol class="trem">
      @for (e of etapas; track e; let n = $index) { <li [class.foi]="n <= i()">{{ e }}</li> }
    </ol>
    <div class="controles">
      @if (parado()) {
        <button class="p prim" (click)="i.set(5)">👤 Aprovar publicação</button>
      } @else {
        <button class="p prim" (click)="avancar()">{{ i() === 5 ? '↺ Novo commit' : i() < 0 ? 'Fazer commit' : 'Avançar' }}</button>
      }
    </div>
    <div class="msg"><p>{{ fala() }}</p></div>
  `,
  styles: `
    .trem { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 0; }
    .trem li { border: 2px solid var(--linha); border-radius: 10px; padding: 8px 4px; text-align: center; font-size: 0.85rem; font-weight: 700; transition: background .25s; }
    .trem li.foi { background: var(--ok-bg); border-color: var(--ok-linha); }
  `,
})
export class LabPipeline {
  readonly etapas = ['Commit', 'Build', 'Testes', 'Pacote', 'Homologação', 'Produção'];
  readonly i = signal(-1);
  readonly auto = signal(false);
  readonly parado = computed(() => !this.auto() && this.i() === 4);
  readonly fala = computed(() =>
    this.i() === 5 ? (this.auto() ? 'Foi para produção sozinho: implantação contínua.' : 'Alguém decidiu publicar: entrega contínua.') : this.parado() ? 'Pronto para produção, esperando um HUMANO.' : this.i() >= 0 ? 'Integração contínua: cada commit é montado e testado.' : 'O robô faz o caminho a cada commit.',
  );
  avancar() {
    this.i.update((n) => (n === 5 ? -1 : n + 1));
  }
  modo(a: boolean) {
    this.auto.set(a);
    this.i.set(-1);
  }
}

@Component({
  selector: 'lab-implantar',
  template: `
    <div class="controles">
      @for (e of estrategias; track e.nome; let n = $index) { <button class="p" [attr.aria-pressed]="i() === n" (click)="escolher(n)">{{ e.nome }}</button> }
    </div>
    <div class="servidores">
      @for (s of quadro(); track $index) { <span [class]="s">{{ s === 'fora' ? '⛔' : s === 'v2' ? 'v2' : s === 'sombra' ? '👻' : 'v1' }}</span> }
    </div>
    <div class="controles"><button class="p prim" (click)="passo.set((passo() + 1) % estrategias[i()].quadros.length)">{{ passo() + 1 < estrategias[i()].quadros.length ? 'Próximo momento →' : '↺ De novo' }}</button></div>
    <div class="msg"><p><b>Momento {{ passo() + 1 }}.</b> {{ estrategias[i()].frase }}</p></div>
  `,
  styles: `
    .servidores { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
    span { border-radius: 10px; text-align: center; padding: 10px 0; font-weight: 800; background: var(--sup2); border: 2px solid var(--linha); transition: background .3s; }
    .v2 { background: var(--ok-bg); border-color: var(--ok-linha); }
    .fora { background: var(--ruim-bg); border-color: var(--ruim-linha); }
    .sombra { border-style: dashed; }
  `,
})
export class LabImplantar {
  private readonly q = (s: string) => s.split(' ').map((x) => ({ a: 'v1', b: 'v2', x: 'fora', s: 'sombra' })[x]!);
  readonly estrategias = [
    { nome: 'Recreate', quadros: ['a a a a a', 'x x x x x', 'b b b b b'].map(this.q), frase: 'Derruba tudo e sobe a nova: há um buraco no atendimento.' },
    { nome: 'Rolling', quadros: ['a a a a a', 'b a a a a', 'b b b a a', 'b b b b b'].map(this.q), frase: 'Troca em lotes; as duas versões convivem.' },
    { nome: 'Blue-green', quadros: ['a a a a a', 'b b b b b'].map(this.q), frase: 'Um ambiente gêmeo já pronto; o tráfego vira de uma vez e volta rápido se precisar (custa o dobro).' },
    { nome: 'Canary', quadros: ['a a a a a', 'b a a a a', 'b b a a a', 'b b b b b'].map(this.q), frase: 'Poucos usuários testam primeiro; se der certo, amplia.' },
    { nome: 'Shadow', quadros: ['a a a a a', 'a a a s s', 'b b b b b'].map(this.q), frase: 'A nova recebe cópia do tráfego (👻) sem responder a ninguém.' },
  ];
  readonly i = signal(0);
  readonly passo = signal(0);
  readonly quadro = computed(() => this.estrategias[this.i()].quadros[this.passo()]);
  escolher(n: number) {
    this.i.set(n);
    this.passo.set(0);
  }
}

@Component({
  selector: 'lab-k8s',
  template: `
    <label class="faixa">Estado desejado (réplicas) <output>{{ desejado() }}</output>
      <input type="range" min="1" max="6" [value]="desejado()" (input)="querer(+$any($event.target).value)" />
    </label>
    <div class="pods">
      @for (p of pods(); track p) { <button (click)="matar(p)" class="entra">🫛 Pod {{ p }}<small>derrubar 💥</small></button> }
    </div>
    <div class="msg" role="status"><p>{{ fala() }}</p></div>
  `,
  styles: `
    .pods { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 8px 0; min-height: 120px; align-content: start; }
    .pods button { flex-direction: column; gap: 0; min-height: 56px; }
    .pods small { font-weight: 400; font-size: 0.72rem; }
  `,
})
export class LabK8s {
  private proximo = 4;
  private espera?: ReturnType<typeof setTimeout>;
  readonly desejado = signal(3);
  readonly pods = signal([1, 2, 3]);
  readonly fala = signal('Você declara quantos quer; o Kubernetes cuida para ter isso.');
  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.espera));
  }
  querer(n: number) {
    this.desejado.set(n);
    this.pods.update((l) => l.slice(0, n));
    this.completar('Novo estado desejado');
  }
  matar(p: number) {
    this.pods.update((l) => l.filter((x) => x !== p));
    this.fala.set(`Pod ${p} caiu. Desejado: ${this.desejado()}, atual: ${this.pods().length}…`);
    clearTimeout(this.espera);
    this.espera = setTimeout(() => this.completar('O ReplicaSet repôs'), 900);
  }
  private completar(motivo: string) {
    this.pods.update((l) => {
      const n = [...l];
      while (n.length < this.desejado()) n.push(this.proximo++);
      return n;
    });
    this.fala.set(`${motivo}: ${this.desejado()} Pods de pé.`);
  }
}
