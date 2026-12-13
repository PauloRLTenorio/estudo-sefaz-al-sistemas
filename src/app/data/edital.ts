/** situação: s = estudado, m = só de passagem, n = não estudado. onde: 1 = primeira aula (site de dados e IA), 2 = segunda aula (este site) */
export interface Item {
  item: string;
  nome: string;
  sit: 's' | 'm' | 'n';
  onde?: 1 | 2;
  aula?: string;
  /** aula de reforço criada pelo Claude para o que não foi dado */
  reforco?: string;
  umMinuto?: string;
}

export interface Bloco {
  nome: string;
  questoes: number;
  itens: Item[];
}

export const SITE_AULA1 = 'https://paulorltenorio.github.io/estudo-sefaz-al/';

export const EDITAL: Bloco[] = [
  {
    nome: 'Desenvolvimento de Sistemas', questoes: 10,
    itens: [
      { item: '1', nome: 'Modelagem de processos de negócio (AS-IS e TO-BE)', sit: 'n', umMinuto: '<b>Processo</b>: sequência de atividades que entrega um resultado, com começo e fim delimitados (ex.: do pedido de restituição ao pagamento). <b>AS-IS</b>: desenha como é HOJE, para achar gargalos e retrabalho. <b>TO-BE</b>: desenha como DEVE ficar. A notação mais usada é <b>BPMN</b>: círculo = evento, retângulo = atividade, losango = decisão, raias = quem faz.' },
      { item: '2', nome: 'Ágeis: XP, Scrum e Kanban', sit: 's', onde: 2, aula: 'scrum' },
      { item: '3', nome: 'Integração contínua e entrega contínua', sit: 's', onde: 2, aula: 'devops' },
      { item: '4.1', nome: 'Aplicação web em três camadas', sit: 'm', onde: 2, aula: 'arquitetura', umMinuto: '<b>Apresentação</b> (navegador, a tela) → <b>lógica de negócio</b> (servidor de aplicação, as regras) → <b>dados</b> (banco). O navegador não fala direto com o banco. Cada camada pode mudar ou escalar sem refazer as outras.' },
      { item: '4.2', nome: 'Domain-driven design (DDD)', sit: 's', onde: 2, aula: 'arquitetura' },
      { item: '4.3–4.4', nome: 'SOA e microsserviços', sit: 's', onde: 2, aula: 'arquitetura' },
      { item: '5.1', nome: 'API REST', sit: 's', onde: 2, aula: 'api' },
      { item: '6', nome: 'Testes unitários, de integração e TDD', sit: 's', onde: 2, aula: 'testes' },
      { item: '7.1', nome: 'Linguagem Java', sit: 'n', umMinuto: 'O essencial: <b>orientada a objetos</b> (classe é o molde, objeto é a instância); <b>tipagem estática</b>; compila para <b>bytecode</b>, que roda na <b>JVM</b> ("escreva uma vez, rode em qualquer lugar"); <b>coletor de lixo</b> libera memória; herança só de UMA classe, mas várias <b>interfaces</b>; <b>try/catch</b> trata exceções.' },
      { item: '7.2', nome: 'Linguagem JavaScript', sit: 'n', umMinuto: 'O essencial: roda no <b>navegador</b> e, com <b>Node.js</b>, no servidor; <b>tipagem dinâmica</b>; <code>let</code> e <code>const</code> (const não reatribui); <code>===</code> compara valor E tipo, <code>==</code> converte antes; <b>assíncrona</b> com Promise e async/await; manipula a página pelo <b>DOM</b>. Não é Java.' },
      { item: '8', nome: 'Git', sit: 's', onde: 2, aula: 'git' },
      { item: '9.1', nome: 'Programação segura e revisão de código', sit: 'm', onde: 2, aula: 'testes', umMinuto: '<b>Nunca confie na entrada</b>: valide no servidor; use <b>consultas parametrizadas</b>; guarde senha com <b>hash e sal</b>; dê o <b>menor privilégio</b>; não deixe segredo no código. <b>Revisão de código</b>: outra pessoa lê antes de integrar. SAST olha o código; DAST testa rodando.' },
      { item: '9.2', reforco: 'ataques', nome: 'OWASP (codificação segura)', sit: 'n', umMinuto: 'OWASP é a fundação que publica o <b>Top 10</b> riscos de aplicações web. Os que mais caem: <b>quebra de controle de acesso</b> (ver o que é do outro); <b>injeção</b> (SQL no campo de busca; cura: consulta parametrizada); <b>XSS</b> (script na página de outro; cura: codificar a saída); <b>falhas criptográficas</b>; <b>configuração insegura</b>; <b>componentes vulneráveis</b>.' },
      { item: '10.1–10.2', nome: 'Arquitetura orientada a eventos e mensageria', sit: 'm', onde: 2, aula: 'arquitetura', umMinuto: 'Em vez de chamar e esperar, o sistema <b>publica um evento</b> ("nota emitida") e quem se interessa consome depois. <b>Fila</b>: cada mensagem vai para UM consumidor. <b>Tópico (publica/assina)</b>: vai para TODOS os assinantes. Ex.: Kafka, RabbitMQ. Ganho: desacoplamento; custo: consistência que chega com atraso.' },
      { item: '10.3', nome: 'Transações distribuídas e teorema CAP', sit: 'm', onde: 2, aula: 'nuvem', umMinuto: 'O CAP foi dado. Faltou a transação que atravessa serviços: <b>2PC</b> (duas fases: todos se preparam, depois todos confirmam; trava recursos) e <b>Saga</b> (passos locais em sequência; se um falha, roda <b>ações de compensação</b> para desfazer).' },
      { item: '10.4', nome: 'OAuth 2.0 e JWT', sit: 's', onde: 2, aula: 'acesso' },
      { item: '10.5', nome: 'API gateways', sit: 'm', onde: 2, aula: 'api', umMinuto: 'A <b>portaria única</b> na frente dos microsserviços: recebe o pedido e <b>roteia</b>; confere o token; <b>limita a taxa</b> (rate limiting); faz cache e registro de log; pode juntar respostas. O cliente não precisa conhecer cada serviço. Risco: virar ponto único de falha.' },
    ],
  },
  {
    nome: 'Infraestrutura de TIC e Segurança', questoes: 10,
    itens: [
      { item: '1.1', nome: 'Nuvem pública e privada; IaaS, PaaS, SaaS', sit: 's', onde: 2, aula: 'nuvem' },
      { item: '1.2', nome: 'Serverless, migração e responsabilidade compartilhada', sit: 'm', onde: 2, aula: 'nuvem', umMinuto: 'Serverless foi dado. <b>Migração (os Rs)</b>: rehost (leva como está), replatform (pequenos ajustes), refactor (reescreve para a nuvem), repurchase (troca por SaaS), retire (desliga), retain (deixa onde está). <b>Responsabilidade compartilhada</b>: o provedor cuida da segurança <b>DA</b> nuvem; você, da segurança <b>NA</b> nuvem (dados e acessos, sempre seus).' },
      { item: '1.3', nome: 'Docker, Podman e Kubernetes', sit: 's', onde: 2, aula: 'containers' },
      { item: '2', nome: 'DevOps e DevSecOps', sit: 's', onde: 2, aula: 'devops' },
      { item: '3', nome: 'Gestão de serviços e ITIL v4', sit: 's', onde: 2, aula: 'itil' },
      { item: '4.1–4.2', reforco: 'forense', nome: 'Forense: preservação, hash, cadeia de custódia, imagem de disco', sit: 'n', umMinuto: 'Regra de ouro: <b>não alterar o original</b>. Faz-se uma <b>imagem bit a bit</b> (inclui espaço livre e apagados), com bloqueador de escrita. O <b>hash</b> (ex.: SHA-256) calculado antes e depois prova que nada mudou. <b>Cadeia de custódia</b>: registro de quem pegou, quando e para quê. Colete primeiro o mais <b>volátil</b> (memória RAM antes do disco).' },
      { item: '4.3–4.4', reforco: 'forense', nome: 'Antiforense e sanitização de discos', sit: 'n', umMinuto: '<b>Criptografia</b> torna o conteúdo ilegível; <b>esteganografia</b> ESCONDE que há mensagem (dentro de uma foto, por exemplo). <b>Wipe</b>: sobrescrever para não recuperar. Apagar ou formatar rápido NÃO sanitiza. Outras formas: apagar a chave de um disco cifrado, desmagnetizar (não serve para SSD) e destruir fisicamente.' },
      { item: '5.1', reforco: 'barreiras', nome: 'Firewall e WAF', sit: 'n', umMinuto: '<b>Firewall</b>: filtra o tráfego por regras (endereço IP, porta, protocolo); o <b>stateful</b> acompanha a conexão. <b>WAF</b> (Web Application Firewall): entende HTTP e barra ataques à aplicação, como SQL injection e XSS.' },
      { item: '5.2', reforco: 'barreiras', nome: 'Proxy e proxy reverso', sit: 'm', onde: 2, aula: 'api', umMinuto: '<b>Proxy</b>: fica do lado do CLIENTE e acessa a internet por ele (filtra, registra, faz cache). <b>Proxy reverso</b>: fica na frente do SERVIDOR, esconde-o, divide a carga e faz cache. Na aula apareceu só o reverso (Nginx).' },
      { item: '5.3–5.5', reforco: 'caminhos', nome: 'DNS, MPLS, SD-WAN e segmentação', sit: 'n', umMinuto: '<b>DNS</b>: traduz nome em IP (registros A, AAAA, CNAME, MX). <b>MPLS</b>: a operadora encaminha por rótulos, com caminho e qualidade garantidos (mais caro). <b>SD-WAN</b>: software escolhe o melhor link (internet, MPLS, 4G) por política. <b>Segmentação</b>: dividir a rede (VLANs, DMZ). <b>Microssegmentação</b>: regras por carga de trabalho, para o invasor não andar de lado.' },
      { item: '6.1', reforco: 'riscos', nome: 'Gestão de segurança e continuidade do negócio', sit: 'm', onde: 2, aula: 'itil', umMinuto: '<b>CIA</b>: confidencialidade, integridade, disponibilidade. <b>SGSI</b> pela ISO 27001. <b>Continuidade</b>: análise de impacto no negócio, plano de continuidade e de recuperação de desastres, com <b>RPO</b> (dado que se aceita perder) e <b>RTO</b> (tempo para voltar).' },
      { item: '6.2', nome: 'Gestão de identidade e acesso', sit: 's', onde: 2, aula: 'acesso' },
      { item: '6.3', reforco: 'riscos', nome: 'Gestão de riscos', sit: 'n', umMinuto: '<b>Risco</b> = chance de uma <b>ameaça</b> explorar uma <b>vulnerabilidade</b>, vezes o impacto. Ciclo: identificar → analisar → avaliar → tratar → monitorar. Tratamentos: <b>mitigar</b> (reduzir), <b>evitar</b>, <b>transferir</b> (seguro) e <b>aceitar</b>. O que sobra é o <b>risco residual</b>. Normas: ISO 31000 e 27005.' },
      { item: '6.4', reforco: 'zero-trust', nome: 'Arquitetura zero trust', sit: 'n', umMinuto: '"<b>Nunca confie, sempre verifique</b>". Estar dentro da rede não dá confiança. Cada acesso é autenticado e autorizado, com <b>menor privilégio</b>, microssegmentação e monitoramento contínuo, presumindo que o invasor já pode estar dentro.' },
      { item: '6.5–6.6', reforco: 'ataques', nome: 'Vulnerabilidades e ataques', sit: 'n', umMinuto: '<b>Phishing</b> (isca por mensagem); <b>ransomware</b> (cifra e cobra); <b>DDoS</b> (muitos derrubam um); <b>man-in-the-middle</b> (no meio da conversa); <b>força bruta</b>; <b>injeção SQL</b> e <b>XSS</b>. <b>CVE</b> é o identificador de uma falha; <b>CVSS</b>, a nota de gravidade. Ciclo: achar, priorizar, corrigir (patch), confirmar.' },
      { item: '6.7', reforco: 'zero-trust', nome: 'Segurança de endpoints', sit: 'n', umMinuto: '<b>Endpoint</b> = notebook, celular, servidor. Proteções: antimalware, <b>EDR</b> (vigia o comportamento e responde), firewall local, disco cifrado, atualizações, controle de dispositivos USB e <b>MDM</b> para celulares.' },
      { item: '6.8', reforco: 'ataques', nome: 'Testes de segurança', sit: 'm', onde: 2, aula: 'testes', umMinuto: 'Além de SAST e DAST: <b>análise de vulnerabilidades</b> só aponta falhas; <b>teste de invasão (pentest)</b> as explora, com autorização. <b>Caixa preta</b> (sem saber nada), <b>cinza</b> (parte), <b>branca</b> (tudo). Red team ataca, blue team defende.' },
      { item: '6.9', reforco: 'certificado', nome: 'PKI e certificado digital', sit: 'n', umMinuto: 'Par de chaves: <b>pública</b> e <b>privada</b>. <b>Sigilo</b>: cifra com a PÚBLICA de quem recebe. <b>Assinatura</b>: assina com a PRIVADA de quem envia; dá autenticidade, integridade e não repúdio. O <b>certificado</b> liga a chave a uma pessoa, assinado por uma <b>autoridade certificadora</b> (no Brasil, ICP-Brasil). Revogados: <b>LCR</b> ou <b>OCSP</b>.' },
      { item: '6.10', reforco: 'riscos', nome: 'Prevenção e tratamento de incidentes de segurança', sit: 'm', onde: 2, aula: 'itil', umMinuto: 'Fases (NIST): <b>preparação</b> → <b>detecção e análise</b> → <b>contenção, erradicação e recuperação</b> → <b>lições aprendidas</b>. Conter vem antes de apagar, e sem destruir evidências. A equipe é o <b>CSIRT</b>. <b>SIEM</b> junta os logs e alerta.' },
    ],
  },
  {
    nome: 'Inteligência Artificial', questoes: 10,
    itens: [
      { item: '1', nome: 'Fundamentos; IA, machine learning e deep learning', sit: 's', onde: 1 },
      { item: '2–3', nome: 'Redes neurais e deep learning', sit: 's', onde: 1 },
      { item: '4', nome: 'Processamento de linguagem natural', sit: 'm', onde: 1, umMinuto: 'Fazer o computador lidar com a língua. Passos clássicos: <b>tokenização</b> (quebrar em pedaços), remover <b>stopwords</b> ("de", "o"), <b>stemming</b> (corta o final: "fisc") ou <b>lematização</b> (forma do dicionário: "fiscalizar"), virar número com <b>TF-IDF</b> ou <b>embeddings</b>. Usos: classificar texto, sentimento, tradução, entidades.' },
      { item: '4.1', nome: 'Mineração de texto', sit: 's', onde: 1 },
      { item: '5', nome: 'Visão computacional', sit: 'm', onde: 1, umMinuto: 'Fazer o computador entender imagem. <b>Classificação</b> (o que é), <b>detecção</b> (o que e onde, com caixa), <b>segmentação</b> (pixel a pixel), <b>OCR</b> (ler texto da imagem). A rede típica é a <b>CNN</b>: convolução acha padrões, pooling reduz o tamanho.' },
      { item: '6', nome: 'IA generativa, LLM e RAG', sit: 's', onde: 1 },
    ],
  },
  {
    nome: 'Ciência de Dados', questoes: 20,
    itens: [
      { item: '1', nome: 'Dado, informação, conhecimento e inteligência', sit: 'n', umMinuto: '<b>Dado</b>: registro cru ("5000"). <b>Informação</b>: dado com contexto ("R$ 5.000 de ICMS em maio"). <b>Conhecimento</b>: informação interpretada ("caiu 40% sem motivo aparente"). <b>Inteligência</b>: usar isso para decidir ("fiscalizar essa empresa").' },
      { item: '1.1', nome: 'Dados estruturados e não estruturados', sit: 's', onde: 1 },
      { item: '1.2', nome: 'Dados abertos', sit: 'n', umMinuto: 'Dados que <b>qualquer pessoa</b> pode acessar, usar e compartilhar, <b>sem restrição</b>, em <b>formato aberto e legível por máquina</b> (CSV, JSON; PDF escaneado não vale). Oito princípios: completos, primários, atuais, acessíveis, processáveis por máquina, sem discriminação, formatos não proprietários e livres de licença.' },
      { item: '2', nome: 'Coleta, tratamento, armazenamento, integração e recuperação', sit: 's', onde: 1 },
      { item: '3–3.1', nome: 'Bancos de dados relacionais', sit: 's', onde: 1 },
      { item: '3.2', nome: 'Metadados, visões, índices, chaves e relacionamentos', sit: 'm', onde: 1, umMinuto: 'Chaves e índices foram dados. <b>Metadado</b>: dado sobre o dado (nome e tipo de coluna), guardado no catálogo. <b>Visão (view)</b>: consulta salva que se comporta como tabela; não guarda os dados (a <b>materializada</b> guarda) e serve para simplificar e restringir acesso. <b>Relacionamentos</b>: 1:1, 1:N e N:N (este vira uma tabela associativa).' },
      { item: '4', nome: 'Modelagem relacional, dimensional e multidimensional', sit: 'm', onde: 1, umMinuto: 'Dimensional é para ANALISAR. <b>Fato</b>: o que se mede (valor da nota). <b>Dimensão</b>: por onde se olha (tempo, município, contribuinte). <b>Estrela</b>: dimensões sem normalizar, menos junções. <b>Floco de neve</b>: dimensões normalizadas. No <b>cubo</b> OLAP: <b>drill-down</b> (detalha), <b>roll-up</b> (resume), <b>slice</b> (uma fatia), <b>dice</b> (um subcubo), <b>pivot</b> (gira).' },
      { item: '5', nome: 'Planilhas e SQL', sit: 'm', onde: 1, umMinuto: 'SQL foi dado. Planilha: <code>=SOMA</code>, <code>=MÉDIA</code>, <code>=SE(cond;sim;não)</code>, <code>=SOMASE</code>, <code>=CONT.SE</code>, <code>=PROCV(valor;tabela;coluna;FALSO)</code>. <code>$A$1</code> trava coluna e linha ao copiar; <code>A1</code> é relativa. <b>Tabela dinâmica</b> resume por categorias.' },
      { item: '6', nome: 'CRISP-DM e pré-processamento', sit: 's', onde: 1 },
      { item: '7', nome: 'Visualização e análise exploratória', sit: 'n', umMinuto: 'Explorar antes de modelar. <b>Histograma</b>: distribuição de um número. <b>Boxplot</b>: mediana, quartis e outliers. <b>Dispersão</b>: relação entre dois números. <b>Barras</b>: comparar categorias. <b>Linha</b>: evolução no tempo. <b>Mapa de calor</b>: matriz de correlação. Correlação não é causa.' },
      { item: '8', nome: 'Mineração de dados (classificação, associação, regressão, grupos, anomalias)', sit: 's', onde: 1 },
      { item: '9', nome: 'Aprendizado de máquina e métricas', sit: 's', onde: 1 },
      { item: '10', nome: 'Big Data', sit: 's', onde: 1 },
      { item: '11', nome: 'Business Intelligence', sit: 's', onde: 1 },
    ],
  },
];
