import { Component, computed, signal } from '@angular/core';
import { Caso, Classificar, ESTILO, Etapa, MODELO, PASSOS, Passos } from './comuns';

/** simulações das aulas de reforço (conteúdo que não foi dado em aula) */

@Component({
  selector: 'lab-firewall',
  template: `
    <div class="controles">
      <button class="p" [attr.aria-pressed]="fw()" (click)="fw.set(!fw())">🧱 Firewall {{ fw() ? 'ligado' : 'desligado' }}</button>
      <button class="p" [attr.aria-pressed]="waf()" (click)="waf.set(!waf())">🔎 WAF {{ waf() ? 'ligado' : 'desligado' }}</button>
    </div>
    <div class="palco">
      @for (p of pacotes; track p.texto) {
        <div class="pac" [class.passou]="!barrou(p)" [class.ataque]="p.ataque">
          <span>{{ p.ataque ? '😈' : '🙂' }} {{ p.texto }}</span>
          <b>{{ barrou(p) ? '⛔ ' + barrou(p) : '➡️ passou' }}</b>
        </div>
      }
    </div>
    <div class="msg" [class.ok]="!vazou()" [class.ruim]="vazou()"><p>{{ vazou() ? vazou() + ' ataque(s) chegaram ao servidor.' : 'Nenhum ataque chegou, e o cidadão continua entrando.' }}</p></div>
  `,
  styles: `
    .pac { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; padding: 8px 4px; border-bottom: 1px solid var(--linha); font-size: 0.9rem; }
    .pac.ataque.passou b { color: var(--ruim); }
  `,
})
export class LabFirewall {
  readonly fw = signal(false);
  readonly waf = signal(false);
  readonly pacotes = [
    { texto: 'Contribuinte abre o portal (porta 443)', ataque: false, porta: false, conteudo: false },
    { texto: 'Alguém de fora tenta a área remota (porta 3389)', ataque: true, porta: true, conteudo: false },
    { texto: 'Estranho tenta o banco de dados (porta 5432)', ataque: true, porta: true, conteudo: false },
    { texto: 'Injeção de SQL na busca (porta 443)', ataque: true, porta: false, conteudo: true },
    { texto: 'Script malicioso num campo (porta 443)', ataque: true, porta: false, conteudo: true },
  ];
  barrou(p: { porta: boolean; conteudo: boolean }) {
    if (this.fw() && p.porta) return 'firewall';
    if (this.waf() && p.conteudo) return 'WAF';
    return '';
  }
  vazou() {
    return this.pacotes.filter((p) => p.ataque && !this.barrou(p)).length;
  }
}

@Component({ selector: 'lab-dns', template: PASSOS, styles: ESTILO })
export class LabDns extends Passos {
  readonly atores = [
    { icone: '💻', nome: 'Seu navegador' },
    { icone: '🔁', nome: 'Resolvedor' },
    { icone: '🌍', nome: 'Raiz' },
    { icone: '🇧🇷', nome: '.br' },
    { icone: '📖', nome: 'Autoritativo' },
  ];
  readonly etapas: Etapa[] = [
    { titulo: 'Qual é o IP?', texto: 'Você digita o endereço da SEFAZ. O computador pergunta ao resolvedor (do provedor ou da rede).', quem: [0, 1] },
    { titulo: 'Pergunta à raiz', texto: 'Se não está em cache, o resolvedor pergunta à raiz, que aponta quem cuida do .br.', quem: [1, 2] },
    { titulo: 'Pergunta ao .br', texto: 'O servidor do .br aponta o servidor de nomes do domínio (registro NS).', quem: [1, 3] },
    { titulo: 'Pergunta ao autoritativo', texto: 'Ele é o dono da informação e responde com o endereço (registro A ou AAAA).', quem: [1, 4] },
    { titulo: 'Resposta e cache', texto: 'O resolvedor entrega o IP e guarda a resposta por um tempo (TTL). A próxima consulta é direta.', quem: [0, 1] },
  ];
}

