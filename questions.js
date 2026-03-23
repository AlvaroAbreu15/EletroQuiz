// EletroQuiz – Banco de Perguntas
// Categorias: supervisao | protecao | telecom

const QUESTIONS = [

  /* ══════════════════════════════════════════
     SUPERVISÃO E CONTROLE
  ══════════════════════════════════════════ */

  {
    id: 1,
    category: "supervisao",
    difficulty: "easy",
    question: "O que significa a sigla SCADA?",
    options: [
      "Supervisory Control and Data Acquisition",
      "System Control and Data Analysis",
      "Supervisory Communication and Data Allocation",
      "Signal Control and Digital Automation"
    ],
    answer: 0,
    explanation: "SCADA (Supervisory Control and Data Acquisition) é um sistema de supervisão e aquisição de dados amplamente usado no setor elétrico para monitorar e controlar processos industriais em tempo real."
  },
  {
    id: 2,
    category: "supervisao",
    difficulty: "easy",
    question: "Qual é a função principal de uma RTU (Remote Terminal Unit) em um sistema SCADA?",
    options: [
      "Processar algoritmos de proteção de relés",
      "Coletar dados de campo e transmiti-los ao centro de controle",
      "Converter energia AC em DC para equipamentos de comunicação",
      "Gerenciar bancos de dados históricos do sistema"
    ],
    answer: 1,
    explanation: "A RTU coleta dados analógicos e digitais dos equipamentos de campo (medições, estados de chaves, alarmes) e os transmite ao sistema SCADA central, além de executar comandos remotos."
  },
  {
    id: 3,
    category: "supervisao",
    difficulty: "easy",
    question: "O que é uma IHM (Interface Homem-Máquina)?",
    options: [
      "Um protocolo de comunicação industrial",
      "Um dispositivo ou software que permite a interação do operador com o processo",
      "Um tipo de transformador de medição",
      "Uma norma de segurança elétrica"
    ],
    answer: 1,
    explanation: "IHM é o componente que apresenta ao operador informações do processo (sinóticos, alarmes, tendências) e permite enviar comandos, podendo ser um painel físico ou uma aplicação de software (SCADA display)."
  },
  {
    id: 4,
    category: "supervisao",
    difficulty: "medium",
    question: "Qual protocolo de comunicação é amplamente utilizado em sistemas SCADA do setor elétrico para comunicação entre mestre e escravo via serial?",
    options: [
      "Modbus RTU",
      "HTTP/REST",
      "Profinet",
      "MQTT"
    ],
    answer: 0,
    explanation: "O Modbus RTU é um dos protocolos mais antigos e difundidos em sistemas SCADA, especialmente em comunicação serial RS-485/RS-232 entre o sistema mestre e dispositivos escravos como RTUs e relés."
  },
  {
    id: 5,
    category: "supervisao",
    difficulty: "medium",
    question: "O protocolo IEC 60870-5-104 é utilizado para:",
    options: [
      "Proteção de linha de transmissão por diferencial",
      "Comunicação de telecontrole via redes TCP/IP",
      "Sincronização de relógios em subestações",
      "Medição de qualidade de energia"
    ],
    answer: 1,
    explanation: "O IEC 60870-5-104 é a adaptação do IEC 60870-5-101 para redes TCP/IP, sendo amplamente usado para comunicação de telecontrole entre centros de controle e subestações em redes WAN."
  },
  {
    id: 6,
    category: "supervisao",
    difficulty: "medium",
    question: "O que é um ponto analógico em um sistema SCADA?",
    options: [
      "Uma variável digital que assume apenas os valores 0 ou 1",
      "Uma grandeza contínua, como tensão, corrente ou temperatura, medida por sensores",
      "Um alarme de estado de equipamento",
      "Um evento de mudança de topologia de rede"
    ],
    answer: 1,
    explanation: "Pontos analógicos representam grandezas contínuas (tensão, corrente, potência, temperatura, pressão) medidas por transdutores e convertidas em sinais elétricos para o sistema SCADA."
  },
  {
    id: 7,
    category: "supervisao",
    difficulty: "medium",
    question: "Qual é a principal função do Energy Management System (EMS)?",
    options: [
      "Controlar iluminação de subestações",
      "Gerenciar e otimizar a operação de sistemas de energia elétrica em tempo real",
      "Medir o consumo de energia de escritórios administrativos",
      "Emitir faturas de energia para consumidores"
    ],
    answer: 1,
    explanation: "O EMS é um sistema avançado de gerenciamento de energia que integra funções de SCADA com aplicações analíticas como estimação de estado, fluxo de potência ótimo, despacho econômico e prevenção de blackouts."
  },
  {
    id: 8,
    category: "supervisao",
    difficulty: "hard",
    question: "Na norma IEC 61968/61970, o CIM (Common Information Model) é usado para:",
    options: [
      "Definir parâmetros de ajuste de relés de proteção",
      "Padronizar a representação de componentes de sistemas elétricos para integração entre sistemas",
      "Especificar protocolos de comunicação por fibra óptica",
      "Calcular fluxo de potência em redes de distribuição"
    ],
    answer: 1,
    explanation: "O CIM (Common Information Model), definido nas normas IEC 61968/61970, é um modelo de dados orientado a objetos que padroniza a representação de ativos e componentes de redes elétricas, facilitando a integração entre diferentes sistemas de gerenciamento de energia."
  },
  {
    id: 9,
    category: "supervisao",
    difficulty: "hard",
    question: "O que é o protocolo DNP3 e qual sua principal vantagem em relação ao Modbus?",
    options: [
      "É um protocolo HTTP para internet industrial; vantagem: velocidade",
      "É um protocolo orientado a eventos com suporte a timestamps e integridade de dados; mais robusto para sistemas elétricos",
      "É uma versão criptografada do MQTT; vantagem: segurança",
      "É um protocolo proprietário da Siemens; vantagem: integração com PLCs"
    ],
    answer: 1,
    explanation: "O DNP3 (Distributed Network Protocol 3) foi desenvolvido especificamente para automação de serviços públicos de energia. Oferece orientação a eventos, timestamps precisos, confirmação de entrega e integridade de dados, sendo mais adequado para sistemas SCADA de energia do que o Modbus."
  },
  {
    id: 10,
    category: "supervisao",
    difficulty: "hard",
    question: "Em um sistema SCADA, o conceito de 'telemetria' refere-se a:",
    options: [
      "Controle remoto de disjuntores via rádio",
      "Medição e transmissão de dados de grandezas físicas de locais remotos para o centro de controle",
      "A comunicação de voz entre operadores de subestações",
      "Configuração remota de relés de proteção"
    ],
    answer: 1,
    explanation: "Telemetria é o processo de medir grandezas físicas (tensão, corrente, potência, frequência) em locais remotos e transmiti-las automaticamente para o centro de controle, permitindo o monitoramento em tempo real sem presença física."
  },

  /* ══════════════════════════════════════════
     PROTEÇÃO DE SISTEMAS ELÉTRICOS DE POTÊNCIA
  ══════════════════════════════════════════ */

  {
    id: 11,
    category: "protecao",
    difficulty: "easy",
    question: "Qual é a função primária de um relé de proteção em um sistema elétrico?",
    options: [
      "Aumentar a tensão de linhas de transmissão",
      "Detectar condições anormais e iniciar a abertura de disjuntores para isolar a falta",
      "Medir a qualidade da energia consumida por cargas",
      "Compensar o fator de potência do sistema"
    ],
    answer: 1,
    explanation: "O relé de proteção monitora continuamente as grandezas elétricas do sistema e, ao detectar condições de falta (curto-circuito, sobrecorrente, subtensão etc.), envia um sinal de trip para o disjuntor, isolando o elemento defeituoso para proteger equipamentos e pessoas."
  },
  {
    id: 12,
    category: "protecao",
    difficulty: "easy",
    question: "O que significa a proteção '50' na classificação ANSI/IEEE?",
    options: [
      "Relé de subtensão",
      "Relé de sobrecorrente instantâneo",
      "Relé de sobrecorrente temporizado",
      "Relé de frequência"
    ],
    answer: 1,
    explanation: "Na classificação ANSI/IEEE, a função 50 corresponde ao relé de sobrecorrente instantâneo, que opera sem intencional retardo de tempo quando a corrente ultrapassa o ajuste definido."
  },
  {
    id: 13,
    category: "protecao",
    difficulty: "easy",
    question: "Qual transformador é utilizado para alimentar os relés de corrente em subestações?",
    options: [
      "Transformador de potência (TR)",
      "Transformador de corrente (TC)",
      "Transformador de potencial (TP)",
      "Transformador de distribuição (TD)"
    ],
    answer: 1,
    explanation: "O Transformador de Corrente (TC) reduz a corrente do circuito primário para um nível padronizado (geralmente 5 A ou 1 A) compatível com os relés de proteção e medidores, garantindo o isolamento galvânico."
  },
  {
    id: 14,
    category: "protecao",
    difficulty: "medium",
    question: "A proteção diferencial de transformador (87T) atua com base em qual princípio?",
    options: [
      "Comparação da frequência na entrada e saída do transformador",
      "Comparação das correntes na entrada e saída; diferença acima do limiar indica falta interna",
      "Medição da temperatura do óleo do transformador",
      "Comparação de tensão em ambos os terminais do transformador"
    ],
    answer: 1,
    explanation: "A proteção diferencial (87T) compara as correntes no primário e secundário do transformador (devidamente compensadas). Em operação normal, a diferença é mínima. Uma diferença significativa indica falta interna, causando a atuação do relé."
  },
  {
    id: 15,
    category: "protecao",
    difficulty: "medium",
    question: "O que é o conceito de 'zona de proteção' em sistemas elétricos?",
    options: [
      "Área geográfica coberta por uma concessionária de energia",
      "Região do sistema elétrico protegida por um determinado conjunto de relés e disjuntores",
      "Faixa de servidão de linhas de transmissão",
      "Espaço mínimo de segurança em torno de equipamentos energizados"
    ],
    answer: 1,
    explanation: "Zona de proteção é a porção do sistema elétrico (barra, transformador, linha, etc.) monitorada e protegida por um conjunto específico de relés. As zonas devem ser sobrepostas para garantir que nenhum ponto fique sem proteção."
  },
  {
    id: 16,
    category: "protecao",
    difficulty: "medium",
    question: "Qual é a principal característica da proteção de distância (21)?",
    options: [
      "Mede a potência ativa na linha e atua quando ultrapassa o limite",
      "Mede a impedância vista pelo relé e atua quando está dentro de uma zona ajustada",
      "Detecta desequilíbrio de corrente entre fases",
      "Monitora a temperatura de cabos subterrâneos"
    ],
    answer: 1,
    explanation: "O relé de distância (função 21 ANSI) calcula a impedância a partir das medições de tensão e corrente. Como a impedância de uma linha é proporcional ao seu comprimento, o relé determina se a falta está dentro de sua zona de proteção e atua de forma seletiva e rápida."
  },
  {
    id: 17,
    category: "protecao",
    difficulty: "medium",
    question: "O que é o religamento automático (79) em linhas de transmissão?",
    options: [
      "A capacidade de um disjuntor abrir mais de uma vez por ciclo",
      "A função que fecha automaticamente o disjuntor após um trip, explorando que a maioria das faltas é temporária",
      "O comando manual de religação enviado pelo operador via SCADA",
      "Um tipo de proteção contra surtos de tensão"
    ],
    answer: 1,
    explanation: "Cerca de 80-90% das faltas em linhas aéreas são temporárias (galhos, raios). O religamento automático (função 79) abre o disjuntor, aguarda um tempo para o arco extinguir e fecha novamente automaticamente, restaurando o serviço sem intervenção humana."
  },
  {
    id: 18,
    category: "protecao",
    difficulty: "hard",
    question: "O que é o 'mal funcionamento' de um relé conhecido como 'operação desnecessária' (ou 'atuação indevida')?",
    options: [
      "Quando o relé opera corretamente mas o disjuntor falha em abrir",
      "Quando o relé opera na ausência de falta na sua zona de proteção",
      "Quando o relé demora mais que o esperado para atuar",
      "Quando o relé perde comunicação com o centro de controle"
    ],
    answer: 1,
    explanation: "Atuação indevida (mal funcionamento) ocorre quando o relé emite um comando de trip sem que haja falta dentro de sua zona de proteção, podendo ser causada por corrente de inrush de transformadores, oscilações de potência, medições incorretas ou ajustes inadequados."
  },
  {
    id: 19,
    category: "protecao",
    difficulty: "hard",
    question: "Na proteção de linhas de transmissão, o esquema POTT (Permissive Overreaching Transfer Trip) funciona da seguinte maneira:",
    options: [
      "O relé local atua somente se receber sinal de permissão do terminal remoto, sendo que ambos os relés devem detectar a falta",
      "O relé local envia um sinal de trip diretamente ao disjuntor remoto sem verificar o estado do relé remoto",
      "A proteção atua por subtensão em ambos os terminais simultaneamente",
      "O sistema aguarda a confirmação humana antes de enviar o trip"
    ],
    answer: 0,
    explanation: "No POTT, cada terminal envia um sinal de permissão ao outro quando detecta uma falta em zona de alcance estendido (overreach). O trip local só é liberado se a falta for detectada localmente E o sinal de permissão do terminal remoto for recebido, garantindo seletividade e velocidade."
  },
  {
    id: 20,
    category: "protecao",
    difficulty: "hard",
    question: "Por que os transformadores de corrente (TCs) utilizados em proteção diferencial de transformadores de potência precisam de compensação de defasagem angular?",
    options: [
      "Para compensar a queda de tensão nos cabos de pilotagem",
      "Porque os enrolamentos em triângulo e estrela do transformador introduzem uma defasagem de 30° entre as correntes do primário e secundário",
      "Para corrigir a saturação do núcleo magnético dos TCs",
      "Porque os relés digitais operam somente com correntes em fase"
    ],
    answer: 1,
    explanation: "Transformadores com ligação Dy (delta-estrela) introduzem uma defasagem de 30° entre as correntes do primário e secundário. Sem compensação, o relé 87T interpretaria essa defasagem como corrente diferencial, causando atuação indevida. Os relés modernos fazem essa compensação internamente por software."
  },

  /* ══════════════════════════════════════════
     TELECOMUNICAÇÕES
  ══════════════════════════════════════════ */

  {
    id: 21,
    category: "telecom",
    difficulty: "easy",
    question: "Qual é a principal vantagem da fibra óptica sobre o cabo de cobre em telecomunicações para o setor elétrico?",
    options: [
      "Menor custo de instalação",
      "Imunidade a interferências eletromagnéticas (EMI) e maior largura de banda",
      "Facilidade de emenda em campo",
      "Compatibilidade com protocolos analógicos legados"
    ],
    answer: 1,
    explanation: "A fibra óptica transmite dados por luz, sendo imune a interferências eletromagnéticas — algo crítico em subestações de alta tensão. Além disso, oferece altíssima largura de banda e baixa atenuação em longas distâncias."
  },
  {
    id: 22,
    category: "telecom",
    difficulty: "easy",
    question: "O que significa a sigla PLC no contexto de telecomunicações do setor elétrico?",
    options: [
      "Programmable Logic Controller",
      "Power Line Carrier (comunicação pelo cabo de potência)",
      "Packet Loss Control",
      "Physical Layer Communication"
    ],
    answer: 1,
    explanation: "Em telecomunicações para energia, PLC (Power Line Carrier) é a tecnologia que utiliza a própria linha de transmissão de energia como meio de comunicação, injetando sinais de alta frequência no cabo de potência por meio de acopladores capacitivos."
  },
  {
    id: 23,
    category: "telecom",
    difficulty: "easy",
    question: "O que é latência em redes de comunicação?",
    options: [
      "A capacidade máxima de transmissão de dados de um enlace",
      "O atraso de tempo entre o envio e o recebimento de um dado",
      "O número de erros por segundo em um canal digital",
      "A distância máxima entre dois repetidores de fibra"
    ],
    answer: 1,
    explanation: "Latência é o tempo decorrido desde o envio de um pacote até sua recepção pelo destinatário. Em aplicações críticas como proteção de sistemas elétricos, a latência deve ser mínima (tipicamente < 4 ms para esquemas de proteção de linha)."
  },
  {
    id: 24,
    category: "telecom",
    difficulty: "medium",
    question: "Qual protocolo é definido pela norma IEC 61850 para comunicação de alta velocidade entre IEDs dentro de uma subestação?",
    options: [
      "GOOSE (Generic Object Oriented Substation Event)",
      "Modbus TCP",
      "DNP3 over TCP/IP",
      "IEC 60870-5-104"
    ],
    answer: 0,
    explanation: "O GOOSE (IEC 61850-8-1) é uma mensagem multicast de altíssima velocidade usada para comunicação entre IEDs na subestação, com latência típica inferior a 4 ms. É essencial para funções de proteção e automação que exigem resposta em tempo real."
  },
  {
    id: 25,
    category: "telecom",
    difficulty: "medium",
    question: "O que é um enlace SDH (Synchronous Digital Hierarchy)?",
    options: [
      "Um protocolo de roteamento IP para redes de energia",
      "Uma tecnologia de transmissão digital síncrona em alta capacidade usada em backbones de telecomunicações",
      "Um sistema de comunicação por satélite para subestações remotas",
      "Um padrão de modulação de sinal para PLC"
    ],
    answer: 1,
    explanation: "SDH é uma tecnologia de transmissão digital síncrona padronizada (ITU-T G.707) que organiza múltiplos canais em frames hierárquicos. Muito utilizada em backbones de operadoras e concessionárias de energia por sua alta capacidade, confiabilidade e gerenciabilidade."
  },
  {
    id: 26,
    category: "telecom",
    difficulty: "medium",
    question: "Qual é a função do protocolo NTP (Network Time Protocol) em sistemas de automação de subestações?",
    options: [
      "Transferir arquivos de configuração entre IEDs",
      "Sincronizar o relógio de todos os dispositivos da rede para um tempo comum de referência",
      "Monitorar a disponibilidade de links de comunicação",
      "Criptografar comunicações entre subestações"
    ],
    answer: 1,
    explanation: "O NTP sincroniza os relógios de dispositivos em rede com uma fonte de tempo precisa (geralmente GPS). Em subestações, a sincronização temporal é essencial para correlacionar eventos de proteção, gerar registros de distúrbios e comunicar timestamps precisos via GOOSE e Sampled Values."
  },
  {
    id: 27,
    category: "telecom",
    difficulty: "medium",
    question: "O cabo OPGW (Optical Ground Wire) combina quais duas funções em linhas de transmissão?",
    options: [
      "Condução de corrente de carga e proteção contra raios",
      "Cabo para-raios e canal de comunicação por fibra óptica",
      "Medição de corrente e transmissão de dados de telemetria",
      "Compensação reativa e proteção de terra"
    ],
    answer: 1,
    explanation: "O OPGW é um cabo que combina o para-raios (cabo de guarda) tradicional com fibras ópticas em seu núcleo. Assim, a mesma infraestrutura que protege a linha contra descargas atmosféricas também serve como backbone de comunicação de alta capacidade."
  },
  {
    id: 28,
    category: "telecom",
    difficulty: "hard",
    question: "Na norma IEC 61850, o que representa um 'Logical Node' (LN)?",
    options: [
      "Um nó físico de rede (switch ou roteador) na subestação",
      "A menor parte funcional de um IED que troca dados com outros dispositivos, representando uma função de proteção ou controle",
      "Um ponto de medição analógico de um transformador de potência",
      "Um servidor de banco de dados de eventos de subestação"
    ],
    answer: 1,
    explanation: "Na IEC 61850, Logical Node (LN) é a menor entidade funcional que pode ser distribuída entre dispositivos. Cada LN representa uma função específica (ex: PDIS = proteção de distância, XCBR = disjuntor) e define os dados e serviços que disponibiliza, permitindo interoperabilidade entre IEDs de diferentes fabricantes."
  },
  {
    id: 29,
    category: "telecom",
    difficulty: "hard",
    question: "Qual é a diferença entre fibra monomodo (SM) e multimodo (MM) em termos de aplicação em subestações?",
    options: [
      "SM usa laser infravermelho; MM usa LEDs; ambas têm a mesma distância máxima",
      "SM permite maiores distâncias (dezenas de km) com menor dispersão; MM é usada em curtas distâncias (até ~550 m) dentro de subestações",
      "MM é mais resistente a interferências eletromagnéticas que SM",
      "SM e MM diferem apenas no custo, não nas características técnicas"
    ],
    answer: 1,
    explanation: "Fibra monomodo (núcleo ~9 µm) permite apenas um modo de propagação, resultando em menor dispersão e possibilidade de enlaces de dezenas de quilômetros — ideal para interligação entre subestações. Fibra multimodo (núcleo ~50-62,5 µm) é usada dentro das subestações (links curtos) por seu menor custo de conectores e transceivers."
  },
  {
    id: 30,
    category: "telecom",
    difficulty: "hard",
    question: "O protocolo MPLS (Multiprotocol Label Switching) é utilizado em redes de telecomunicações do setor elétrico principalmente para:",
    options: [
      "Substituir o protocolo IP por um mais seguro",
      "Criar VPNs e garantir qualidade de serviço (QoS) para tráfego crítico como proteção e SCADA em redes convergidas",
      "Aumentar a velocidade física dos enlaces de fibra óptica",
      "Criptografar as mensagens GOOSE entre IEDs"
    ],
    answer: 1,
    explanation: "O MPLS permite criar circuitos virtuais (LSPs) sobre redes IP, garantindo QoS com priorização de tráfego crítico (proteção, SCADA) sobre tráfego não crítico (voz, dados administrativos). Possibilita também criar VPNs para segmentação lógica da rede de telecomunicações da concessionária."
  }

];
