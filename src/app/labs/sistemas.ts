import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'lab-derrubar',
  template: `
    <div class="controles">
      @for (t of tipos; track t) { <button class="p" [attr.aria-pressed]="tipo() === t" (click)="trocar(t)">{{ t }}</button> }
    </div>
    <div class="palco">
      <div class="caixas" [class.junto]="tipo() === 'Monolito'">
        @for (s of pecas(); track s) {
          <button [class.fora]="caiu(s)" (click)="derrubada.set(s)">{{ caiu(s) ? '💥' : '✅' }} {{ s }}</button>
        }
      </div>
      <p class="mini suave" style="margin:8px 0 0">{{ bancos() }}</p>
    </div>
    <p class="mini suave">Toque numa peça para derrubá-la.</p>
    @if (derrubada(); as d) {
      <div class="msg entra" [class.ruim]="tipo() === 'Monolito'" [class.ok]="tipo() !== 'Monolito'"><p>{{ efeito() }}</p></div>
    }
  `,
  styles: `
    .caixas { display: flex; flex-wrap: wrap; gap: 10px; }
    .caixas button { flex: 1 1 120px; }
    .caixas.junto { border: 3px solid var(--acc); border-radius: 14px; padding: 8px; gap: 0; }
    .caixas.junto button { border-radius: 0; }
    .fora { background: var(--ruim-bg); border-color: var(--ruim-linha); }
  `,
})
export class LabDerrubar {
  readonly tipos = ['Monolito', 'SOA', 'Microsserviços'];
  readonly tipo = signal('Monolito');
  readonly derrubada = signal<string | null>(null);
  readonly pecas = computed(() =>
    this.tipo() === 'Microsserviços' ? ['Login', 'Emissão', 'Consulta', 'Pagamento', 'Relatório', 'Download'] : this.tipo() === 'SOA' ? ['Autenticação', 'Fiscalização', 'Arrecadação'] : ['Login', 'Emissão', 'Download'],
  );
  readonly bancos = computed(() =>
    this.tipo() === 'Microsserviços' ? '🛢 cada serviço com seu banco · conversam por API ou mensagens' : this.tipo() === 'SOA' ? '🚌 barramento (ESB) ligando serviços grandes, que costumam dividir bancos' : '🛢 um código, implantado de uma vez',
  );
  readonly efeito = computed(() =>
    this.tipo() === 'Monolito' ? 'Caiu uma parte, caiu o bloco inteiro: tudo roda junto.' : `Só "${this.derrubada()}" parou. O resto continua atendendo, e o contêiner pode ser substituído.`,
  );
  caiu(s: string) {
    return this.derrubada() !== null && (this.tipo() === 'Monolito' || this.derrubada() === s);
  }
  trocar(t: string) {
    this.tipo.set(t);
    this.derrubada.set(null);
  }
}

@Component({
  selector: 'lab-rest',
  template: `
    <div class="controles">
      @for (v of verbos; track v) { <button class="p" [attr.aria-pressed]="verbo() === v" (click)="enviar(v)">{{ v }}</button> }
    </div>
    <label class="mini"><input type="checkbox" [checked]="token()" (change)="token.set(!token())" /> mandar o token neste pedido</label>
    <pre class="palco"><code>→ {{ verbo() }} {{ verbo() === 'POST' ? '/notas' : '/notas/7' }}{{ token() ? '  (com token)' : '' }}
← {{ resposta() }}</code></pre>
    <p class="mini"><b>No servidor:</b> nota 7 = {{ nota() ? 'valor ' + nota()!.valor + ', ' + (nota()!.status ?? 'sem status') : 'não existe' }}</p>
    <div class="controles"><button class="p liso" (click)="zerar()">↺ Restaurar</button></div>
  `,
  styles: `pre { white-space: pre-wrap; font-size: 0.85rem; } pre code { background: none; border: 0; padding: 0; }`,
})
export class LabRest {
  readonly verbos = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
  readonly verbo = signal('GET');
  readonly token = signal(true);
  readonly nota = signal<{ valor: number; status?: string } | null>({ valor: 100, status: 'emitida' });
  readonly resposta = signal('(toque num verbo)');
  enviar(v: string) {
    this.verbo.set(v);
    if (!this.token()) {
      this.resposta.set('401 Não autorizado. O servidor não lembra do pedido anterior: cada pedido se identifica (stateless).');
      return;
    }
    const n = this.nota();
    if (v === 'POST') this.resposta.set('201 Criada a nota 8. POST cria sob a coleção /notas.');
    else if (!n && v !== 'PUT') this.resposta.set('404 Não encontrada.');
    else if (v === 'GET') this.resposta.set(`200 OK ${JSON.stringify(n)}  (só leu)`);
    else if (v === 'PUT') {
      this.nota.set({ valor: 250 });
      this.resposta.set('200 OK. PUT trocou o recurso INTEIRO: repare que o status sumiu, porque não foi enviado.');
    } else if (v === 'PATCH') {
      this.nota.set({ ...n!, valor: 250 });
      this.resposta.set('200 OK. PATCH mudou só o valor.');
    } else {
      this.nota.set(null);
      this.resposta.set('204 Removida.');
    }
  }
  zerar() {
    this.nota.set({ valor: 100, status: 'emitida' });
    this.resposta.set('(toque num verbo)');
  }
}