@Component({ selector: 'lab-qual-ataque', template: MODELO })
export class LabQualAtaque extends Classificar {
  readonly opcoes = ['Phishing', 'Ransomware', 'DDoS', 'Worm', 'Man-in-the-middle', 'Engenharia social'];
  readonly casos: Caso[] = [
    { texto: 'E-mail com logotipo da SEFAZ pede que o servidor "revalide a senha" num link.', certa: 'Phishing', porque: 'Isca por mensagem.' },
    { texto: 'Os arquivos aparecem cifrados, com um pedido de pagamento na tela.', certa: 'Ransomware', porque: 'Cifra e cobra.' },
    { texto: 'Milhares de máquinas acessam o portal ao mesmo tempo até ele parar.', certa: 'DDoS', porque: 'Ataque à disponibilidade, de muitas origens.' },
    { texto: 'Um programa passa de computador em computador sem ninguém clicar em nada.', certa: 'Worm', porque: 'Propaga-se sozinho.' },
    { texto: 'Numa rede sem fio aberta, alguém se põe entre o notebook e o servidor e lê o tráfego.', certa: 'Man-in-the-middle', porque: 'Intercepta pelo meio.' },
    { texto: 'Alguém telefona dizendo ser do suporte e convence o servidor a ditar o código recebido.', certa: 'Engenharia social', porque: 'Engana a pessoa.' },
  ];
}

@Component({
  selector: 'lab-injecao',
  template: `
    <div class="controles">
      <button class="p" [attr.aria-pressed]="texto() === normal" (click)="texto.set(normal)">Digitar um CPF</button>
      <button class="p" [attr.aria-pressed]="texto() === malicioso" (click)="texto.set(malicioso)">Digitar o truque</button>
      <label class="mini"><input type="checkbox" [checked]="parametro()" (change)="parametro.set(!parametro())" /> consulta parametrizada</label>
    </div>
    <p class="mini"><b>Campo de busca:</b> <code>{{ texto() }}</code></p>
    <pre class="palco"><code>{{ sql() }}</code></pre>
    <div class="msg" [class.ruim]="invadiu()" [class.ok]="!invadiu()"><p>{{ resultado() }}</p></div>
  `,
  styles: `pre { white-space: pre-wrap; font-size: 0.85rem; } pre code { background: none; border: 0; padding: 0; }`,
})
export class LabInjecao {
  readonly normal = '111.222.333-44';
  readonly malicioso = "x' OR '1'='1";
  readonly texto = signal(this.normal);
  readonly parametro = signal(false);
  readonly invadiu = computed(() => !this.parametro() && this.texto() === this.malicioso);
  readonly sql = computed(() =>
    this.parametro()
      ? `SELECT * FROM debito\nWHERE cpf = ?\n-- ? recebe, como DADO: ${this.texto()}`
      : `SELECT * FROM debito\nWHERE cpf = '${this.texto()}'`,
  );
  readonly resultado = computed(() => {
    if (this.invadiu()) return "Vazou: '1'='1' é sempre verdade, então vieram os débitos de TODOS.";
    if (this.texto() === this.malicioso) return 'Nada encontrado: o truque foi tratado como um texto qualquer.';
    return 'Vieram só os débitos desse CPF.';
  });
}

@Component({
  selector: 'lab-zerotrust',
  template: `
    <div class="controles">
      @for (m of modelos; track m) { <button class="p" [attr.aria-pressed]="modelo() === m" (click)="trocar(m)">{{ m }}</button> }
      <button class="p prim" (click)="invadido.set(true)">😈 Invadir o notebook</button>
    </div>
    <div class="palco caixas">
      @for (s of sistemas; track s; let n = $index) {
        <div [class.pego]="pego(n)">{{ pego(n) ? '🔓' : '🔒' }} {{ s }}</div>
      }
    </div>
    <div class="msg" [class.ruim]="invadido() && modelo() === 'Perímetro'" [class.ok]="invadido() && modelo() === 'Zero trust'"><p>{{ efeito() }}</p></div>
  `,
  styles: `
    .caixas { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; }
    .caixas div { border: 2px solid var(--linha); border-radius: 11px; padding: 10px; font-weight: 700; font-size: 0.9rem; }
    .caixas .pego { background: var(--ruim-bg); border-color: var(--ruim-linha); }
  `,
})
export class LabZeroTrust {
  readonly modelos = ['Perímetro', 'Zero trust'];
  readonly modelo = signal('Perímetro');
  readonly invadido = signal(false);
  readonly sistemas = ['Notebook do servidor', 'E-mail', 'Cadastro', 'Arrecadação', 'Banco de dados', 'Backup'];
  readonly efeito = computed(() => {
    if (!this.invadido()) return 'Escolha o modelo e invada o notebook.';
    return this.modelo() === 'Perímetro'
      ? 'Uma vez dentro do muro, o invasor andou por tudo (movimento lateral).'
      : 'Ficou preso no notebook: cada porta pediu identidade, aparelho em ordem e permissão.';
  });
  pego(n: number) {
    return this.invadido() && (n === 0 || this.modelo() === 'Perímetro');
  }
  trocar(m: string) {
    this.modelo.set(m);
    this.invadido.set(false);
  }
}

