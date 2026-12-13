import { Aula } from './types';

/**
 * Reforço criado pelo Claude: pontos do edital que NÃO foram dados em aula.
 * Fica separado das aulas (área "extra") e aparece sempre marcado com ✍️.
 */
export const AULAS_REFORCO: Aula[] = [
  {
    id: 'barreiras', num: 0, area: 'extra', icone: '🧱', minutos: 8, destaque: 'Edital 5.1, 5.2 e 5.5',
    titulo: 'As barreiras: firewall, WAF, proxy e segmentação', curto: 'Firewall, WAF e proxy',
    em30s: 'Firewall filtra por endereço e porta. WAF lê o conteúdo da página (HTTP). Proxy fala em nome do cliente; proxy reverso, em nome do servidor. Segmentar impede o invasor de passear.',
    passos: [
      {
        tipo: 'texto', titulo: 'Quem olha o quê',
        html: `<div class="caixa analogia"><b>O prédio da SEFAZ</b><p>O <b>firewall</b> é o porteiro que olha o envelope: de onde vem, para qual sala. O <b>WAF</b> abre a carta e lê o que está escrito. O porteiro sozinho deixa passar uma carta maliciosa com o envelope certo.</p></div>
<div class="grade">
<div><b>Filtro de pacotes</b>regras por IP, porta e protocolo, pacote por pacote, sem memória (stateless)</div>
<div><b>Firewall stateful</b>lembra das conexões abertas e só aceita a resposta de quem foi chamado</div>
<div><b>NGFW (próxima geração)</b>reconhece a aplicação e o usuário e traz prevenção de intrusão</div>
<div><b>WAF</b>camada de aplicação: barra SQL injection, XSS e outros ataques em HTTP/HTTPS</div>
<div><b>IDS</b>detecta e <b>avisa</b></div>
<div><b>IPS</b>fica no caminho e <b>bloqueia</b></div>
</div>`,
      },
      { tipo: 'lab', lab: 'firewall' },
      {
        tipo: 'texto', titulo: 'Proxy, proxy reverso e zonas',
        html: `<ul class="fluxo"><li><b>Proxy</b><br />usuário → proxy → internet. Esconde o <b>cliente</b>, filtra sites, faz cache</li><li><b>Proxy reverso</b><br />internet → proxy → servidor. Esconde o <b>servidor</b>, divide a carga, encerra o TLS, faz cache</li></ul>
<div class="grade">
<div><b>DMZ</b>zona intermediária onde ficam os serviços expostos à internet; a rede interna fica atrás de outra barreira</div>
<div><b>Segmentação</b>divide a rede em pedaços (VLANs, sub-redes) com regras entre eles</div>
<div><b>Microssegmentação</b>regra por servidor ou carga de trabalho: controla o tráfego <b>lateral</b> (leste-oeste)</div>
</div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'Um firewall de filtro de pacotes é suficiente para barrar uma injeção de SQL enviada pela porta 443.', certo: false, porque: 'Ele vê endereço e porta, não o conteúdo. Isso é trabalho do WAF.' },
          { texto: 'O proxy reverso atua em nome dos servidores, ocultando-os dos clientes.', certo: true, porque: 'É o proxy "de frente para o servidor".' },
          { texto: 'O IDS, ao detectar um ataque, interrompe por si o tráfego.', certo: false, porque: 'IDS detecta e alerta; quem bloqueia em linha é o IPS.' },
          { texto: 'A microssegmentação limita a movimentação lateral de um invasor.', certo: true, porque: 'Cada carga de trabalho tem as próprias regras.' },
        ],
      },
      { tipo: 'resumo', itens: ['Firewall: envelope. WAF: conteúdo da carta.', 'Proxy protege o cliente; proxy reverso, o servidor.', 'IDS avisa; IPS bloqueia.', 'Segmentar = o invasor não passeia.'] },
    ],
    pegadinhas: ['WAF não substitui o firewall de rede: olham coisas diferentes.', 'IDS x IPS: detectar não é impedir.', 'Proxy (do cliente) x proxy reverso (do servidor).'],
    cartoes: [
      ['O que o WAF olha que o firewall de rede não olha?', 'O conteúdo das requisições HTTP (camada de aplicação).'],
      ['O que é DMZ?', 'Zona intermediária para os serviços expostos, separada da rede interna.'],
      ['IDS x IPS?', 'IDS detecta e alerta; IPS bloqueia.'],
      ['Proxy x proxy reverso?', 'Proxy representa o cliente; o reverso representa o servidor.'],
    ],
  },
  {
    id: 'caminhos', num: 0, area: 'extra', icone: '🧭', minutos: 6, destaque: 'Edital 5.3 e 5.4',
    titulo: 'Os caminhos: DNS, MPLS e SD-WAN', curto: 'DNS, MPLS e SD-WAN',
    em30s: 'DNS traduz nome em endereço. MPLS é a estrada da operadora, guiada por rótulos. SD-WAN é o GPS por software que escolhe o melhor link a cada momento.',
    passos: [
      {
        tipo: 'texto', titulo: 'DNS: a agenda da internet',
        html: `<p>Você digita um nome; a máquina precisa de um <b>endereço IP</b>. O DNS é um banco de dados <b>distribuído e hierárquico</b> (usa a porta 53, UDP e TCP).</p>
<div class="rola"><table><tr><th>Registro</th><th>Aponta para</th></tr>
<tr><td><code>A</code></td><td>endereço IPv4</td></tr><tr><td><code>AAAA</code></td><td>endereço IPv6</td></tr>
<tr><td><code>CNAME</code></td><td>outro nome (apelido)</td></tr><tr><td><code>MX</code></td><td>servidor de e-mail</td></tr>
<tr><td><code>NS</code></td><td>servidor de nomes do domínio</td></tr><tr><td><code>TXT</code></td><td>texto livre, muito usado em verificações</td></tr></table></div>
<div class="caixa cuidado"><b>⚠ DNSSEC</b><p>Assina as respostas: garante <b>origem e integridade</b>. <b>Não cifra</b> a consulta.</p></div>`,
      },
      { tipo: 'lab', lab: 'dns' },
      {
        tipo: 'texto', titulo: 'MPLS x SD-WAN',
        html: `<div class="caixa analogia"><b>Ligar a sede às agências fiscais</b><p><b>MPLS</b>: um corredor exclusivo contratado da operadora. <b>SD-WAN</b>: um GPS que usa todas as ruas que você tem e escolhe a melhor para cada carro.</p></div>
<div class="grade">
<div><b>MPLS</b>encaminha por <b>rótulos</b>, não pela consulta do IP em cada salto; caminhos definidos, com qualidade de serviço (QoS); contratado da operadora, mais caro; <b>não cifra</b> por si só</div>
<div><b>SD-WAN</b>rede <b>definida por software</b> sobre vários links (internet, MPLS, 4G/5G); gestão central; escolhe o caminho pela aplicação e pela condição do link; costuma cifrar os túneis</div>
</div>
<p>SD-WAN <b>não obriga</b> a abandonar o MPLS: pode usar os dois.</p>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'O registro MX indica o servidor responsável pelo e-mail do domínio.', certo: true, porque: 'MX vem de mail exchanger.' },
          { texto: 'O DNSSEC garante a confidencialidade das consultas DNS.', certo: false, porque: 'Garante autenticidade e integridade; não cifra.' },
          { texto: 'No MPLS, o encaminhamento dos pacotes se baseia em rótulos.', certo: true, porque: 'É o "label switching".' },
          { texto: 'A adoção de SD-WAN exige desativar os enlaces MPLS.', certo: false, porque: 'O SD-WAN combina vários tipos de link, inclusive MPLS.' },
        ],
      },
      { tipo: 'resumo', itens: ['A/AAAA = endereço; CNAME = apelido; MX = e-mail.', 'DNSSEC assina, não esconde.', 'MPLS = rótulos + operadora. SD-WAN = software escolhendo o link.'] },
    ],
    pegadinhas: ['DNSSEC não dá sigilo.', 'MPLS não é criptografia.', 'SD-WAN não substitui obrigatoriamente o MPLS.'],
    cartoes: [
      ['O que faz o DNS?', 'Traduz nomes em endereços IP.'],
      ['A x AAAA?', 'A: IPv4. AAAA: IPv6.'],
      ['Como o MPLS encaminha?', 'Por rótulos.'],
      ['O que o SD-WAN faz?', 'Gerencia por software vários links e escolhe o melhor caminho por aplicação.'],
    ],
  },
  {
    id: 'ataques', num: 0, area: 'extra', icone: '🎣', minutos: 10, destaque: 'Edital 6.5, 6.6, 6.8 e OWASP',
    titulo: 'O inimigo: falhas, ataques e OWASP', curto: 'Ataques e OWASP',
    em30s: 'Vulnerabilidade é a porta mal fechada; ameaça é quem pode entrar; exploit é a ferramenta. OWASP lista os riscos mais graves das aplicações web: controle de acesso quebrado está em primeiro.',
    passos: [
      {
        tipo: 'texto', titulo: 'Quatro palavras que a banca troca',
        html: `<div class="grade">
<div><b>Vulnerabilidade</b>a fraqueza (janela sem tranca)</div>
<div><b>Ameaça</b>o que pode explorar a fraqueza (o ladrão, a enchente)</div>
<div><b>Exploit</b>o código ou a técnica que explora</div>
<div><b>Risco</b>a chance de dar errado vezes o estrago</div>
</div>
<p><b>CVE</b> é o número de identificação de uma falha conhecida. <b>CVSS</b> é a nota de gravidade, de 0 a 10. <b>Zero-day</b> é a falha que ainda não tem correção. Gestão de vulnerabilidades é um ciclo: <b>identificar → priorizar → corrigir → conferir</b>.</p>`,
      },
      {
        tipo: 'texto', titulo: 'O zoológico dos ataques',
        html: `<div class="rola"><table><tr><th>Nome</th><th>Como reconhecer</th></tr>
<tr><td><b>Phishing</b> / spear / whaling</td><td>isca por mensagem / para um alvo escolhido / para a chefia</td></tr>
<tr><td><b>Vírus</b></td><td>precisa de um arquivo hospedeiro e de alguém que o execute</td></tr>
<tr><td><b>Worm</b></td><td>espalha-se <b>sozinho</b> pela rede</td></tr>
<tr><td><b>Trojan</b></td><td>parece útil e traz o mal escondido</td></tr>
<tr><td><b>Ransomware</b></td><td>cifra e cobra resgate</td></tr>
<tr><td><b>DDoS</b></td><td>muitas origens derrubam um serviço (ataca a disponibilidade)</td></tr>
<tr><td><b>Man-in-the-middle</b></td><td>intercepta a conversa pelo meio</td></tr>
<tr><td><b>Força bruta</b> / credential stuffing</td><td>tenta muitas senhas / testa senhas vazadas de outros sites</td></tr>
<tr><td><b>Engenharia social</b></td><td>engana a pessoa, não a máquina</td></tr></table></div>`,
      },
      { tipo: 'lab', lab: 'qual-ataque' },
      {
        tipo: 'texto', titulo: 'OWASP Top 10',
        html: `<p>OWASP é uma fundação aberta. O <b>Top 10</b> é a lista dos riscos mais críticos em aplicações web. A edição mais recente é a de 2025; como a de 2021 ainda aparece em prova, veja as duas diferenças.</p>
<div class="rola"><table><tr><th>#</th><th>Edição 2025</th></tr>
<tr><td>A01</td><td><b>Quebra de controle de acesso</b> (ver o que é de outro; agora inclui SSRF)</td></tr>
<tr><td>A02</td><td>Configuração insegura</td></tr>
<tr><td>A03</td><td><b>Falhas na cadeia de suprimentos de software</b> (novo nome, mais amplo)</td></tr>
<tr><td>A04</td><td>Falhas criptográficas</td></tr>
<tr><td>A05</td><td>Injeção (SQL, XSS)</td></tr>
<tr><td>A06</td><td>Projeto inseguro</td></tr>
<tr><td>A07</td><td>Falhas de autenticação</td></tr>
<tr><td>A08</td><td>Falhas de integridade de software e dados</td></tr>
<tr><td>A09</td><td>Falhas de log e alerta</td></tr>
<tr><td>A10</td><td><b>Tratamento incorreto de condições excepcionais</b> (novo)</td></tr></table></div>
<div class="caixa cuidado"><b>⚠ Em 2021</b><p>Falhas criptográficas era a 2ª, injeção a 3ª, configuração a 5ª; havia "componentes vulneráveis e desatualizados" e SSRF como item próprio. Nas duas, <b>controle de acesso é o 1º</b>.</p></div>`,
      },
      { tipo: 'lab', lab: 'injecao' },
      {
        tipo: 'texto', titulo: 'Como se testa a segurança',
        html: `<div class="grade">
<div><b>Análise de vulnerabilidades</b>varre e <b>aponta</b> falhas, em geral com ferramenta</div>
<div><b>Teste de invasão (pentest)</b><b>explora</b> as falhas, com autorização por escrito e escopo definido</div>
<div><b>Caixa preta / cinza / branca</b>o testador não sabe nada / sabe parte / sabe tudo</div>
<div><b>Red / blue team</b>ataca / defende</div>
</div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'Um worm depende de um arquivo hospedeiro e da ação do usuário para se propagar.', certo: false, porque: 'Essa é a descrição do vírus. O worm se espalha sozinho.' },
          { texto: 'Consultas parametrizadas previnem injeção de SQL.', certo: true, porque: 'O que o usuário digita vira dado, não comando.' },
          { texto: 'A análise de vulnerabilidades e o teste de invasão são a mesma atividade.', certo: false, porque: 'A análise aponta; o pentest explora.' },
          { texto: 'No OWASP Top 10, a quebra de controle de acesso ocupa a primeira posição.', certo: true, porque: 'Nas edições de 2021 e de 2025.' },
        ],
      },
      { tipo: 'resumo', itens: ['Vulnerabilidade = fraqueza; ameaça = quem explora; risco = chance × impacto.', 'Worm anda sozinho; vírus precisa de hospedeiro.', 'Injeção se cura com consulta parametrizada.', 'Análise aponta; pentest explora.'] },
    ],
    pegadinhas: ['Vírus x worm: quem precisa de hospedeiro é o vírus.', 'DDoS ataca a disponibilidade, não rouba dados por si.', 'CVE identifica; CVSS dá a nota.'],
    cartoes: [
      ['CVE x CVSS?', 'CVE identifica a falha; CVSS mede a gravidade (0 a 10).'],
      ['Primeiro item do OWASP Top 10?', 'Quebra de controle de acesso.'],
      ['Como prevenir injeção de SQL?', 'Consultas parametrizadas e validação da entrada no servidor.'],
      ['Vírus x worm?', 'Vírus precisa de hospedeiro; worm se propaga sozinho.'],
    ],
  },
  {
    id: 'zero-trust', num: 0, area: 'extra', icone: '🛂', minutos: 7, destaque: 'Edital 6.4 e 6.7',
    titulo: 'Zero trust e a segurança das pontas (endpoints)', curto: 'Zero trust e endpoints',
    em30s: 'Zero trust: nunca confie, sempre verifique; estar na rede interna não vale nada. Endpoint é cada aparelho, e ele precisa se defender sozinho.',
    passos: [
      {
        tipo: 'texto', titulo: 'Do castelo com fosso ao crachá em cada porta',
        html: `<div class="caixa analogia"><b>Imagem</b><p><b>Perímetro</b> (antigo): um fosso em volta do castelo; quem atravessou anda livre. <b>Zero trust</b>: cada porta pede o crachá, toda vez.</p></div>
<div class="grade">
<div><b>Nada é confiável pela localização</b>rede interna não dá privilégio</div>
<div><b>Acesso por sessão</b>a cada pedido se decide de novo, com política dinâmica (quem, que aparelho, em que estado, de onde)</div>
<div><b>Privilégio mínimo</b>só o necessário</div>
<div><b>Toda comunicação protegida</b>inclusive a interna</div>
<div><b>Monitorar sempre</b>aparelhos e acessos são avaliados continuamente</div>
<div><b>Presumir a invasão</b>planeje como se o invasor já estivesse dentro</div>
</div>
<p>Na norma do NIST (SP 800-207), o <b>ponto de decisão</b> (PDP) decide e o <b>ponto de aplicação</b> (PEP), no caminho, libera ou barra.</p>`,
      },
      { tipo: 'lab', lab: 'zerotrust' },
      {
        tipo: 'texto', titulo: 'Endpoints',
        html: `<p>Notebook, celular, servidor, estação do auditor: cada um é uma porta.</p>
<div class="grade">
<div><b>Antivírus</b>reconhece principalmente o que já é conhecido (assinaturas)</div>
<div><b>EDR</b>vigia o <b>comportamento</b>, investiga e <b>responde</b> (isola a máquina)</div>
<div><b>XDR</b>junta sinais de várias fontes: máquina, rede, e-mail, nuvem</div>
<div><b>MDM</b>gerencia celulares: exige senha, apaga à distância</div>
<div><b>Hardening</b>desligar o que não usa e endurecer a configuração</div>
<div><b>Básico que salva</b>atualizações, disco cifrado, firewall local, controle de USB e de programas permitidos</div>
</div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'No modelo zero trust, usuários da rede interna são considerados confiáveis.', certo: false, porque: 'A localização na rede não gera confiança.' },
          { texto: 'O EDR se limita a comparar arquivos com assinaturas de vírus conhecidos.', certo: false, porque: 'Ele analisa comportamento e permite responder ao incidente.' },
          { texto: 'No zero trust, o acesso a um recurso é concedido por sessão, conforme política dinâmica.', certo: true, porque: 'É um dos princípios do NIST SP 800-207.' },
          { texto: 'Desabilitar serviços desnecessários é uma medida de hardening.', certo: true, porque: 'Menos coisa ligada, menos porta para atacar.' },
        ],
      },
      { tipo: 'resumo', itens: ['Nunca confie, sempre verifique.', 'Privilégio mínimo e microssegmentação.', 'EDR vê comportamento e reage; antivírus vê assinatura.'] },
    ],
    pegadinhas: ['Zero trust não é um produto: é um modelo de arquitetura.', 'Uma VPN, sozinha, não é zero trust.', 'EDR não é só antivírus.'],
    cartoes: [
      ['A frase do zero trust?', 'Nunca confie, sempre verifique.'],
      ['PDP x PEP?', 'PDP decide o acesso; PEP aplica a decisão.'],
      ['O que o EDR acrescenta ao antivírus?', 'Análise de comportamento, investigação e resposta.'],
      ['O que é hardening?', 'Reduzir a superfície de ataque endurecendo a configuração.'],
    ],
  },
  {
    id: 'riscos', num: 0, area: 'extra', icone: '⚖️', minutos: 8, destaque: 'Edital 6.1, 6.3 e 6.10',
    titulo: 'Riscos, continuidade e incidentes de segurança', curto: 'Riscos e incidentes',
    em30s: 'Risco = probabilidade × impacto. Trata-se mitigando, evitando, transferindo ou aceitando. Se acontecer: preparar, detectar, conter, erradicar, recuperar e aprender.',
    passos: [
      {
        tipo: 'texto', titulo: 'O tripé e a gestão',
        html: `<div class="grade">
<div><b>Confidencialidade</b>só vê quem pode</div>
<div><b>Integridade</b>ninguém altera sem permissão</div>
<div><b>Disponibilidade</b>está lá quando precisa</div>
</div>
<p><b>ISO 27001</b>: requisitos do sistema de gestão de segurança (SGSI), a que se certifica. <b>ISO 27002</b>: guia de controles. <b>ISO 27005</b>: riscos de segurança. <b>ISO 31000</b>: riscos em geral. <b>ISO 22301</b>: continuidade do negócio.</p>`,
      },
      {
        tipo: 'texto', titulo: 'O ciclo do risco',
        html: `<ul class="fluxo"><li>1. Contexto</li><li>2. Identificar</li><li>3. Analisar</li><li>4. Avaliar (comparar com o aceitável)</li><li>5. Tratar</li><li>6. Monitorar e comunicar</li></ul>
<div class="grade">
<div><b>Mitigar</b>reduzir a chance ou o estrago (backup, MFA)</div>
<div><b>Evitar</b>não fazer a atividade arriscada</div>
<div><b>Transferir / compartilhar</b>seguro, contrato</div>
<div><b>Aceitar / reter</b>conviver, por decisão consciente</div>
</div>
<p><b>Risco residual</b> é o que sobra depois do tratamento. Ele nunca é prometido como zero.</p>`,
      },
      { tipo: 'lab', lab: 'risco' },
      {
        tipo: 'texto', titulo: 'Quando dá errado',
        html: `<p>O ciclo mais cobrado (NIST SP 800-61, revisão 2):</p>
<ul class="fluxo"><li><b>Preparação</b></li><li><b>Detecção e análise</b></li><li><b>Contenção, erradicação e recuperação</b></li><li><b>Pós-incidente</b> (lições aprendidas)</li></ul>
<div class="caixa reforco"><b>Novidade de 2025</b><p>A revisão 3 reorganizou o tema pelas funções do NIST CSF 2.0: <b>governar, identificar, proteger, detectar, responder e recuperar</b>.</p></div>
<div class="grade">
<div><b>BIA</b>análise de impacto no negócio: o que não pode parar, e por quanto tempo</div>
<div><b>PCN</b>manter o negócio funcionando</div>
<div><b>PRD</b>recuperar a TI depois do desastre</div>
<div><b>CSIRT</b>a equipe que trata incidentes</div>
<div><b>SIEM</b>junta os logs, correlaciona e alerta</div>
<div><b>SOAR</b>automatiza a resposta</div>
</div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'Contratar um seguro contra incidentes é um exemplo de transferência de risco.', certo: true, porque: 'O impacto financeiro é compartilhado com o segurador.' },
          { texto: 'O tratamento adequado elimina o risco residual.', certo: false, porque: 'Sempre sobra algum; o objetivo é deixá-lo em nível aceitável.' },
          { texto: 'No tratamento de um incidente, a contenção vem depois das lições aprendidas.', certo: false, porque: 'Contenção é durante a resposta; lições aprendidas é o fim.' },
          { texto: 'A ISO 27001 traz os requisitos de um sistema de gestão de segurança da informação.', certo: true, porque: 'A 27002 é o guia de controles.' },
        ],
      },
      { tipo: 'resumo', itens: ['CIA: confidencialidade, integridade, disponibilidade.', 'Mitigar, evitar, transferir, aceitar.', 'Preparar → detectar → conter/erradicar/recuperar → aprender.'] },
    ],
    pegadinhas: ['Aceitar o risco é tratamento válido, desde que decidido.', 'Contenção não é o mesmo que erradicação: primeiro estanca, depois remove a causa.', 'PCN é do negócio; PRD é da TI.'],
    cartoes: [
      ['As quatro respostas ao risco?', 'Mitigar, evitar, transferir e aceitar.'],
      ['O que é risco residual?', 'O que sobra depois do tratamento.'],
      ['Fases clássicas do incidente (NIST)?', 'Preparação; detecção e análise; contenção, erradicação e recuperação; pós-incidente.'],
      ['ISO 27001 x 27005?', '27001: requisitos do SGSI. 27005: gestão de riscos de segurança.'],
    ],
  },
  {
    id: 'certificado', num: 0, area: 'extra', icone: '🔑', minutos: 8, destaque: 'Edital 6.9',
    titulo: 'Chaves, assinatura e certificado digital (PKI)', curto: 'Certificado digital',
    em30s: 'Para SIGILO, cifra-se com a chave PÚBLICA de quem recebe. Para ASSINAR, usa-se a chave PRIVADA de quem envia. O certificado diz de quem é a chave pública.',
    passos: [
      {
        tipo: 'texto', titulo: 'Duas famílias e um resumo',
        html: `<div class="grade">
<div><b>Simétrica</b>a mesma chave cifra e decifra. Rápida; o problema é entregar a chave (ex.: AES)</div>
<div><b>Assimétrica</b>um par: pública (todos veem) e privada (só o dono). Mais lenta (ex.: RSA, curvas elípticas)</div>
<div><b>Hash</b>impressão digital do conteúdo; <b>não volta</b> ao original (ex.: SHA-256). MD5 e SHA-1 não são mais seguros</div>
</div>
<p>O <b>TLS</b> (HTTPS) usa a assimétrica para começar a conversa e combinar uma chave simétrica, que faz o trabalho pesado.</p>`,
      },
      { tipo: 'lab', lab: 'chaves' },
      {
        tipo: 'texto', titulo: 'Assinatura e certificado',
        html: `<div class="caixa analogia"><b>Assinar uma nota</b><p>Calcula-se o <b>hash</b> da nota e cifra-se o hash com a <b>chave privada</b> do emitente. Quem recebe confere com a chave pública. Se uma vírgula mudar, não bate.</p></div>
<p>A assinatura dá <b>autenticidade, integridade e não repúdio</b>. Sozinha, <b>não dá sigilo</b>.</p>
<div class="grade">
<div><b>Certificado (X.509)</b>documento que liga uma chave pública a uma pessoa ou empresa, assinado por quem se confia</div>
<div><b>AC e AR</b>a Autoridade Certificadora emite; a Autoridade de Registro confere a identidade</div>
<div><b>ICP-Brasil</b>a infraestrutura oficial; a <b>AC Raiz</b> é operada pelo <b>ITI</b></div>
<div><b>LCR e OCSP</b>lista de revogados / consulta online da situação de um certificado</div>
<div><b>A1 e A3</b>A1: arquivo no computador. A3: token, cartão ou nuvem</div>
<div><b>Assinatura eletrônica</b>simples, avançada e <b>qualificada</b> (a que usa ICP-Brasil), pela Lei 14.063/2020</div>
</div>`,
      },
      {
        tipo: 'teste', itens: [
          { texto: 'Para garantir sigilo, o remetente cifra a mensagem com a própria chave privada.', certo: false, porque: 'Qualquer um teria a chave pública para abrir. Para sigilo, usa-se a pública do destinatário.' },
          { texto: 'A assinatura digital permite verificar a integridade e a autoria do documento.', certo: true, porque: 'Hash mais chave privada.' },
          { texto: 'A função de hash permite recuperar o texto original a partir do resumo.', certo: false, porque: 'É de mão única.' },
          { texto: 'A AC Raiz da ICP-Brasil emite certificados diretamente para os cidadãos.', certo: false, porque: 'A raiz certifica as autoridades certificadoras; quem emite ao usuário são as ACs.' },
        ],
      },
      { tipo: 'resumo', itens: ['Sigilo: pública do destinatário.', 'Assinatura: privada do remetente.', 'Certificado: liga a chave pública a alguém.', 'Hash confere integridade e não se desfaz.'] },
    ],
    pegadinhas: ['Assinar não esconde o conteúdo.', 'Quem assina usa a chave PRIVADA; quem confere, a PÚBLICA.', 'Simétrica é rápida; assimétrica resolve a entrega da chave.'],
    cartoes: [
      ['Qual chave usar para sigilo?', 'A pública do destinatário.'],
      ['Qual chave usar para assinar?', 'A privada do remetente.'],
      ['O que o certificado digital garante?', 'Que a chave pública pertence a quem diz.'],
      ['LCR x OCSP?', 'LCR é a lista de revogados; OCSP consulta um certificado online.'],
    ],
  },
  {
    id: 'forense', num: 0, area: 'extra', icone: '🔍', minutos: 9, destaque: 'Edital 4',
    titulo: 'Forense computacional: provar sem estragar a prova', curto: 'Forense',
    em30s: 'Não mexa no original: faça uma cópia bit a bit, calcule o hash e registre cada mão por onde passou (cadeia de custódia). Apagar não é sanitizar.',
    passos: [
      {
        tipo: 'texto', titulo: 'Preservar e copiar',
        html: `<div class="caixa analogia"><b>Cena do crime</b><p>Um servidor suspeito de adulterar débitos é como uma sala com digitais: fotografa-se e copia-se antes de tocar.</p></div>
<ul class="fluxo"><li>1. Coleta</li><li>2. Exame</li><li>3. Análise</li><li>4. Relatório</li></ul>
<div class="grade">
<div><b>Imagem forense</b>cópia <b>bit a bit</b> de tudo, inclusive espaço livre e arquivos apagados. Cópia de arquivos ou backup comum não serve</div>
<div><b>Bloqueador de escrita</b>impede que a cópia altere o original</div>
<div><b>Hash</b>calculado no original e na imagem: se for igual, a cópia é fiel</div>
<div><b>Ordem de volatilidade</b>colete antes o que some primeiro: registradores e cache → memória RAM → disco → backups</div>
</div>`,
      },
      { tipo: 'lab', lab: 'hash' },
      {
        tipo: 'texto', titulo: 'Cadeia de custódia',
        html: `<p>É o registro de tudo o que aconteceu com o vestígio, para provar que é o mesmo do começo. O <b>Código de Processo Penal (art. 158-B)</b> lista dez etapas:</p>
<ul class="fluxo"><li>1. Reconhecimento</li><li>2. Isolamento</li><li>3. Fixação</li><li>4. Coleta</li><li>5. Acondicionamento</li><li>6. Transporte</li><li>7. Recebimento</li><li>8. Processamento</li><li>9. Armazenamento</li><li>10. Descarte</li></ul>`,
      },
      {
        tipo: 'texto', titulo: 'Antiforense e sanitização',
        html: `<div class="grade">
<div><b>Criptografia</b>o conteúdo fica ilegível; dá para ver que existe</div>
<div><b>Esteganografia</b><b>esconde que há</b> mensagem (dentro de imagem, áudio)</div>
<div><b>Outros truques</b>apagar logs, mudar datas de arquivos, sobrescrever</div>
</div>
<p>Sanitizar é tornar a recuperação inviável. O NIST SP 800-88 fala em três níveis:</p>
<div class="grade">
<div><b>Clear (limpar)</b>sobrescrever pelos comandos normais; resiste a recuperação simples</div>
<div><b>Purge (expurgar)</b>resiste a laboratório: apagamento criptográfico, comando próprio do disco, desmagnetização</div>
<div><b>Destroy (destruir)</b>triturar, incinerar: a mídia não volta a ser usada</div>
</div>
<div class="caixa cuidado"><b>⚠ SSD</b><p><b>Desmagnetizar não funciona</b> em SSD (não é magnético), e sobrescrever não garante alcançar todas as células.</p></div>`,
      },
      { tipo: 'lab', lab: 'apagar' },
      {
        tipo: 'teste', itens: [
          { texto: 'Para preservar a evidência, a análise deve ser feita diretamente no disco original.', certo: false, porque: 'Trabalha-se na imagem; o original é preservado.' },
          { texto: 'Hashes idênticos do original e da imagem indicam que a cópia é íntegra.', certo: true, porque: 'Um bit diferente mudaria o hash.' },
          { texto: 'A esteganografia torna a mensagem ilegível, mas não esconde que ela existe.', certo: false, porque: 'Essa é a criptografia. A esteganografia esconde a existência.' },
          { texto: 'A desmagnetização é um método eficaz para sanitizar unidades SSD.', certo: false, porque: 'SSD não guarda dados magneticamente.' },
        ],
      },
      { tipo: 'resumo', itens: ['Original intocado; trabalha-se na imagem bit a bit.', 'Hash prova integridade; cadeia de custódia prova o caminho.', 'Volátil primeiro.', 'Criptografia embaralha; esteganografia esconde. Formatar não sanitiza.'] },
    ],
    pegadinhas: ['Backup não é imagem forense.', 'Formatação rápida e "esvaziar a lixeira" não sanitizam.', 'Criptografia x esteganografia.'],
    cartoes: [
      ['O que é imagem forense?', 'Cópia bit a bit da mídia, inclusive áreas livres e apagadas.'],
      ['Para que serve o hash na perícia?', 'Provar que o conteúdo não mudou.'],
      ['O que coletar primeiro: RAM ou disco?', 'A RAM, que é mais volátil.'],
      ['Clear, purge, destroy?', 'Limpar (simples), expurgar (resiste a laboratório), destruir fisicamente.'],
    ],
  },
];