@Component({
  selector: 'lab-git',
  template: `
    <div class="palco">
      <svg viewBox="0 0 360 130" role="img" [attr.aria-label]="'Grafo de commits, você está em ' + head()">
        @for (c of commits(); track c.id) {
          @for (p of c.pais; track p) { <line [attr.x1]="x(p)" [attr.y1]="y(p)" [attr.x2]="x(c.id)" [attr.y2]="y(c.id)" stroke="var(--cinza)" stroke-width="3" /> }
        }
        @for (c of commits(); track c.id) {
          <circle [attr.cx]="x(c.id)" [attr.cy]="y(c.id)" r="13" [attr.fill]="c.linha ? 'var(--g2)' : 'var(--g3)'" />
          <text [attr.x]="x(c.id)" [attr.y]="y(c.id) + 4" text-anchor="middle" font-size="11" fill="#fff">C{{ c.id }}</text>
        }
        @for (b of ponteiros(); track b.nome) {
          <text [attr.x]="x(b.em)" [attr.y]="y(b.em) + (b.linha ? 32 : -22)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--tinta)">{{ b.nome }}{{ head() === b.nome ? ' ← HEAD' : '' }}</text>
        }
      </svg>
    </div>
    <div class="controles">
      <button class="p" (click)="commit()" [disabled]="commits().length >= 7">git commit</button>
      <button class="p" (click)="branch()" [disabled]="novo() !== null">git branch novoBotao</button>
      <button class="p" (click)="checkout()" [disabled]="novo() === null">git checkout {{ head() === 'main' ? 'novoBotao' : 'main' }}</button>
      <button class="p" (click)="merge()" [disabled]="novo() === null || head() !== 'main'">git merge novoBotao</button>
      <button class="p liso" (click)="zerar()">↺</button>
    </div>
    <div class="msg"><p>{{ fala() }}</p></div>
  `,
})
export class LabGit {
  readonly commits = signal([{ id: 1, linha: 0, pais: [] as number[] }]);
  readonly main = signal(1);
  readonly novo = signal<number | null>(null);
  readonly head = signal('main');
  readonly fala = signal('Um commit, e o branch main apontando para ele.');
  readonly ponteiros = computed(() => {
    const l = [{ nome: 'main', em: this.main(), linha: 0 }];
    const n = this.novo();
    if (n !== null) l.push({ nome: 'novoBotao', em: n, linha: 1 });
    return l;
  });
  x(id: number) {
    return 46 + (id - 1) * 44;
  }
  y(id: number) {
    return this.commits().find((c) => c.id === id)?.linha ? 88 : 42;
  }
  commit() {
    const id = this.commits().length + 1;
    const emMain = this.head() === 'main';
    const pai = emMain ? this.main() : this.novo()!;
    this.commits.update((l) => [...l, { id, linha: emMain ? 0 : 1, pais: [pai] }]);
    emMain ? this.main.set(id) : this.novo.set(id);
    this.fala.set(`Novo commit C${id}: só o ponteiro ${this.head()} andou.`);
  }
  branch() {
    this.novo.set(this.main());
    this.fala.set('Criar branch NÃO copia o projeto: só cria um ponteiro no mesmo commit. O HEAD continua em main.');
  }
  checkout() {
    this.head.set(this.head() === 'main' ? 'novoBotao' : 'main');
    this.fala.set(`HEAD agora está em ${this.head()}. O próximo commit cai nesta linha.`);
  }
  merge() {
    const n = this.novo()!;
    if (n === this.main()) {
      this.fala.set('Nada a integrar: os dois apontam para o mesmo commit. Faça um commit no novoBotao.');
      return;
    }
    const id = this.commits().length + 1;
    this.commits.update((l) => [...l, { id, linha: 0, pais: [this.main(), n] }]);
    this.main.set(id);
    this.fala.set('Merge: o trabalho do novoBotao entrou no branch atual (main).');
  }
  zerar() {
    this.commits.set([{ id: 1, linha: 0, pais: [] }]);
    this.main.set(1);
    this.novo.set(null);
    this.head.set('main');
    this.fala.set('Um commit, e o branch main apontando para ele.');
  }
}

@Component({
  selector: 'lab-jwt',
  template: `
    <label class="mini">Perfil escrito no conteúdo:
      <select (change)="perfil.set($any($event.target).value)">
        <option value="auditor" [selected]="perfil() === 'auditor'">auditor (o original)</option>
        <option value="admin" [selected]="perfil() === 'admin'">admin (adulterado)</option>
      </select>
    </label>
    <p class="token"><span class="h">eyJhbGciOiJIUzI1NiJ9</span>.<span class="p">{{ perfil() === 'auditor' ? 'eyJzdWIiOiJNYXJpYSIsInBlcmZpbCI6ImF1ZGl0b3IifQ' : 'eyJzdWIiOiJNYXJpYSIsInBlcmZpbCI6ImFkbWluIn0' }}</span>.<span class="s">Zk3pQ9vN2sLx8aTq</span></p>
    <div class="duas">
      <div class="palco h"><b>Header</b><br /><code>alg: HS256</code></div>
      <div class="palco p"><b>Payload (qualquer um lê)</b><br /><code>sub: Maria, perfil: {{ perfil() }}</code></div>
    </div>
    <div class="msg entra" [class.ok]="perfil() === 'auditor'" [class.ruim]="perfil() !== 'auditor'">
      <p>{{ perfil() === 'auditor' ? '✔ A assinatura confere. O servidor aceita sem guardar sessão.' : '✖ A assinatura não confere com o novo conteúdo. O servidor recusa.' }}</p>
    </div>
    <p class="mini suave">Valores ilustrativos.</p>
  `,
  styles: `
    .token { font: 0.8rem ui-monospace, Menlo, monospace; overflow-wrap: anywhere; }
    .token .h { color: var(--g5); } .token .p { color: var(--g1); } .token .s { color: var(--g2); }
    .duas { margin-bottom: 8px; }
    .duas .h { border-color: var(--g5); } .duas .p { border-color: var(--g1); }
    select { font: inherit; padding: 6px; border-radius: 8px; }
  `,
})
export class LabJwt {
  readonly perfil = signal('auditor');
}