@Component({
  selector: 'lab-risco',
  template: `
    <label class="faixa">Probabilidade <output>{{ p() }}</output><input type="range" min="1" max="5" [value]="p()" (input)="p.set(+$any($event.target).value)" /></label>
    <label class="faixa">Impacto <output>{{ i() }}</output><input type="range" min="1" max="5" [value]="i()" (input)="i.set(+$any($event.target).value)" /></label>
    <div class="matriz" aria-hidden="true">
      @for (l of linhas; track l) {
        @for (c of colunas; track c) { <i [class]="nivel(l * c).cor" [class.aqui]="l === p() && c === i()"></i> }
      }
    </div>
    <div class="msg" [class.ruim]="nivel(p() * i()).cor === 'alto'" [class.aviso]="nivel(p() * i()).cor === 'medio'" [class.ok]="nivel(p() * i()).cor === 'baixo'">
      <p><strong>{{ p() }} × {{ i() }} = {{ p() * i() }}: risco {{ nivel(p() * i()).nome }}.</strong> {{ nivel(p() * i()).acao }}</p>
    </div>
    <p class="mini suave">Linhas: probabilidade (de cima para baixo, 5 a 1). Colunas: impacto. Os cortes são um exemplo; cada órgão define os seus.</p>
  `,
  styles: `
    .matriz { display: grid; grid-template-columns: repeat(5, 1fr); gap: 3px; margin: 8px 0; }
    .matriz i { height: 30px; border-radius: 6px; border: 3px solid transparent; }
    .matriz .baixo { background: var(--ok-linha); } .matriz .medio { background: var(--aviso-linha); } .matriz .alto { background: var(--ruim-linha); }
    .matriz .aqui { border-color: var(--tinta); }
  `,
})
export class LabRisco {
  readonly p = signal(3);
  readonly i = signal(4);
  readonly linhas = [5, 4, 3, 2, 1];
  readonly colunas = [1, 2, 3, 4, 5];
  nivel(v: number) {
    if (v >= 12) return { cor: 'alto', nome: 'alto', acao: 'Tratar já: mitigar, transferir ou até evitar a atividade.' };
    if (v >= 5) return { cor: 'medio', nome: 'médio', acao: 'Planejar o tratamento e acompanhar.' };
    return { cor: 'baixo', nome: 'baixo', acao: 'Pode ser aceito, com monitoramento.' };
  }
}

@Component({
  selector: 'lab-chaves',
  template: `
    <p class="mini"><b>Ana (auditora)</b> manda um parecer para <b>Beto (contribuinte)</b>.</p>
    <div class="controles">
      @for (o of objetivos; track o) { <button class="p" [attr.aria-pressed]="objetivo() === o" (click)="trocar(o)">{{ o }}</button> }
    </div>
    <p class="mini">Com qual chave Ana opera?</p>
    <div class="controles">
      @for (c of chaves; track c) { <button class="p" [attr.aria-pressed]="chave() === c" (click)="chave.set(c)">{{ c }}</button> }
    </div>
    @if (chave(); as c) {
      <div class="msg entra" [class.ok]="certa()" [class.ruim]="!certa()"><p>{{ explica() }}</p></div>
    }
  `,
})
export class LabChaves {
  readonly objetivos = ['Sigilo (só Beto lê)', 'Assinatura (provar que foi Ana)'];
  readonly chaves = ['Pública de Ana', 'Privada de Ana', 'Pública de Beto', 'Privada de Beto'];
  readonly objetivo = signal(this.objetivos[0]);
  readonly chave = signal<string | null>(null);
  readonly sigilo = computed(() => this.objetivo() === this.objetivos[0]);
  readonly certa = computed(() => this.chave() === (this.sigilo() ? 'Pública de Beto' : 'Privada de Ana'));
  readonly explica = computed(() => {
    const c = this.chave();
    if (c === 'Privada de Beto') return 'Impossível: só Beto tem a chave privada dele.';
    if (this.sigilo()) {
      if (c === 'Pública de Beto') return '🔒 Isso! Só a chave privada de Beto abre.';
      if (c === 'Privada de Ana') return 'Qualquer pessoa tem a pública de Ana para abrir: não há sigilo nenhum.';
      return 'Só Ana conseguiria abrir: Beto não lê.';
    }
    if (c === 'Privada de Ana') return '✍️ Isso! Qualquer um confere com a pública dela, e só ela poderia ter assinado.';
    return 'Chave pública qualquer um tem: não prova que foi Ana.';
  });
  trocar(o: string) {
    this.objetivo.set(o);
    this.chave.set(null);
  }
}

@Component({
  selector: 'lab-hash',
  template: `
    <p class="mini"><b>Original:</b> <code>{{ original }}</code></p>
    <p class="mini suave">hash: <code>{{ resumo(hOriginal()) }}</code></p>
    <label class="mini">Cópia (mude um só caractere):<input type="text" [value]="copia()" (input)="mudar($any($event.target).value)" /></label>
    <p class="mini suave">hash: <code>{{ resumo(hCopia()) }}</code></p>
    <div class="msg" [class.ok]="copia() === original" [class.ruim]="copia() !== original"><p>{{ copia() === original ? '✔ Hashes iguais: cópia íntegra.' : '✖ O hash mudou por inteiro: alguém alterou a cópia.' }}</p></div>
  `,
  styles: `input { display: block; width: 100%; font: inherit; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--linha); background: var(--sup); color: var(--tinta); } code { overflow-wrap: anywhere; }`,
})
export class LabHash {
  readonly original = 'Debito 7: R$ 9.500,00';
  readonly copia = signal(this.original);
  readonly hOriginal = signal('');
  readonly hCopia = signal('');
  constructor() {
    this.calcular(this.original).then((h) => {
      this.hOriginal.set(h);
      this.hCopia.set(h);
    });
  }
  mudar(v: string) {
    this.copia.set(v);
    this.calcular(v).then((h) => this.copia() === v && this.hCopia.set(h));
  }
  resumo(h: string) {
    return h ? h.slice(0, 32) + '…' : 'calculando';
  }
  private async calcular(t: string) {
    if (!crypto.subtle) return '(abra o site por https para calcular)';
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
}

@Component({
  selector: 'lab-apagar',
  template: `
    <div class="palco blocos">
      @for (b of blocos(); track $index) { <div [class.livre]="!indice()">{{ b }}</div> }
    </div>
    <p class="mini"><b>Lista de arquivos:</b> {{ indice() ? 'planilha.xlsx' : '(vazia)' }}</p>
    <div class="controles">
      <button class="p" (click)="apagar()">🗑 Apagar</button>
      <button class="p" (click)="recuperar()">🔍 Tentar recuperar</button>
      <button class="p" (click)="sobrescrever()">🧽 Sobrescrever</button>
      <button class="p liso" (click)="zerar()">↺</button>
    </div>
    <div class="msg" [class.ok]="tom() === 'ok'" [class.ruim]="tom() === 'ruim'"><p>{{ aviso() }}</p></div>
  `,
  styles: `
    .blocos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; text-align: center; font-family: ui-monospace, Menlo, monospace; }
    .blocos div { border: 2px solid var(--linha); border-radius: 8px; padding: 8px 2px; font-size: 0.85rem; }
    .blocos .livre { border-style: dashed; opacity: 0.7; }
  `,
})
export class LabApagar {
  private readonly dados = ['CPF', '111', '222', '333', 'R$', '9.500', 'Maria', 'Silva'];
  readonly blocos = signal(this.dados);
  readonly indice = signal(true);
  readonly aviso = signal('Um arquivo está no disco. Apague e tente recuperar.');
  readonly tom = signal('');
  apagar() {
    this.indice.set(false);
    this.dizer('Sumiu da lista, mas os blocos continuam lá, só marcados como livres.', '');
  }
  recuperar() {
    if (this.blocos()[0] === '000') return this.dizer('Nada a recuperar: os blocos foram sobrescritos.', 'ok');
    if (this.indice()) return this.dizer('O arquivo ainda está lá; apague primeiro.', '');
    this.indice.set(true);
    this.dizer('Recuperado! Apagar não sanitiza.', 'ruim');
  }
  sobrescrever() {
    this.indice.set(false);
    this.blocos.set(this.dados.map(() => '000'));
    this.dizer('Blocos sobrescritos (em SSD, prefira o apagamento criptográfico ou o comando do fabricante).', 'ok');
  }
  zerar() {
    this.blocos.set(this.dados);
    this.indice.set(true);
    this.dizer('Um arquivo está no disco. Apague e tente recuperar.', '');
  }
  private dizer(t: string, tom: string) {
    this.aviso.set(t);
    this.tom.set(tom);
  }
}
