const QUESTIONS_DB = [
  {
    id: 1,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um engenheiro de rede precisa construir uma arquitetura de nuvem híbrida conectando redes locais à Nuvem AWS usando o AWS Direct Connect. A empresa possui algumas VPCs em uma única região da AWS e espera aumentar o número de VPCs para centenas ao longo do tempo. Qual serviço ou recurso da AWS o engenheiro deve usar para simplificar e dimensionar essa conectividade à medida que o número de VPCs aumenta?",
    options: [
      "AWS Transit Gateway",
      "Amazon Route 53",
      "VPC endpoints",
      "AWS Secrets Manager"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Transit Gateway atua como um hub central de trânsito de rede que interconecta centenas de VPCs e redes locais (via Direct Connect ou VPN) em uma topologia hub-and-spoke escalável.",
      incorrect: {
        1: "Amazon Route 53 é um serviço gerenciado de DNS e registro de domínios.",
        2: "VPC endpoints conectam uma VPC de forma privada a serviços da AWS sem usar a internet, mas não escalam o roteamento entre centenas de VPCs e redes locais.",
        3: "AWS Secrets Manager é usado para armazenar e rotacionar credenciais e segredos de aplicativos."
      }
    }
  },
  {
    id: 2,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja estabelecer um cronograma para a rotação das credenciais dos usuários do banco de dados. Qual serviço da AWS oferecerá suporte a esse requisito com a MENOS sobrecarga operacional?",
    options: [
      "AWS Secrets Manager",
      "AWS License Manager",
      "AWS Systems Manager",
      "AWS Managed Services"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Secrets Manager permite armazenar, gerenciar e rotacionar automaticamente credenciais de bancos de dados com o mínimo de sobrecarga operacional.",
      incorrect: {
        1: "O AWS License Manager gerencia licenças de software de fornecedores como Microsoft e Oracle.",
        2: "O AWS Systems Manager (Parameter Store) armazena parâmetros e segredos, mas não realiza rotação automática nativa sem código customizado no AWS Lambda.",
        3: "O AWS Managed Services é um serviço de operação gerenciada de infraestrutura em nome do cliente."
      }
    }
  },
  {
    id: 3,
    domain: "Segurança e Conformidade",
    question: "Qual serviço AWS é usado para fornecer criptografia para Amazon EBS?",
    options: [
      "AWS Config",
      "AWS Certificate Manager",
      "AWS KMS",
      "AWS Systems Manager"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Key Management Service (AWS KMS) cria e gerencia as chaves de criptografia utilizadas para criptografar volumes e snapshots do Amazon EBS em repouso.",
      incorrect: {
        0: "O AWS Config avalia e audita configurações de recursos da AWS ao longo do tempo.",
        1: "O AWS Certificate Manager (ACM) provisiona e gerencia certificados SSL/TLS públicos e privados.",
        3: "O AWS Systems Manager centraliza insights operacionais e automação de tarefas em instâncias."
      }
    }
  },
  {
    id: 4,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja gerenciar seus recursos da Nuvem AWS por meio de uma interface web. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "AWS Cloud9",
      "AWS CLI",
      "AWS Management Console",
      "AWS SDK"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Management Console é a interface gráfica baseada na web para acessar e gerenciar os serviços da AWS.",
      incorrect: {
        0: "O AWS Cloud9 é um ambiente de desenvolvimento integrado (IDE) baseado em nuvem.",
        1: "A AWS CLI é uma ferramenta de linha de comando para gerenciar serviços via terminal.",
        3: "O AWS SDK fornece bibliotecas para integrar serviços da AWS diretamente no código de aplicações."
      }
    }
  },
  {
    id: 5,
    domain: "Conceitos de Nuvem",
    question: "Quais das opções a seguir são vantagens da Nuvem AWS? (Escolha dois.)",
    options: [
      "Foco no gerenciamento da infraestrutura de hardware",
      "Lançar globalmente em minutos",
      "Elevadas economias de escala",
      "Superprovisão para garantir capacidade",
      "Trocar despesas variáveis por despesas de capital"
    ],
    correctAnswers: [1, 2],
    explanation: {
      correct: "Duas das seis vantagens principais da computação em nuvem AWS são: alcançar elevadas economias de escala (preços menores pelo uso agregado global) e implantar aplicações globalmente em minutos.",
      incorrect: {
        0: "Na nuvem, você deixa de gastar dinheiro gerenciando data centers e hardware.",
        3: "Na nuvem, você para de adivinhar ou superprovisionar capacidade, ajustando sob demanda.",
        4: "A vantagem é exatamente o oposto: trocar despesas de capital (CapEx) por despesas variáveis (OpEx)."
      }
    }
  },
  {
    id: 6,
    domain: "Conceitos de Nuvem",
    question: "Qual benefício da Nuvem AWS é demonstrado pela capacidade de uma arquitetura de resistir a falhas com tempo de inatividade mínimo?",
    options: [
      "Escalabilidade",
      "Alta disponibilidade",
      "Elasticidade",
      "Agilidade"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Alta disponibilidade refere-se à capacidade de um sistema permanecer operacional e acessível mesmo diante de falhas de componentes, com tempo de inatividade mínimo.",
      incorrect: {
        0: "Escalabilidade é a capacidade de crescer para atender ao aumento da demanda.",
        2: "Elasticidade é a capacidade de expandir e retrair recursos automaticamente conforme a carga muda.",
        3: "Agilidade é a rapidez para desenvolver, testar e lançar novos recursos de TI."
      }
    }
  },
  {
    id: 7,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um desenvolvedor precisa manter uma infraestrutura de ambiente de desenvolvimento e uma infraestrutura de ambiente de produção de forma repetível. Qual serviço AWS o desenvolvedor deve usar para atender a esses requisitos?",
    options: [
      "AWS Ground Station",
      "AWS IoT Device Defender",
      "AWS Shield",
      "AWS CloudFormation"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS CloudFormation permite modelar e provisionar toda a infraestrutura como código (IaC) usando templates YAML ou JSON, garantindo ambientes idênticos e repetíveis.",
      incorrect: {
        0: "AWS Ground Station controla comunicações com satélites.",
        1: "AWS IoT Device Defender audita configurações de segurança em dispositivos IoT.",
        2: "AWS Shield oferece proteção gerenciada contra ataques DDoS."
      }
    }
  },
  {
    id: 8,
    domain: "Segurança e Conformidade",
    question: "Qual tarefa é de responsabilidade do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Configurar firewalls e redes.",
      "Aplicar patch no sistema operacional das instâncias do Amazon RDS.",
      "Manter a segurança da Nuvem AWS.",
      "Implementar controles físicos e ambientais."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O cliente é responsável pela segurança 'na' nuvem, o que inclui configurar regras de rede, Security Groups, Network ACLs e firewalls.",
      incorrect: {
        1: "Como o Amazon RDS é um serviço gerenciado, a AWS aplica patches no sistema operacional subjacente.",
        2: "A segurança 'da' nuvem (infraestrutura global) é responsabilidade da AWS.",
        3: "Controles físicos e ambientais dos data centers são responsabilidade exclusiva da AWS."
      }
    }
  },
  {
    id: 9,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS ajuda a fornecer aplicativos altamente disponíveis com failover rápido para arquiteturas multirregionais e multi-AZ?",
    options: [
      "AWS Direct Connect",
      "AWS Shield",
      "AWS Global Accelerator",
      "AWS WAF"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Global Accelerator utiliza endereços IP estáticos anycast e a rede global da AWS para rotear o tráfego ao endpoint íntegro mais próximo, oferecendo failover instantâneo entre regiões e AZs.",
      incorrect: {
        0: "AWS Direct Connect estabelece uma conexão de rede dedicada entre um data center local e a AWS.",
        1: "AWS Shield protege aplicações contra ataques DDoS.",
        3: "AWS WAF filtra tráfego HTTP/HTTPS malicioso na camada de aplicação."
      }
    }
  },
  {
    id: 10,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa possui um conjunto de aplicativos de comércio eletrônico. Os aplicativos precisam ser capazes de enviar mensagens entre si. Qual serviço AWS atende a esse requisito?",
    options: [
      "Elastic Load Balancing",
      "Amazon Simple Queue Service (Amazon SQS)",
      "AWS Auto Scaling",
      "Amazon Kinesis Data Streams"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon SQS é um serviço totalmente gerenciado de filas de mensagens que permite desacoplar e enviar mensagens de forma assíncrona entre microsserviços e aplicativos.",
      incorrect: {
        0: "Elastic Load Balancing distribui o tráfego de rede recebido entre múltiplos destinos.",
        2: "AWS Auto Scaling ajusta automaticamente a capacidade computacional conforme a demanda.",
        3: "Amazon Kinesis Data Streams é usado para ingestão e análise de fluxos contínuos de dados em tempo real."
      }
    }
  },
  {
    id: 11,
    domain: "Faturamento, Preços e Suporte",
    question: "Quais são os benefícios do faturamento consolidado para serviços de nuvem AWS? (Escolha dois.)",
    options: [
      "Custo personalizado e criação de orçamento de uso",
      "Uma fatura para várias contas",
      "Descontos por volume",
      "Opções de parcelamento",
      "Uma taxa adicional mínima para uso"
    ],
    correctAnswers: [1, 2],
    explanation: {
      correct: "O faturamento consolidado (via AWS Organizations) unifica a cobrança de várias contas em uma única fatura e soma o uso de todas elas para atingir faixas de descontos por volume.",
      incorrect: {
        0: "Criação de orçamentos e alertas é feita pelo AWS Budgets, não pelo faturamento consolidado.",
        3: "A AWS não oferece parcelamento de faturas mensais de consumo.",
        4: "O faturamento consolidado é gratuito e não cobra taxa adicional."
      }
    }
  },
  {
    id: 12,
    domain: "Segurança e Conformidade",
    question: "Um usuário deseja revisar todos os buckets do Amazon S3 com ACLs e políticas de bucket do S3 no console do S3. Qual serviço ou recurso da AWS atenderá a esse requisito?",
    options: [
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "S3 Storage Lens",
      "S3 Multi-Region Access Points",
      "Access Analyzer for S3"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O IAM Access Analyzer for S3 analisa e revisa políticas de bucket e ACLs diretamente no console do S3 para identificar buckets públicos ou compartilhados externamente.",
      incorrect: {
        0: "O IAM Identity Center gerencia acesso único (SSO) para usuários em várias contas.",
        1: "O S3 Storage Lens fornece métricas de uso e otimização de armazenamento.",
        2: "O S3 Multi-Region Access Points fornece um endpoint global para rotear solicitações entre buckets em várias regiões."
      }
    }
  },
  {
    id: 13,
    domain: "Segurança e Conformidade",
    question: "Qual é o melhor recurso para um usuário encontrar informações e relatórios relacionados à conformidade sobre a AWS?",
    options: [
      "AWS Artifact",
      "AWS Marketplace",
      "AWS Support",
      "Amazon Inspector"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Artifact é o portal central de autoatendimento para baixar relatórios de auditoria e certificações de conformidade (ISO, SOC, PCI) da AWS.",
      incorrect: {
        1: "O AWS Marketplace é um catálogo digital para comprar e implantar software de terceiros.",
        2: "O AWS Support fornece suporte técnico e consultoria operacional.",
        3: "O Amazon Inspector realiza varredura automatizada de vulnerabilidades em instâncias EC2 e contêineres."
      }
    }
  },
  {
    id: 14,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS permite que as empresas implantem um aplicativo próximo aos usuários finais?",
    options: [
      "Amazon Route 53",
      "AWS AppSync",
      "Amazon CloudFront",
      "AWS Auto Scaling"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O Amazon CloudFront utiliza uma rede global de locais de borda (Edge Locations) para armazenar conteúdo em cache e entregar aplicações com baixa latência próximo aos usuários finais.",
      incorrect: {
        0: "Amazon Route 53 é um serviço de DNS para roteamento de nomes de domínio.",
        1: "AWS AppSync é um serviço gerenciado de APIs GraphQL.",
        3: "AWS Auto Scaling ajusta automaticamente a capacidade dos recursos computacionais."
      }
    }
  },
  {
    id: 15,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço ou recurso da AWS melhora o desempenho da rede enviando tráfego através da infraestrutura de rede mundial da AWS?",
    options: [
      "Route table",
      "AWS Transit Gateway",
      "Amazon VPC",
      "AWS Global Accelerator"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Global Accelerator roteia o tráfego dos usuários através da rede troncal privada e global da AWS, reduzindo jitter e latência.",
      incorrect: {
        0: "Route tables definem regras de roteamento interno dentro de uma VPC.",
        1: "AWS Transit Gateway interconecta múltiplas VPCs e redes locais.",
        2: "Amazon VPC é a rede virtual isolada onde você implanta seus recursos na nuvem."
      }
    }
  },
  {
    id: 16,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS oferece armazenamento de objetos altamente durável?",
    options: [
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon FSx",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon S3"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon S3 é um serviço de armazenamento de objetos projetado para oferecer 99,999999999% (11 noves) de durabilidade.",
      incorrect: {
        0: "Amazon EBS oferece armazenamento em blocos para instâncias EC2.",
        1: "Amazon FSx oferece sistemas de arquivos gerenciados de terceiros (como Windows File Server e Lustre).",
        2: "Amazon EFS oferece armazenamento de arquivos compartilhados via protocolo NFS para Linux."
      }
    }
  },
  {
    id: 17,
    domain: "Segurança e Conformidade",
    question: "Qual responsabilidade pertence à AWS quando uma empresa hospeda seus bancos de dados em instâncias do Amazon EC2?",
    options: [
      "Instalações do sistema operacional",
      "Patches do sistema operacional",
      "Patches de software de banco de dados",
      "Backups de banco de dados"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Ao provisionar uma instância EC2, a AWS é responsável por fornecer a imagem base e instalar o sistema operacional inicial na infraestrutura virtualizada, enquanto toda manutenção posterior é do cliente.",
      incorrect: {
        1: "Aplicar patches no sistema operacional convidado da EC2 é responsabilidade do cliente.",
        2: "Atualizar o software de banco de dados instalado dentro da EC2 é responsabilidade do cliente.",
        3: "Gerenciar backups de bancos instalados manualmente em EC2 é responsabilidade do cliente."
      }
    }
  },
  {
    id: 18,
    domain: "Conceitos de Nuvem",
    question: "Quais das opções a seguir são vantagens de migrar para a Nuvem AWS? (Escolha dois.)",
    options: [
      "A capacidade de usar o modelo pré-pago.",
      "Não é mais necessário adivinhar qual capacidade será necessária.",
      "A capacidade de ter controle total sobre a infraestrutura física.",
      "A capacidade de transferir a responsabilidade por toda a segurança para a AWS.",
      "Não se preocupe mais com os controles de acesso dos usuários."
    ],
    correctAnswers: [0, 1],
    explanation: {
      correct: "Na nuvem AWS você paga apenas pelo que consome (modelo pré-pago / pay-as-you-go) e elimina a necessidade de adivinhar a capacidade futura antecipadamente.",
      incorrect: {
        2: "O controle físico dos data centers pertence exclusivamente à AWS.",
        3: "A segurança é uma responsabilidade compartilhada entre a AWS e o cliente.",
        4: "O controle de acesso de usuários (IAM) continua sendo responsabilidade crítica do cliente."
      }
    }
  },
  {
    id: 19,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS é um serviço de armazenamento em nuvem híbrida que fornece aos usuários locais acesso a armazenamento em nuvem praticamente ilimitado?",
    options: [
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon S3 Glacier",
      "AWS DataSync",
      "AWS Storage Gateway"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Storage Gateway conecta ambientes locais (on-premises) ao armazenamento em nuvem da AWS com cache local de baixa latência.",
      incorrect: {
        0: "Amazon EBS fornece volumes de bloco anexados a instâncias EC2 na nuvem.",
        1: "Amazon S3 Glacier é uma classe de armazenamento para arquivamento frio de longo prazo.",
        2: "AWS DataSync automatiza a transferência em massa de dados entre armazenamento local e AWS, não fornecendo acesso contínuo híbrido."
      }
    }
  },
  {
    id: 20,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa planeja migrar para a AWS e deseja criar estimativas de custos para seus casos de uso da AWS. Qual serviço ou ferramenta da AWS a empresa pode usar para atender a esses requisitos?",
    options: [
      "AWS Cost Explorer",
      "AWS Pricing Calculator",
      "Amazon CloudWatch",
      "AWS Budgets"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "A AWS Pricing Calculator permite modelar arquiteturas e estimar os custos mensais antes de provisionar os recursos na AWS.",
      incorrect: {
        0: "AWS Cost Explorer analisa gastos históricos e atuais já incorridos.",
        2: "Amazon CloudWatch monitora métricas de desempenho e logs operacionais.",
        3: "AWS Budgets define orçamentos e envia alertas quando os gastos ultrapassam limites."
      }
    }
  },
  {
    id: 21,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual ferramenta um desenvolvedor deve usar para integrar recursos de serviços da AWS diretamente em um aplicativo?",
    options: [
      "AWS Lambda",
      "AWS Batch",
      "AWS Software Development Kit (SDK)",
      "AWS CodeDeploy"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS SDK fornece bibliotecas nativas em diversas linguagens (Python, JavaScript, Java, C#) para chamar APIs da AWS diretamente do código da aplicação.",
      incorrect: {
        0: "AWS Lambda executa código serverless em resposta a eventos.",
        1: "AWS Batch gerencia e executa trabalhos de computação em lote.",
        3: "AWS CodeDeploy automatiza a implantação de código em instâncias e servidores."
      }
    }
  },
  {
    id: 22,
    domain: "Conceitos de Nuvem",
    question: "Qual das alternativas a seguir é um princípio de design recomendado do AWS Well-Architected Framework?",
    options: [
      "Reduza o tempo de inatividade fazendo alterações na infraestrutura com pouca frequência e em grandes incrementos.",
      "Aprenda a melhorar com as falhas operacionais.",
      "Use design de aplicativo monolítico para centralização.",
      "Invista tempo para configurar a infraestrutura manualmente."
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Aprender com todas as falhas operacionais e compartilhar as lições entre as equipes é um princípio central do pilar de Excelência Operacional.",
      incorrect: {
        0: "A recomendação é fazer alterações pequenas, frequentes e reversíveis.",
        2: "A AWS recomenda arquiteturas desacopladas e microsserviços, evitando monolitos rígidos.",
        3: "A infraestrutura deve ser automatizada como código (IaC), nunca configurada manualmente."
      }
    }
  },
  {
    id: 23,
    domain: "Segurança e Conformidade",
    question: "Usar o AWS Identity and Access Management (IAM) para conceder acesso apenas aos recursos necessários para executar uma tarefa é um conceito conhecido como:",
    options: [
      "Acesso simbólico.",
      "Acesso restrito.",
      "Acesso conforme necessário.",
      "Acesso com privilégios mínimos."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O princípio de privilégios mínimos (Least Privilege) consiste em conceder apenas as permissões estritamente necessárias para realizar uma atividade.",
      incorrect: {
        0: "Termo inexistente na terminologia de segurança da AWS.",
        1: "Não é o nome oficial da prática recomendada do IAM.",
        2: "Refere-se a modelos temporários (Just-in-Time), não à definição clássica do IAM."
      }
    }
  },
  {
    id: 24,
    domain: "Segurança e Conformidade",
    question: "Qual serviço ou ferramenta da AWS pode ser usado para configurar um firewall para controlar o tráfego que entra e sai de uma sub-rede Amazon VPC?",
    options: [
      "Network ACL",
      "AWS WAF",
      "Security group",
      "AWS Firewall Manager"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A Network ACL (NACL) atua como um firewall sem estado (stateless) no nível da sub-rede, filtrando todo o tráfego de entrada e saída.",
      incorrect: {
        1: "AWS WAF protege aplicações web na camada HTTP/HTTPS contra ataques como SQL Injection.",
        2: "Security Group atua como firewall com estado (stateful) no nível da instância (interface de rede), não da sub-rede.",
        3: "AWS Firewall Manager gerencia regras de firewall centralmente entre várias contas."
      }
    }
  },
  {
    id: 25,
    domain: "Segurança e Conformidade",
    question: "Qual serviço da AWS é usado para rastrear, registrar e auditar alterações de configuração feitas nos recursos da AWS?",
    options: [
      "AWS Config",
      "AWS Shield",
      "AWS IAM",
      "Amazon Inspector"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Config registra continuamente o histórico de configurações dos recursos da AWS e avalia se estão em conformidade com as regras definidas.",
      incorrect: {
        1: "AWS Shield protege contra ataques DDoS.",
        2: "AWS IAM gerencia usuários, grupos, funções e permissões.",
        3: "Amazon Inspector analisa instâncias e imagens em busca de vulnerabilidades de software."
      }
    }
  },
  {
    id: 26,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja operar um data warehouse para analisar dados sem gerenciar a infraestrutura do data warehouse. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "Amazon Aurora",
      "Amazon RDS",
      "AWS Lambda",
      "Amazon Redshift Serverless"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Redshift é o serviço de Data Warehouse da AWS, e a modalidade Serverless permite executar consultas analíticas sem provisionar ou gerenciar clusters.",
      incorrect: {
        0: "Amazon Aurora é um banco de dados relacional transacional (OLTP), não um data warehouse.",
        1: "Amazon RDS gerencia bancos de dados relacionais transacionais (OLTP).",
        2: "AWS Lambda é um serviço de computação serverless para execução de código orientado a eventos."
      }
    }
  },
  {
    id: 27,
    domain: "Faturamento, Preços e Suporte",
    question: "Como a computação em nuvem AWS ajuda as empresas a reduzir custos? (Escolha dois.)",
    options: [
      "A AWS cobra os mesmos preços pelos serviços em todas as regiões da AWS.",
      "A AWS oferece descontos para instâncias do Amazon EC2 que permanecem inativas por mais de uma semana.",
      "A AWS não cobra pelos dados enviados da Nuvem AWS para a Internet.",
      "A AWS elimina muitos dos custos de construção e manutenção de data centers locais.",
      "A AWS permite que a capacidade seja ajustada sob demanda."
    ],
    correctAnswers: [3, 4],
    explanation: {
      correct: "A nuvem reduz custos ao eliminar despesas de capital com data centers físicos e permitir escalar recursos sob demanda, pagando apenas pelo uso real.",
      incorrect: {
        0: "Os preços variam entre regiões devido a impostos, energia e infraestrutura local.",
        1: "Instâncias EC2 paradas ou ociosas não ganham descontos automáticos; o ideal é desligá-las ou redimensioná-las.",
        2: "A transferência de dados de saída (Data Transfer Out) para a internet é cobrada."
      }
    }
  },
  {
    id: 28,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja conceder aos usuários de uma conta da AWS acesso a recursos de outra conta da AWS. Os usuários atualmente não têm permissão para acessar os recursos. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "Função do IAM",
      "IAM tag",
      "Analisador de acesso IAM",
      "Grupo do IAM"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Uma Função do IAM (IAM Role) permite delegar acesso seguro e temporário entre diferentes contas da AWS (cross-account access).",
      incorrect: {
        1: "IAM tags são rótulos de metadados usados para organização e controle de acesso baseado em atributos.",
        2: "IAM Access Analyzer identifica recursos compartilhados externamente, mas não concede acesso.",
        3: "Grupos do IAM organizam usuários apenas dentro da mesma conta AWS."
      }
    }
  },
  {
    id: 29,
    domain: "Segurança e Conformidade",
    question: "Qual tarefa é de responsabilidade da AWS ao usar os serviços da AWS?",
    options: [
      "Criação de regras de grupo de segurança para acesso de saída",
      "Aplicação de patches do sistema operacional Amazon EC2",
      "Manutenção de controles físicos e ambientais",
      "Gerenciamento de permissões de usuário IAM"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "A AWS é integralmente responsável pela segurança física dos data centers, incluindo controle de acesso físico, energia e climatização.",
      incorrect: {
        0: "Configurar regras de Security Groups é responsabilidade do cliente.",
        1: "Aplicar patches no SO convidado de instâncias EC2 é responsabilidade do cliente.",
        3: "Gerenciar usuários, senhas e políticas no IAM é responsabilidade do cliente."
      }
    }
  },
  {
    id: 30,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa está executando uma carga de trabalho na Nuvem AWS. Qual prática recomendada da AWS garante a arquitetura MAIS econômica para a carga de trabalho?",
    options: [
      "Redimensionamento",
      "Loose coupling",
      "Redundância",
      "Cache"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O redimensionamento (Right-sizing) consiste em escolher os tipos e tamanhos de instâncias mais adequados à demanda real, evitando pagar por capacidade ociosa.",
      incorrect: {
        1: "Loose coupling (acoplamento fraco) aumenta a resiliência e escalabilidade da arquitetura.",
        2: "Redundância aumenta a alta disponibilidade e tolerância a falhas.",
        3: "Cache melhora a latência e o desempenho de leitura."
      }
    }
  },
  {
    id: 31,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está usando um serviço de terceiros para fazer backup de 10 TB de dados em uma biblioteca de fitas. O servidor de backup local está ficando sem espaço. A empresa deseja usar os serviços da AWS para backups sem alterar seus fluxos de trabalho de backup existentes. Qual serviço AWS a empresa deve usar para atender a esses requisitos?",
    options: [
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS Lambda",
      "Amazon Elastic Block Store (Amazon EBS)",
      "AWS Storage Gateway"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Storage Gateway (na modalidade Tape Gateway) emula uma biblioteca de fitas virtuais (VTL), permitindo manter os softwares e fluxos de backup locais intactos enviando dados ao S3/Glacier.",
      incorrect: {
        0: "Amazon ECS é um serviço de orquestração de contêineres.",
        1: "AWS Lambda é computação serverless para execução de código.",
        2: "Amazon EBS fornece volumes de armazenamento em blocos para instâncias EC2."
      }
    }
  },
  {
    id: 32,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual ferramenta da AWS oferece aos usuários a capacidade de planejar o uso do serviço, os custos do serviço e as reservas de instâncias, além de permitir que definam alertas personalizados quando seus custos ou uso excederem os limites estabelecidos?",
    options: [
      "Relatórios de instâncias reservadas",
      "Cost Explorer",
      "AWS Cost and Usage Report",
      "AWS Budgets"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Budgets permite definir orçamentos personalizados de custo, uso e cobertura de reservas, disparando alertas por e-mail ou SNS quando os limites são ultrapassados.",
      incorrect: {
        0: "Relatórios de RI mostram apenas a utilização de instâncias reservadas, sem alertas de orçamento geral.",
        1: "Cost Explorer permite visualizar e analisar custos históricos e previsões, mas os alertas de limite pertencem ao AWS Budgets.",
        2: "AWS Cost and Usage Report gera arquivos CSV/Parquet detalhados de faturamento no S3."
      }
    }
  },
  {
    id: 33,
    domain: "Segurança e Conformidade",
    question: "Quais tarefas são de responsabilidade do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS? (Escolha dois.)",
    options: [
      "Corrigir instâncias de banco de dados do Amazon RDS.",
      "Estabelecer a infra-estrutura global.",
      "Configurar credenciais do IAM.",
      "Locais de borda seguros.",
      "Execute a criptografia de dados do lado do cliente."
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "O cliente é responsável pelo gerenciamento de identidades e credenciais no IAM e pela criptografia dos seus dados antes de enviá-los à nuvem (lado do cliente).",
      incorrect: {
        0: "Aplicar patches no motor do banco de dados gerenciado Amazon RDS é responsabilidade da AWS.",
        1: "Construir e manter regiões, AZs e infraestrutura global é responsabilidade da AWS.",
        3: "Proteger fisicamente os Edge Locations é responsabilidade da AWS."
      }
    }
  },
  {
    id: 34,
    domain: "Segurança e Conformidade",
    question: "Um desenvolvedor foi contratado por uma grande empresa e precisa de credenciais da AWS. Quais são as melhores práticas de segurança que devem ser seguidas? (Escolha dois.)",
    options: [
      "Conceda ao desenvolvedor acesso apenas aos recursos da AWS necessários para executar o trabalho.",
      "Adicione o desenvolvedor ao grupo de administradores no AWS IAM.",
      "Configure uma política de senha que garanta que a senha do desenvolvedor não possa ser alterada.",
      "Compartilhe as credenciais do usuário raiz da conta AWS com o desenvolvedor.",
      "Certifique-se de que a política de senha da conta exija um comprimento mínimo."
    ],
    correctAnswers: [0, 4],
    explanation: {
      correct: "As boas práticas do IAM exigem aplicar o princípio de menor privilégio (apenas os recursos necessários) e impor uma política de senhas forte com comprimento mínimo.",
      incorrect: {
        1: "Conceder acesso administrativo amplo viola o princípio de menor privilégio.",
        2: "Os usuários devem poder alterar suas próprias senhas e rotacioná-las regularmente.",
        3: "As credenciais do usuário raiz (root) nunca devem ser compartilhadas."
      }
    }
  },
  {
    id: 35,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa tem várias contas da AWS que incluem cargas de trabalho de computação que não podem ser interrompidas. A empresa deseja obter descontos de faturamento com base no uso dos serviços AWS pela empresa. Qual recurso ou opção de compra da AWS atenderá a esses requisitos?",
    options: [
      "Preços pré-pagos",
      "Marcação de recursos",
      "Instâncias spot",
      "Faturamento consolidado"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O faturamento consolidado agrega o consumo de todas as contas da organização para qualificar a empresa a descontos por volume.",
      incorrect: {
        0: "Preços pré-pagos (On-Demand) cobram a tarifa padrão sem descontos agregados entre contas.",
        1: "Marcação de recursos (Tags) serve para organizar e alocar custos, não para gerar descontos.",
        2: "Instâncias Spot podem ser interrompidas pela AWS a qualquer momento, violando o requisito da carga de trabalho."
      }
    }
  },
  {
    id: 36,
    domain: "Segurança e Conformidade",
    question: "Um usuário deseja permitir que aplicativos em execução em uma instância do Amazon EC2 façam chamadas para outros serviços da AWS. O acesso concedido deve ser seguro. Qual serviço ou recurso da AWS deve ser usado?",
    options: [
      "Chaves SSH do usuário IAM",
      "AWS Firewall Manager",
      "Security groups",
      "Funções do IAM"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Associar uma Função do IAM (IAM Role) à instância EC2 fornece credenciais temporárias e rotacionadas automaticamente, evitando armazenar chaves fixas no código.",
      incorrect: {
        0: "Chaves SSH são usadas apenas para acesso remoto ao terminal Linux, não para permissões de API da AWS.",
        1: "AWS Firewall Manager gerencia regras de firewall em múltiplas contas.",
        2: "Security Groups controlam tráfego de rede (portas e IPs), não permissões de API."
      }
    }
  },
  {
    id: 37,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja um servidor de arquivos Windows totalmente gerenciado para seus aplicativos baseados em Windows. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "Amazon FSx",
      "Amazon EMR",
      "Serviço Amazon Elastic Kubernetes (Amazon EKS)",
      "Amazon Elastic Container Service (Amazon ECS)"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon FSx for Windows File Server oferece armazenamento de arquivos totalmente gerenciado baseado no Windows Server com suporte nativo ao protocolo SMB e Active Directory.",
      incorrect: {
        1: "Amazon EMR é uma plataforma gerenciada de big data (Hadoop/Spark).",
        2: "Amazon EKS é um serviço gerenciado de Kubernetes para contêineres.",
        3: "Amazon ECS é um orquestrador de contêineres da AWS."
      }
    }
  },
  {
    id: 38,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja migrar sua carga de trabalho local do NFS para a AWS. Qual tipo de AWS Storage Gateway a empresa deve usar para atender a esse requisito?",
    options: [
      "Gateway de fita",
      "Gateway de arquivos Amazon S3",
      "Gateway de volume",
      "Gateway de arquivos Amazon FSx"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon S3 File Gateway permite que aplicações locais armazenem e acessem arquivos como objetos no Amazon S3 utilizando protocolos padrão como NFS e SMB.",
      incorrect: {
        0: "Gateway de fita é destinado a backups em fitas virtuais.",
        2: "Gateway de volume apresenta volumes de armazenamento em bloco via protocolo iSCSI.",
        3: "Gateway de arquivos Amazon FSx é otimizado para compartilhamentos Windows (SMB) no FSx for Windows File Server."
      }
    }
  },
  {
    id: 39,
    domain: "Segurança e Conformidade",
    question: "Uma empresa precisa rastrear a atividade em suas contas da AWS e saber quando uma chamada de API é feita em seus recursos da AWS. Qual ferramenta ou serviço da AWS pode ser usado para atender a esses requisitos?",
    options: [
      "Amazon CloudWatch",
      "AWS CloudTrail",
      "Amazon Inspector",
      "AWS IAM"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS CloudTrail registra, monitora e audita todas as chamadas de API e eventos de governança realizados na conta AWS.",
      incorrect: {
        0: "Amazon CloudWatch monitora métricas de desempenho e logs de aplicações/infraestrutura.",
        2: "Amazon Inspector verifica vulnerabilidades de software.",
        3: "AWS IAM gerencia identidades e permissões de acesso."
      }
    }
  },
  {
    id: 40,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa possui um aplicativo ininterrupto executado em instâncias do Amazon EC2. O aplicativo processa constantemente um backlog de arquivos em uma fila do Amazon Simple Queue Service (Amazon SQS). Espera-se que esse uso continue a crescer por anos. Qual é o modelo de compra de instância EC2 MAIS econômico para atender a esses requisitos?",
    options: [
      "Instâncias sob demanda",
      "Hosts Dedicados",
      "Savings Plans",
      "Instâncias spot"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Para cargas de trabalho contínuas e de longo prazo (1 a 3 anos), os Savings Plans oferecem descontos de até 72% em relação ao preço sob demanda com flexibilidade de família de instância.",
      incorrect: {
        0: "Instâncias sob demanda têm o maior custo por hora para uso contínuo prolongado.",
        1: "Hosts Dedicados são servidores físicos exclusivos e possuem custo elevado.",
        3: "Instâncias Spot podem ser interrompidas pela AWS, não sendo indicadas para aplicações ininterruptas."
      }
    }
  },
  {
    id: 41,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja que um serviço AWS forneça recomendações de produtos com base nos dados de seus clientes. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "Amazon Polly",
      "Amazon Comprehend",
      "Amazon Rekognition",
      "Amazon Personalize"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Personalize é um serviço de machine learning totalmente gerenciado que cria recomendações personalizadas em tempo real com base no comportamento dos usuários.",
      incorrect: {
        0: "Amazon Polly converte texto em fala realista.",
        1: "Amazon Comprehend realiza processamento de linguagem natural (análise de sentimento e entidades).",
        2: "Amazon Rekognition analisa imagens e vídeos."
      }
    }
  },
  {
    id: 42,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa está planejando sua migração para a Nuvem AWS. A empresa está identificando suas lacunas de capacidade usando as perspectivas do AWS Cloud Adoption Framework (AWS CAF). Qual fase da jornada de transformação da nuvem inclui essas atividades de identificação?",
    options: [
      "Alinhar",
      "Escala",
      "Lançamento",
      "Visualize"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A fase Alinhar (Align) do AWS CAF concentra-se em identificar lacunas de capacidade organizacional nas seis perspectivas e criar planos de ação para superá-las.",
      incorrect: {
        1: "Escalar (Scale) foca em expandir os pilotos de produção e os benefícios de negócios em toda a organização.",
        2: "Lançar (Launch) foca na entrega de projetos piloto em produção e demonstração de valor incremental.",
        3: "Visualizar (Envision) foca em demonstrar como a nuvem ajudará a acelerar os resultados de negócios."
      }
    }
  },
  {
    id: 43,
    domain: "Segurança e Conformidade",
    question: "Uma empresa de mídia social deseja proteger seu aplicativo Web contra explorações comuns da Web, como injeções de SQL e scripts entre sites. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon GuardDuty",
      "Amazon Inspector",
      "Amazon CloudWatch",
      "AWS WAF"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS WAF (Web Application Firewall) protege aplicações web contra ataques na camada 7 (HTTP/HTTPS), incluindo SQL Injection e Cross-Site Scripting (XSS).",
      incorrect: {
        0: "Amazon GuardDuty é um serviço de detecção inteligente de ameaças na conta e rede.",
        1: "Amazon Inspector verifica vulnerabilidades de pacotes e rede em EC2 e contêineres.",
        2: "Amazon CloudWatch monitora métricas e logs de recursos."
      }
    }
  },
  {
    id: 44,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço AWS totalmente gerenciado auxilia na criação, teste e gerenciamento de imagens personalizadas do Amazon EC2?",
    options: [
      "AWS Elastic Beanstalk",
      "Amazon Machine Image (AMI)",
      "Assistente de inicialização da AWS (AWS Launch Wizard)",
      "Construtor de imagens EC2 (EC2 Image Builder)"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O EC2 Image Builder automatiza a criação, validação, atualização e distribuição de imagens personalizadas (AMIs) e imagens de contêineres.",
      incorrect: {
        0: "AWS Elastic Beanstalk é um serviço PaaS para implantação rápida de aplicações web.",
        1: "Uma AMI é o artefato/modelo estático resultante, não o serviço gerenciado de automação do ciclo de vida.",
        2: "AWS Launch Wizard guia o dimensionamento e implantação de cargas de trabalho corporativas como SAP e SQL Server."
      }
    }
  },
  {
    id: 45,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja um processo automatizado para verificar continuamente suas instâncias do Amazon EC2 em busca de vulnerabilidades de software. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Detective",
      "Amazon Inspector",
      "Amazon GuardDuty",
      "Amazon Cognito"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Inspector realiza avaliações contínuas e automatizadas de vulnerabilidades de software (CVEs) e exposição de rede em instâncias EC2 e imagens ECR.",
      incorrect: {
        0: "Amazon Detective ajuda a investigar e analisar a causa raiz de incidentes de segurança.",
        2: "Amazon GuardDuty detecta atividades maliciosas e comportamentos anômalos usando logs de DNS, CloudTrail e VPC Flow Logs.",
        3: "Amazon Cognito gerencia autenticação e autorização de usuários em aplicativos."
      }
    }
  },
  {
    id: 46,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa realizar o processamento de dados uma vez por semana, o que normalmente leva cerca de 5 horas para ser concluído. Qual serviço AWS a empresa deve usar para esta carga de trabalho?",
    options: [
      "Amazon EC2",
      "AWS CodeDeploy",
      "AWS Lambda",
      "AWS Wavelength"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon EC2 permite executar cargas de trabalho contínuas de longa duração (como 5 horas semanais), cobrando apenas pelo tempo em que a instância estiver em execução.",
      incorrect: {
        1: "AWS CodeDeploy automatiza a implantação de código em servidores.",
        2: "AWS Lambda possui tempo máximo de execução de 15 minutos por invocação.",
        3: "AWS Wavelength incorpora serviços de computação e armazenamento na borda das redes 5G."
      }
    }
  },
  {
    id: 47,
    domain: "Segurança e Conformidade",
    question: "Qual serviço ou recurso da AWS fornece informações de log do tráfego de entrada e saída em interfaces de rede em uma VPC?",
    options: [
      "Amazon CloudWatch Logs",
      "VPC Flow Logs",
      "AWS Identity and Access Management (IAM)",
      "AWS CloudTrail"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O VPC Flow Logs captura metadados sobre o tráfego IP que entra e sai das interfaces de rede em uma VPC.",
      incorrect: {
        0: "Amazon CloudWatch Logs é o serviço de armazenamento e monitoramento onde os logs são enviados, não o recurso que captura o tráfego da VPC.",
        2: "AWS IAM gerencia identidades e permissões de acesso.",
        3: "AWS CloudTrail registra chamadas de API e eventos de auditoria na conta."
      }
    }
  },
  {
    id: 48,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa planeja implantar contêineres na AWS. A empresa deseja controle total dos recursos computacionais que hospedam os contêineres. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "AWS Fargate",
      "Amazon Elastic Container Service (Amazon ECS)",
      "Serviço Amazon Elastic Kubernetes (Amazon EKS)",
      "Amazon EC2"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Quando o requisito exige controle total sobre o servidor subjacente e o sistema operacional que hospeda os contêineres, o Amazon EC2 é a escolha indicada.",
      incorrect: {
        0: "AWS Fargate é serverless e abstrai completamente o gerenciamento de servidores.",
        1: "Amazon ECS é um orquestrador gerenciado de contêineres.",
        2: "Amazon EKS é um serviço gerenciado de Kubernetes."
      }
    }
  },
  {
    id: 49,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual serviço ou recurso da AWS permite que os usuários criem novas contas da AWS, agrupem várias contas para organizar fluxos de trabalho e apliquem políticas a grupos de contas?",
    options: [
      "AWS Identity and Access Management (IAM)",
      "AWS CloudFormation",
      "AWS Organizations",
      "AWS Trusted Advisor"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Organizations permite criar contas centralmente, agrupá-las em Unidades Organizacionais (OUs), aplicar Service Control Policies (SCPs) e consolidar o faturamento.",
      incorrect: {
        0: "AWS IAM gerencia usuários e permissões dentro de uma única conta.",
        1: "AWS CloudFormation provisiona recursos de infraestrutura via templates.",
        3: "AWS Trusted Advisor fornece recomendações de melhores práticas em cinco categorias."
      }
    }
  },
  {
    id: 50,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja armazenar e recuperar arquivos no Amazon S3 para seus aplicativos locais existentes usando protocolos de sistema de arquivos padrão do setor. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Gateway de arquivos Amazon S3",
      "AWS DataSync",
      "AWS Snowball Edge",
      "AWS Transfer Family"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon S3 File Gateway fornece uma interface de arquivos local (NFS e SMB) respaldada pelo armazenamento de objetos no Amazon S3.",
      incorrect: {
        1: "AWS DataSync realiza transferência automatizada de dados em lote entre armazenamento local e nuvem.",
        2: "AWS Snowball Edge é um dispositivo físico para migração offline e computação de borda.",
        3: "AWS Transfer Family fornece transferência gerenciada de arquivos via SFTP, FTPS e FTP."
      }
    }
  },
  {
    id: 51,
    domain: "Segurança e Conformidade",
    question: "Uma empresa quer bloquear ataques de injeção de SQL. Qual serviço ou recurso da AWS a empresa deve usar para atender a esse requisito?",
    options: [
      "Security groups",
      "AWS Certificate Manager (ACM)",
      "Network ACLs",
      "AWS WAF"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS WAF inspeciona o tráfego HTTP/HTTPS e bloqueia padrões maliciosos comuns na camada de aplicação, como SQL Injection e XSS.",
      incorrect: {
        0: "Security groups filtram tráfego por IP, porta e protocolo (camadas 3 e 4), sem inspecionar payloads SQL.",
        1: "AWS Certificate Manager gerencia certificados digitais SSL/TLS.",
        2: "Network ACLs filtram tráfego no nível de sub-rede por IP e porta."
      }
    }
  },
  {
    id: 52,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja uma ferramenta unificada para fornecer um método consistente de interação com os serviços da AWS. Qual serviço ou ferramenta da AWS atenderá a esse requisito?",
    options: [
      "AWS CLI",
      "AWS Virtual Private Network (AWS VPN)",
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS Cloud9"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A AWS Command Line Interface (AWS CLI) oferece uma interface de linha de comando unificada para gerenciar e automatizar vários serviços da AWS.",
      incorrect: {
        1: "AWS VPN cria túneis criptografados entre redes locais e VPCs.",
        2: "Amazon ECS orquestra contêineres Docker.",
        3: "AWS Cloud9 é uma IDE baseada em navegador."
      }
    }
  },
  {
    id: 53,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa precisa avaliar seu ambiente AWS e fornecer recomendações de melhores práticas em cinco categorias: custo, desempenho, limites de serviço, tolerância a falhas e segurança. Qual serviço AWS a empresa pode usar para atender a esses requisitos?",
    options: [
      "AWS Shield",
      "AWS Service Catalog",
      "AWS WAF",
      "AWS Trusted Advisor"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Trusted Advisor inspeciona o ambiente da conta AWS e fornece recomendações em tempo real nessas cinco categorias.",
      incorrect: {
        0: "AWS Shield protege contra ataques DDoS.",
        1: "AWS Service Catalog permite criar e gerenciar catálogos de produtos de TI aprovados para uso interno.",
        2: "AWS WAF protege aplicações web contra exploits."
      }
    }
  },
  {
    id: 54,
    domain: "Conceitos de Nuvem",
    question: "Qual perspectiva do AWS Cloud Adoption Framework (AWS CAF) inclui recursos para gerenciamento de configuração e gerenciamento de patches?",
    options: [
      "Segurança",
      "Operações",
      "Plataforma",
      "Governança"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "A perspectiva de Operações do AWS CAF garante que os serviços em nuvem sejam entregues no nível exigido pelo negócio, abrangendo observabilidade, gerenciamento de configuração e patches.",
      incorrect: {
        0: "Segurança foca na proteção de dados, identidades e conformidade.",
        2: "Plataforma foca na arquitetura de sistemas, modernização e engenharia de dados.",
        3: "Governança foca no alinhamento estratégico, gestão de riscos e controle financeiro."
      }
    }
  },
  {
    id: 55,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa tem uma carga de trabalho de computação estável, previsível e ininterrupta. Quais opções de compra de instâncias do Amazon EC2 atendem a esses requisitos de maneira MAIS econômica? (Escolha dois.)",
    options: [
      "Instâncias sob demanda",
      "Instâncias Reservadas",
      "Instâncias spot",
      "Hosts Dedicados",
      "Savings Plans"
    ],
    correctAnswers: [1, 4],
    explanation: {
      correct: "Tanto as Instâncias Reservadas quanto os Savings Plans oferecem descontos significativos (até 72%) em troca de um compromisso de uso de 1 ou 3 anos para cargas estáveis.",
      incorrect: {
        0: "Instâncias sob demanda cobram o valor integral por hora sem desconto de compromisso.",
        2: "Instâncias Spot podem ser interrompidas pela AWS a qualquer momento.",
        3: "Hosts Dedicados são servidores físicos exclusivos de custo elevado."
      }
    }
  },
  {
    id: 56,
    domain: "Segurança e Conformidade",
    question: "Qual opção é uma responsabilidade compartilhada entre a AWS e seus clientes no modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Criptografia do lado do servidor do sistema de arquivos do aplicativo",
      "Segurança da infraestrutura física",
      "Gerenciamento de patches",
      "Configuração de sistemas operacionais de instâncias do Amazon EC2"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O gerenciamento de patches é um controle compartilhado: a AWS aplica patches na infraestrutura física e serviços gerenciados, enquanto o cliente atualiza o SO convidado e aplicativos nas instâncias EC2.",
      incorrect: {
        0: "Criptografia dos dados e arquivos da aplicação é responsabilidade do cliente.",
        1: "Segurança física dos data centers é responsabilidade exclusiva da AWS.",
        3: "Configuração do SO convidado de EC2 é responsabilidade exclusiva do cliente."
      }
    }
  },
  {
    id: 57,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa deseja migrar suas cargas de trabalho locais para a Nuvem AWS. A empresa deseja separar as cargas de trabalho para estorno em diferentes departamentos. Quais serviços ou recursos da AWS atenderão a esses requisitos? (Escolha dois.)",
    options: [
      "AWS Config",
      "Placement groups",
      "Multiple AWS accounts",
      "Faturamento consolidado (Consolidated billing)",
      "Locais de presença (Edge locations)"
    ],
    correctAnswers: [2, 3],
    explanation: {
      correct: "Usar múltiplas contas AWS isola perfeitamente os custos por departamento, e o faturamento consolidado (AWS Organizations) permite visualizar e ratear (chargeback) os gastos de cada conta em uma fatura única.",
      incorrect: {
        0: "AWS Config audita configurações de recursos.",
        1: "Placement groups controlam o posicionamento físico de instâncias EC2 para baixa latência ou dispersão.",
        4: "Edge locations são usados para cache de conteúdo do Amazon CloudFront."
      }
    }
  },
  {
    id: 58,
    domain: "Segurança e Conformidade",
    question: "Qual tarefa é de responsabilidade da AWS, de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Configurar políticas de segurança do IAM para cumprir o princípio de privilégio mínimo.",
      "Aplicar atualizações ao hipervisor Nitro.",
      "Aplique patch no sistema operacional convidado em uma instância do Amazon EC2.",
      "Habilite a criptografia do lado do cliente para objetos armazenados no Amazon S3."
    ],
    correctAnswers: [1],
    explanation: {
      correct: "A camada de virtualização (incluindo o AWS Nitro System / hipervisor) faz parte da segurança 'da' nuvem e é mantida exclusivamente pela AWS.",
      incorrect: {
        0: "Configurar políticas do IAM é responsabilidade do cliente.",
        2: "Aplicar patches no sistema operacional convidado da EC2 é responsabilidade do cliente.",
        3: "Criptografia do lado do cliente é responsabilidade do cliente."
      }
    }
  },
  {
    id: 59,
    domain: "Conceitos de Nuvem",
    question: "Qual opção é um recurso de perspectiva de negócios do AWS Cloud Adoption Framework (AWS CAF)?",
    options: [
      "Gestão de eventos",
      "Evolução da cultura",
      "Monetização de dados",
      "Arquitetura da plataforma"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "A monetização de dados (Data Monetization) é uma capacidade da perspectiva de Negócios (Business) do AWS CAF, focada em transformar dados em valor financeiro.",
      incorrect: {
        0: "Gestão de eventos pertence à perspectiva de Operações.",
        1: "Evolução da cultura pertence à perspectiva de Pessoas.",
        3: "Arquitetura da plataforma pertence à perspectiva de Plataforma."
      }
    }
  },
  {
    id: 60,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa está avaliando seu plano do AWS Business Support para determinar se o plano ainda atende às necessidades da empresa. A empresa está considerando mudar para o AWS Enterprise Support. Qual benefício adicional a empresa receberá com o AWS Enterprise Support?",
    options: [
      "Acesso por telefone, e-mail e chat para engenheiros de suporte na nuvem 24 horas por dia, 7 dias por semana",
      "Um gerente técnico de contas (TAM) designado para auxiliar no monitoramento e otimização",
      "Um conjunto completo de verificações do AWS Trusted Advisor",
      "Uma revisão consultiva e orientação de arquitetura para os aplicativos da empresa"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Um Gerente Técnico de Contas (TAM) dedicado e proativo é um diferencial exclusivo do plano AWS Enterprise Support.",
      incorrect: {
        0: "Suporte 24/7 por telefone, chat e e-mail já está incluído no plano Business Support.",
        2: "O conjunto completo de verificações do Trusted Advisor já está disponível a partir do Business Support.",
        3: "Orientação arquitetural geral já é oferecida no Business Support."
      }
    }
  },
  {
    id: 61,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual modelo de precificação interromperá uma instância do Amazon EC2 em execução se a capacidade ficar temporariamente indisponível?",
    options: [
      "Instâncias sob demanda",
      "Instâncias reservadas conversíveis",
      "Instâncias spot",
      "Instâncias reservadas padrão"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "As Instâncias Spot utilizam capacidade ociosa do EC2 com até 90% de desconto, mas podem ser interrompidas pela AWS com aviso de 2 minutos caso a capacidade seja requisitada.",
      incorrect: {
        0: "Instâncias sob demanda não são interrompidas por falta de capacidade ociosa.",
        1: "Instâncias reservadas garantem capacidade quando associadas a uma Zona de Disponibilidade.",
        3: "Instâncias reservadas padrão não sofrem interrupção por retomada de capacidade Spot."
      }
    }
  },
  {
    id: 62,
    domain: "Conceitos de Nuvem",
    question: "Quais opções são recursos de perspectiva de segurança do AWS Cloud Adoption Framework (AWS CAF)? (Escolha dois.)",
    options: [
      "Resposta a incidentes",
      "Proteção de infraestrutura",
      "Observabilidade",
      "Disponibilidade e continuidade",
      "Gerenciamento de incidentes e problemas"
    ],
    correctAnswers: [0, 1],
    explanation: {
      correct: "Resposta a incidentes (Incident Response) e Proteção de infraestrutura (Infrastructure Protection) são capacidades oficiais da perspectiva de Segurança do AWS CAF.",
      incorrect: {
        2: "Observabilidade pertence à perspectiva de Operações.",
        3: "Disponibilidade e continuidade pertence à perspectiva de Operações.",
        4: "Gerenciamento de incidentes e problemas pertence à perspectiva de Operações."
      }
    }
  },
  {
    id: 63,
    domain: "Conceitos de Nuvem",
    question: "Qual característica da Nuvem AWS ajuda os usuários a eliminar a capacidade subutilizada da CPU?",
    options: [
      "Confiabilidade",
      "Durabilidade",
      "Agilidade",
      "Elasticidade"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A elasticidade permite aumentar e reduzir automaticamente os recursos computacionais conforme a demanda real, evitando CPU ociosa e subutilizada.",
      incorrect: {
        0: "Confiabilidade refere-se à capacidade de se recuperar de falhas e funcionar corretamente.",
        1: "Durabilidade refere-se à proteção de dados contra perda ou corrupção ao longo do tempo.",
        2: "Agilidade refere-se à rapidez para experimentar e implantar recursos."
      }
    }
  },
  {
    id: 64,
    domain: "Conceitos de Nuvem",
    question: "Quais serviços da AWS uma empresa pode usar para obter uma arquitetura pouco acoplada? (Escolha dois.)",
    options: [
      "Amazon WorkSpaces",
      "Amazon Connect",
      "Amazon Simple Queue Service (Amazon SQS)",
      "AWS Trusted Advisor",
      "AWS Step Functions"
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "O Amazon SQS desacopla produtores e consumidores por meio de filas assíncronas, e o AWS Step Functions coordena fluxos de trabalho entre microsserviços independentes.",
      incorrect: {
        0: "Amazon WorkSpaces é um serviço de desktops virtuais (DaaS).",
        1: "Amazon Connect é um serviço de contact center em nuvem.",
        3: "AWS Trusted Advisor é uma ferramenta de inspeção e recomendações de boas práticas."
      }
    }
  },
  {
    id: 65,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa mover arquivos de forma rápida e segura por longas distâncias entre seu cliente e um bucket do Amazon S3. Qual recurso do S3 atenderá a esse requisito?",
    options: [
      "S3 ACLs",
      "S3 Intelligent-Tiering",
      "S3 Transfer Acceleration",
      "S3 Versionamento"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O S3 Transfer Acceleration utiliza os locais de borda (Edge Locations) do Amazon CloudFront e a rede global otimizada da AWS para acelerar transferências de longa distância para o S3.",
      incorrect: {
        0: "S3 ACLs controlam permissões de acesso a buckets e objetos.",
        1: "S3 Intelligent-Tiering move objetos automaticamente entre camadas de armazenamento para otimizar custos.",
        3: "S3 Versionamento mantém múltiplas versões de um objeto para proteção contra exclusão ou sobrescrita."
      }
    }
  },
  {
    id: 66,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa precisa executar continuamente uma carga de trabalho experimental em uma instância do Amazon EC2 e interrompê-la após 12 horas. Qual opção de compra de instância atenderá a esse requisito de maneira MAIS econômica?",
    options: [
      "Instâncias Reservadas",
      "Instâncias Dedicadas",
      "Instâncias sob demanda",
      "Instâncias spot"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Para uma carga de trabalho experimental curta (12 horas) que deve rodar continuamente sem risco de interrupção antes do término, as Instâncias sob demanda (On-Demand) são a opção mais econômica e adequada.",
      incorrect: {
        0: "Instâncias Reservadas exigem compromisso de 1 ou 3 anos.",
        1: "Instâncias Dedicadas têm custo elevado e são voltadas a requisitos de conformidade e licenciamento.",
        3: "Instâncias Spot podem ser interrompidas a qualquer momento pela AWS, violando o requisito de rodar continuamente por 12 horas."
      }
    }
  },
  {
    id: 67,
    domain: "Conceitos de Nuvem",
    question: "Qual fase da jornada de transformação da nuvem do AWS Cloud Adoption Framework (AWS CAF) se concentra em demonstrar como a nuvem ajuda a acelerar os resultados dos negócios?",
    options: [
      "Visualizar",
      "Lançamento",
      "Escalar",
      "Alinhar"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A fase Visualizar (Envision) foca em identificar oportunidades de transformação e demonstrar como a nuvem acelerará os resultados estratégicos de negócio.",
      incorrect: {
        1: "Lançar (Launch) foca na implantação de pilotos em produção.",
        2: "Escalar (Scale) foca na expansão da adoção para toda a empresa.",
        3: "Alinhar (Align) foca na identificação de lacunas de capacidade organizacional."
      }
    }
  },
  {
    id: 68,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja que suas instâncias do Amazon EC2 operem em um ambiente altamente disponível, mesmo que haja um desastre natural em uma área geográfica específica. Qual abordagem alcançará esse objetivo?",
    options: [
      "Use instâncias EC2 em vários locais do Amazon CloudFront.",
      "Use instâncias EC2 em zonas locais (local zones) da AWS.",
      "Use instâncias EC2 em vários pontos de presença (edge locations).",
      "Use instâncias EC2 em várias regiões da AWS."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Implantar recursos em múltiplas Regiões da AWS garante isolamento geográfico amplo, mantendo a aplicação ativa mesmo se um desastre natural afetar toda uma região.",
      incorrect: {
        0: "Edge locations do CloudFront servem para cache de conteúdo, não hospedam instâncias EC2.",
        1: "Local Zones ficam próximas a grandes centros urbanos, mas ainda vinculadas a uma região geográfica.",
        2: "Edge locations não executam instâncias EC2."
      }
    }
  },
  {
    id: 69,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa quer modernizar e converter uma aplicação monolítica em microsserviços. A empresa quer migrar o aplicativo para AWS. Qual estratégia de migração a empresa deve usar?",
    options: [
      "Replataforma",
      "Refatorar",
      "Hospedar novamente",
      "Recompra"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Refatorar (Refactor / Re-architect) envolve reescrever ou rearquitetar a aplicação — como dividir um monolito em microsserviços nativos em nuvem.",
      incorrect: {
        0: "Replataforma (Replatform) faz otimizações pontuais sem alterar a arquitetura central do código.",
        2: "Hospedar novamente (Rehost / Lift-and-Shift) move a aplicação sem alterações.",
        3: "Recompra (Repurchase) substitui o sistema atual por um produto SaaS comercial."
      }
    }
  },
  {
    id: 70,
    domain: "Segurança e Conformidade",
    question: "Um administrador de sistemas criou um novo usuário IAM para um desenvolvedor e atribuiu ao usuário uma chave de acesso em vez de um nome de usuário e uma senha. Para que serve a chave de acesso?",
    options: [
      "Para acessar todas as contas AWS de uma empresa",
      "Para acessar a conta da AWS como usuário raiz da conta da AWS",
      "Para acessar a conta da AWS por meio do AWS Management Console",
      "Para acessar a conta AWS por meio de uma CLI"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Chaves de acesso (Access Key ID e Secret Access Key) são usadas para acesso programático aos serviços da AWS via AWS CLI, SDKs ou chamadas diretas de API.",
      incorrect: {
        0: "As chaves de acesso são vinculadas a um usuário específico dentro de uma conta.",
        1: "O usuário criado é um usuário IAM comum, não o usuário raiz.",
        2: "O acesso ao AWS Management Console (interface web) exige nome de usuário e senha."
      }
    }
  },
  {
    id: 71,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual opção é um ambiente que consiste em um ou mais data centers?",
    options: [
      "AWS Outposts",
      "VPC",
      "Zona de disponibilidade",
      "Amazon CloudFront"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Uma Zona de Disponibilidade (Availability Zone - AZ) consiste em um ou mais data centers discretos com energia, rede e conectividade redundantes dentro de uma Região AWS.",
      incorrect: {
        0: "AWS Outposts leva infraestrutura física da AWS para o data center local do cliente.",
        1: "VPC é uma rede virtual logicamente isolada dentro de uma região.",
        3: "Amazon CloudFront é uma rede de entrega de conteúdo (CDN)."
      }
    }
  },
  {
    id: 72,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está migrando um data center local para a Nuvem AWS. A empresa deve migrar 50 petabytes de dados de armazenamento de arquivos para a AWS com a menor sobrecarga operacional possível. Qual serviço ou recurso da AWS a empresa deve usar para atender a esses requisitos?",
    options: [
      "AWS Database Migration Service (AWS DMS)",
      "AWS Snowmobile",
      "AWS Snowball Edge",
      "AWS Data Exchange"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Snowmobile é um caminhão contêiner seguro projetado para migrar volumes em escala de exabytes (ou dezenas de petabytes, como 50 PB) com mínima sobrecarga operacional.",
      incorrect: {
        0: "AWS DMS migra bancos de dados relacionais e NoSQL, não 50 PB de arquivos.",
        2: "AWS Snowball Edge armazena dezenas de terabytes por dispositivo; seriam necessárias centenas de unidades para 50 PB.",
        3: "AWS Data Exchange é um serviço para assinar e compartilhar conjuntos de dados de terceiros."
      }
    }
  },
  {
    id: 73,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa possui um aplicativo com requisitos robustos de hardware. O aplicativo deve ser acessado por alunos que utilizam laptops leves e de baixo custo. Qual serviço da AWS ajudará a empresa a implantar o aplicativo sem investir em infraestrutura de back-end ou hardware de cliente de última geração?",
    options: [
      "AWS AppSync",
      "Amazon AppStream 2.0",
      "AWS Elastic Beanstalk",
      "Amazon WorkLink"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon AppStream 2.0 é um serviço totalmente gerenciado de streaming de aplicativos que executa softwares pesados na nuvem e transmite a interface para qualquer navegador em dispositivos leves.",
      incorrect: {
        0: "AWS AppSync gerencia APIs GraphQL e sincronização de dados.",
        2: "AWS Elastic Beanstalk implanta aplicações web, mas não faz streaming de aplicativos desktop pesados.",
        3: "Amazon WorkLink (descontinuado) fornecia acesso móvel a sites internos."
      }
    }
  },
  {
    id: 74,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa deseja consultar os logs de seu servidor para obter insights sobre as experiências de seus clientes. Qual serviço da AWS armazenará esses dados de maneira MAIS econômica?",
    options: [
      "Amazon Aurora",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon S3",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O Amazon S3 oferece o armazenamento mais econômico para grandes volumes de logs e permite consultá-los diretamente via SQL usando o Amazon Athena sem precisar de servidores.",
      incorrect: {
        0: "Amazon Aurora é um banco de dados relacional transacional com custo muito superior para armazenar logs brutos.",
        1: "Amazon EFS é um sistema de arquivos NFS de alto desempenho, mais caro por GB que o S3.",
        3: "Amazon EBS é armazenamento em bloco vinculado a instâncias EC2."
      }
    }
  },
  {
    id: 75,
    domain: "Segurança e Conformidade",
    question: "Qual serviço de segurança reconhece e classifica automaticamente dados confidenciais ou propriedade intelectual na AWS?",
    options: [
      "Amazon Inspector",
      "Amazon Macie",
      "Amazon GuardDuty",
      "AWS Shield"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Macie utiliza machine learning e correspondência de padrões para descobrir, classificar e proteger automaticamente dados confidenciais (como PII, CPFs e cartões) no Amazon S3.",
      incorrect: {
        0: "Amazon Inspector busca vulnerabilidades de software em instâncias EC2 e contêineres.",
        2: "Amazon GuardDuty detecta ameaças e atividades maliciosas na conta.",
        3: "AWS Shield protege contra ataques DDoS."
      }
    }
  },
  {
    id: 76,
    domain: "Segurança e Conformidade",
    question: "Quais ações são práticas recomendadas para um usuário root de conta da AWS? (Escolha dois.)",
    options: [
      "Compartilhe credenciais de usuário root com membros da equipe.",
      "Crie vários usuários root para a conta, separados por ambiente.",
      "Crie um usuário IAM com privilégios de administrador para tarefas administrativas diárias, em vez de usar o usuário root.",
      "Habilite a autenticação multifator (MFA) no usuário root.",
      "Use acesso programático em vez do usuário root e senha."
    ],
    correctAnswers: [2, 3],
    explanation: {
      correct: "As duas principais boas práticas para a conta root são habilitar o MFA imediatamente e criar usuários IAM administrativos para o uso cotidiano, mantendo o root bloqueado.",
      incorrect: {
        0: "Nunca compartilhe as credenciais do usuário root com ninguém.",
        1: "Existe apenas um usuário root por conta AWS; não é possível criar vários.",
        4: "Não se deve gerar chaves de acesso programático para o usuário root."
      }
    }
  },
  {
    id: 77,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está executando uma carga de trabalho crítica em uma instância de banco de dados do Amazon RDS. A empresa precisa que a instância de banco de dados esteja altamente disponível com um tempo de recuperação inferior a 5 minutos. Qual solução atenderá a esses requisitos?",
    options: [
      "Tire snapshots frequentes da instância de banco de dados. Armazene os snapshots no Amazon S3.",
      "Crie uma réplica de leitura da instância de banco de dados.",
      "Crie um modelo da instância de banco de dados usando AWS CloudFormation.",
      "Modifique a instância de banco de dados para ser uma implantação Multi-AZ."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A implantação Multi-AZ do Amazon RDS mantém uma réplica em espera síncrona em outra Zona de Disponibilidade com failover automático em cerca de 60 a 120 segundos (bem abaixo de 5 minutos).",
      incorrect: {
        0: "Restaurar um snapshot manual leva muito mais tempo e exige intervenção operacional.",
        1: "Réplicas de leitura são assíncronas e voltadas para escalabilidade de leitura, exigindo promoção manual em caso de falha.",
        2: "AWS CloudFormation automatiza a criação da infraestrutura, não realiza failover automático de banco de dados."
      }
    }
  },
  {
    id: 78,
    domain: "Segurança e Conformidade",
    question: "Uma empresa precisa transferir dados entre um bucket do Amazon S3 e um aplicativo local. Quem é o responsável pela segurança desses dados, de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Fornecedor de firewall",
      "Parceiro do AWS Marketplace",
      "A empresa",
      "AWS"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "No modelo de responsabilidade compartilhada, o cliente (a empresa) é sempre responsável pela segurança dos seus dados, tanto em repouso quanto em trânsito.",
      incorrect: {
        0: "Fornecedores externos não assumem a responsabilidade de governança de dados do cliente na AWS.",
        1: "Parceiros do Marketplace fornecem softwares, mas não respondem pela transferência de dados da empresa.",
        3: "A AWS protege a infraestrutura subjacente, não os dados trafegados pelo cliente."
      }
    }
  },
  {
    id: 79,
    domain: "Conceitos de Nuvem",
    question: "Qual pilar do AWS Well-Architected Framework se refere à capacidade de um sistema se recuperar de interrupções de infraestrutura ou serviço e adquirir recursos de computação dinamicamente para atender à demanda?",
    options: [
      "Otimização de custos",
      "Confiabilidade",
      "Segurança",
      "Eficiência de desempenho"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O pilar de Confiabilidade (Reliability) abrange a capacidade de uma carga de trabalho executar sua função pretendida, recuperar-se de falhas e escalar dinamicamente para atender à demanda.",
      incorrect: {
        0: "Otimização de custos foca em evitar gastos desnecessários e obter o menor preço.",
        2: "Segurança foca na proteção de sistemas, dados e controle de acessos.",
        3: "Eficiência de desempenho foca no uso eficiente de recursos computacionais e escolha das tecnologias adequadas."
      }
    }
  },
  {
    id: 80,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS oferece aos usuários a capacidade de criar painéis interativos de business intelligence que incluem insights de machine learning?",
    options: [
      "Amazon Kendra",
      "Amazon Redshift",
      "Amazon Athena",
      "Amazon QuickSight"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon QuickSight é o serviço serverless de Business Intelligence (BI) da AWS para criar dashboards interativos com insights baseados em machine learning.",
      incorrect: {
        0: "Amazon Kendra é um serviço de pesquisa inteligente corporativa alimentado por ML.",
        1: "Amazon Redshift é um data warehouse em nuvem.",
        2: "Amazon Athena é um serviço de consulta interativa SQL diretamente no Amazon S3."
      }
    }
  },
  {
    id: 81,
    domain: "Conceitos de Nuvem",
    question: "Qual das alternativas a seguir é uma proposta de valor da AWS que descreve a capacidade de um usuário de dimensionar a infraestrutura com base na demanda?",
    options: [
      "Velocidade da inovação",
      "Arquitetura dissociada",
      "Elasticidade de recursos",
      "Implantação global"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "A elasticidade de recursos refere-se à capacidade de expandir ou reduzir automaticamente a capacidade computacional conforme as variações na demanda.",
      incorrect: {
        0: "Velocidade da inovação refere-se à agilidade para testar e lançar novas funcionalidades rapidamente.",
        1: "Arquitetura dissociada (acoplamento fraco) é uma prática de design para reduzir dependências entre componentes.",
        3: "Implantação global refere-se à capacidade de lançar aplicações em várias regiões do mundo em minutos."
      }
    }
  },
  {
    id: 82,
    domain: "Segurança e Conformidade",
    question: "Qual ação é uma prática recomendada de segurança para acesso a dados confidenciais armazenados em um bucket do Amazon S3?",
    options: [
      "Use funções do IAM para aplicativos que exigem acesso ao bucket S3.",
      "Habilite a replicação entre regiões (CRR) do S3 no bucket S3.",
      "Configure o AWS WAF para evitar acesso não autorizado ao bucket S3.",
      "Configure o Amazon GuardDuty para evitar acesso não autorizado ao bucket S3."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Usar Funções do IAM (IAM Roles) permite conceder permissões temporárias e gerenciadas automaticamente aos aplicativos, evitando o uso de credenciais estáticas.",
      incorrect: {
        1: "CRR replica objetos entre regiões para recuperação de desastres ou latência, não controla permissões de acesso.",
        2: "AWS WAF protege aplicações web (HTTP/HTTPS) contra exploits, não gerencia autorização de acesso ao S3.",
        3: "Amazon GuardDuty detecta ameaças e atividades anômalas, mas não bloqueia nem controla acesso preventivo."
      }
    }
  },
  {
    id: 83,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa deseja saber mais sobre os benefícios oferecidos pela computação em nuvem. A empresa quer entender a vantagem operacional da agilidade. Como a AWS oferece agilidade aos usuários?",
    options: [
      "A capacidade de garantir alta disponibilidade implantando cargas de trabalho em diversas regiões",
      "Um modelo pré-pago para muitos serviços e recursos",
      "A capacidade de provisionar e desprovisionar recursos rapidamente com esforço mínimo",
      "A capacidade de transferir o gerenciamento de infraestrutura para a Nuvem AWS"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Na nuvem AWS, a agilidade significa poder provisionar e liberar recursos de TI em minutos, reduzindo drasticamente o tempo de experimentação e entrega.",
      incorrect: {
        0: "Implantação multirregional refere-se à alta disponibilidade e alcance global.",
        1: "Modelo pré-pago (pay-as-you-go) refere-se à otimização financeira e despesas variáveis.",
        3: "Transferir a gestão física refere-se à redução de sobrecarga operacional com infraestrutura."
      }
    }
  },
  {
    id: 84,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS os usuários devem usar para aprender sobre a disponibilidade e as operações dos serviços da AWS?",
    options: [
      "AWS Service Catalog",
      "AWS Health Dashboard",
      "Amazon EventBridge",
      "AWS Control Tower"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Health Dashboard fornece visibilidade em tempo real sobre a disponibilidade geral dos serviços da AWS e eventos operacionais que afetam a sua conta.",
      incorrect: {
        0: "AWS Service Catalog gerencia catálogos de produtos de TI aprovados para implantação interna.",
        2: "Amazon EventBridge é um barramento de eventos serverless para integrar aplicações.",
        3: "AWS Control Tower automatiza a configuração e governança de ambientes multi-conta."
      }
    }
  },
  {
    id: 85,
    domain: "Segurança e Conformidade",
    question: "O que o cliente SEMPRE é responsável por gerenciar, de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Dados do cliente",
      "Licenças de software",
      "Rede",
      "Chaves de criptografia"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Independentemente do modelo de serviço utilizado (IaaS, PaaS ou SaaS), o cliente sempre mantém a propriedade e a responsabilidade total pelos seus próprios dados.",
      incorrect: {
        1: "Em serviços gerenciados com licença incluída, a AWS gerencia o licenciamento.",
        2: "O gerenciamento da infraestrutura física de rede e, em serviços serverless, da rede subjacente pertence à AWS.",
        3: "Quando o cliente opta por chaves gerenciadas pelo serviço (como SSE-S3), a AWS gerencia o ciclo de vida das chaves."
      }
    }
  },
  {
    id: 86,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa planeja migrar para a Nuvem AWS. A empresa está coletando informações sobre sua infraestrutura local e exige informações como nome do host, endereço IP e endereço MAC. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "AWS Application Migration Service",
      "AWS Application Discovery Service",
      "AWS Database Migration Service (AWS DMS)",
      "AWS DataSync"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Application Discovery Service coleta inventário detalhado dos servidores locais (hostname, IP, MAC, uso de CPU/memória e dependências) para planejar migrações.",
      incorrect: {
        0: "AWS Application Migration Service executa a replicação e migração lift-and-shift dos servidores.",
        2: "AWS DMS migra bancos de dados para a nuvem.",
        3: "AWS DataSync automatiza a transferência de arquivos e objetos entre armazenamento local e AWS."
      }
    }
  },
  {
    id: 87,
    domain: "Segurança e Conformidade",
    question: "Qual ação ajudará a aumentar a segurança na Nuvem AWS?",
    options: [
      "Alterne as chaves de acesso periodicamente.",
      "Use políticas inline em vez de políticas gerenciadas pelo cliente.",
      "Use usuários do IAM em vez de funções do IAM para delegar permissões.",
      "Habilite o acesso programático para todos os usuários do IAM."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Alternar (rotacionar) chaves de acesso periodicamente reduz o risco de comprometimento prolongado caso uma credencial seja exposta.",
      incorrect: {
        1: "Políticas gerenciadas oferecem melhor reutilização, versionamento e auditoria do que políticas inline.",
        2: "Funções do IAM (Roles) são mais seguras que usuários IAM com credenciais estáticas para delegação de permissões.",
        3: "O acesso programático só deve ser habilitado para usuários que realmente necessitam dele."
      }
    }
  },
  {
    id: 88,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa está planejando migrar seu aplicativo para a Nuvem AWS. Qual ferramenta ou conjunto de recursos da AWS a empresa deve usar para analisar e avaliar sua preparação para a migração?",
    options: [
      "AWS Cloud Adoption Framework (AWS CAF)",
      "AWS Pricing Calculator",
      "AWS Budgets",
      "AWS Well-Architected Framework"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Cloud Adoption Framework (AWS CAF) fornece orientações e perspectivas organizacionais para avaliar a prontidão e planejar a jornada de adoção da nuvem.",
      incorrect: {
        1: "AWS Pricing Calculator estima os custos mensais dos serviços da AWS.",
        2: "AWS Budgets define orçamentos e alertas de gastos.",
        3: "AWS Well-Architected Framework avalia arquiteturas e cargas de trabalho já projetadas ou em execução na nuvem."
      }
    }
  },
  {
    id: 89,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual das alternativas a seguir descreve algumas das principais funcionalidades do Amazon S3?",
    options: [
      "O Amazon S3 é um serviço de armazenamento em blocos de alto desempenho projetado para uso com o Amazon EC2.",
      "O Amazon S3 é um NFS elástico escalável e totalmente gerenciado para uso com serviços da Nuvem AWS e recursos locais.",
      "O Amazon S3 é um sistema de armazenamento de arquivos totalmente gerenciado, altamente confiável e escalável, acessível por meio do protocolo SMB padrão do setor.",
      "Amazon S3 é um serviço de armazenamento de objetos que oferece desempenho, segurança, escalabilidade e disponibilidade de dados de alto nível."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon S3 é um serviço de armazenamento de objetos altamente durável (11 noves), escalável e seguro acessível via API HTTP/HTTPS.",
      incorrect: {
        0: "Armazenamento em blocos de alto desempenho para EC2 descreve o Amazon EBS.",
        1: "Sistema de arquivos NFS elástico descreve o Amazon EFS.",
        2: "Sistema de arquivos SMB gerenciado descreve o Amazon FSx for Windows File Server."
      }
    }
  },
  {
    id: 90,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual benefício da AWS é demonstrado pelos serviços de tecnologia sob demanda que permitem às empresas substituir despesas fixas iniciais por despesas variáveis?",
    options: [
      "Alcance global",
      "Economias de escala",
      "Preços pré-pagos",
      "Alta disponibilidade"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O modelo de preços pré-pagos (Pay-as-you-go) permite pagar apenas pelos recursos consumidos sob demanda, convertendo investimentos iniciais (CapEx) em custos variáveis (OpEx).",
      incorrect: {
        0: "Alcance global refere-se à implantação em regiões ao redor do mundo.",
        1: "Economias de escala referem-se à redução contínua de preços graças ao volume agregado da AWS.",
        3: "Alta disponibilidade refere-se à resiliência contra falhas de infraestrutura."
      }
    }
  },
  {
    id: 91,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Quais serviços ou recursos da AWS permitem que os usuários conectem redes locais a uma VPC? (Escolha dois.)",
    options: [
      "AWS VPN",
      "Amazon CloudFront",
      "VPC peering",
      "Elastic Load Balancing",
      "AWS Direct Connect"
    ],
    correctAnswers: [0, 4],
    explanation: {
      correct: "O AWS Site-to-Site VPN (via internet criptografada) e o AWS Direct Connect (via link físico dedicado) conectam redes locais (on-premises) a uma Amazon VPC.",
      incorrect: {
        1: "Amazon CloudFront é uma rede de entrega de conteúdo (CDN).",
        2: "VPC peering conecta duas VPCs entre si, não uma rede local.",
        3: "Elastic Load Balancing distribui tráfego entre instâncias e contêineres."
      }
    }
  },
  {
    id: 92,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um usuário precisa implantar rapidamente um banco de dados não relacional na AWS. O usuário não deseja gerenciar o hardware subjacente ou o software de banco de dados. Qual serviço AWS pode ser usado para fazer isso?",
    options: [
      "Amazônia Aurora",
      "Amazon DynamoDB",
      "Amazon Redshift",
      "Amazon RDS"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon DynamoDB é um banco de dados NoSQL (não relacional) de chave-valor e documentos totalmente gerenciado e serverless.",
      incorrect: {
        0: "Amazon Aurora é um banco de dados relacional compatível com MySQL e PostgreSQL.",
        2: "Amazon Redshift é um data warehouse relacional para análise de dados.",
        3: "Amazon RDS gerencia bancos de dados relacionais (SQL)."
      }
    }
  },
  {
    id: 93,
    domain: "Segurança e Conformidade",
    question: "Qual serviço ou recurso da AWS uma empresa pode usar para aplicar regras de segurança a instâncias específicas do Amazon EC2?",
    options: [
      "AWS WAF",
      "ACLs de rede",
      "AWS Trusted Advisor",
      "Grupos de segurança"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Os Grupos de segurança (Security Groups) atuam como firewalls virtuais com estado (stateful) diretamente no nível da instância EC2 (interface de rede).",
      incorrect: {
        0: "AWS WAF protege aplicações web contra ataques HTTP/HTTPS.",
        1: "ACLs de rede atuam no nível da sub-rede, não de instâncias específicas.",
        2: "AWS Trusted Advisor fornece recomendações de melhores práticas."
      }
    }
  },
  {
    id: 94,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está construindo um aplicativo que requer a capacidade de enviar, armazenar e receber mensagens entre componentes do aplicativo. A empresa tem outro requisito para processar mensagens na ordem FIFO (primeiro a entrar, primeiro a sair). Qual serviço AWS a empresa deve usar?",
    options: [
      "AWS Step Functions",
      "Amazon Simple Queue Service (Amazon SQS)",
      "Amazon Kinesis Data Streams",
      "Amazon Simple Notification Service (Amazon SNS)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon SQS oferece filas FIFO (First-In, First-Out) projetadas especificamente para garantir que a ordem de envio e processamento das mensagens seja preservada exatamente.",
      incorrect: {
        0: "AWS Step Functions orquestra fluxos de trabalho entre serviços.",
        2: "Amazon Kinesis Data Streams ingere e processa fluxos contínuos de dados em tempo real.",
        3: "Amazon SNS é um serviço de mensagens pub/sub para envio de notificações push."
      }
    }
  },
  {
    id: 95,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço ou recurso da AWS é um serviço pré-autenticado baseado em navegador que pode ser iniciado diretamente no Console de gerenciamento da AWS?",
    options: [
      "AWS Lightsail",
      "AWS API",
      "AWS Cloud9",
      "AWS CloudShell"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS CloudShell é um terminal de linha de comando pré-autenticado baseado em navegador, iniciado diretamente pelo Console da AWS com a AWS CLI já instalada.",
      incorrect: {
        0: "AWS Lightsail oferece servidores virtuais privados (VPS) simplificados.",
        1: "AWS API é a interface programática dos serviços, não um shell no navegador.",
        2: "AWS Cloud9 é um ambiente de desenvolvimento integrado (IDE) completo na nuvem."
      }
    }
  },
  {
    id: 96,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja migrar seu banco de dados para um serviço gerenciado da AWS compatível com PostgreSQL. Quais serviços da AWS atenderão a esses requisitos? (Escolha dois.)",
    options: [
      "Amazon Athena",
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon EC2",
      "Amazon RDS"
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "Tanto o Amazon RDS (engine PostgreSQL) quanto o Amazon Aurora (Aurora PostgreSQL-Compatible) são serviços gerenciados de banco de dados relacional compatíveis com PostgreSQL.",
      incorrect: {
        0: "Amazon Athena consulta arquivos no S3 via SQL, não é um banco de dados transacional.",
        1: "Amazon DynamoDB é um banco de dados NoSQL.",
        3: "Amazon EC2 oferece servidores virtuais não gerenciados na camada de banco de dados."
      }
    }
  },
  {
    id: 97,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa possui uma frota de navios cargueiros. Os navios cargueiros possuem sensores que coletam dados no mar, onde há conectividade intermitente ou inexistente com a internet. A empresa precisa coletar, formatar e processar os dados no mar e movê-los posteriormente para a AWS. Qual serviço AWS a empresa deve usar para atender a esses requisitos?",
    options: [
      "AWS IoT Core",
      "AWS Storage Gateway",
      "AWS Snowball Edge",
      "Amazon Lightsail"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Snowball Edge é um dispositivo físico robusto com capacidade de computação e armazenamento local projetado para operar em ambientes desconectados (como navios) e depois transferir os dados fisicamente à AWS.",
      incorrect: {
        0: "AWS IoT Core exige conectividade ativa com a internet para receber mensagens MQTT/HTTPS.",
        1: "AWS Storage Gateway requer conexão de rede contínua com a nuvem AWS.",
        3: "Amazon Lightsail é um serviço de servidores virtuais em nuvem."
      }
    }
  },
  {
    id: 98,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um usuário tem conhecimento limitado dos serviços da AWS, mas deseja implantar rapidamente um aplicativo Node.js escalonável na Nuvem AWS. Qual serviço deve ser usado para implantar o aplicativo?",
    options: [
      "Amazon EC2",
      "AWS CloudFormation",
      "AWS Elastic Beanstalk",
      "AWS OpsWorks"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Elastic Beanstalk é um serviço PaaS que permite enviar apenas o código (como Node.js, Python ou Java) enquanto ele provisiona automaticamente EC2, balanceador de carga e Auto Scaling.",
      incorrect: {
        0: "Amazon EC2 exige que o usuário configure manualmente o servidor, rede e escalabilidade.",
        1: "AWS CloudFormation exige escrever templates de infraestrutura como código.",
        3: "AWS OpsWorks gerencia configurações usando Chef e Puppet."
      }
    }
  },
  {
    id: 99,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa de uma rede de entrega de conteúdo que forneça entrega segura de dados, vídeos, aplicativos e APIs para usuários em todo o mundo, com baixa latência e altas velocidades de transferência. Qual serviço da AWS atende a esses requisitos?",
    options: [
      "Amazon S3",
      "Elastic Load Balancing",
      "Amazon Elastic Transcoder",
      "Amazon CloudFront"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon CloudFront é a rede global de entrega de conteúdo (CDN) da AWS que entrega dados, vídeos e APIs com baixa latência através de Edge Locations.",
      incorrect: {
        0: "Amazon S3 é armazenamento de objetos regional.",
        1: "Elastic Load Balancing distribui tráfego dentro de uma região.",
        2: "Amazon Elastic Transcoder converte arquivos de mídia entre formatos."
      }
    }
  },
  {
    id: 100,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa precisa usar software de terceiros para sua carga de trabalho na AWS. Qual serviço ou recurso da AWS a empresa pode usar para adquirir o software?",
    options: [
      "AWS Managed Service",
      "AWS License Manager",
      "AWS Marketplace",
      "AWS Resource Access Manager"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Marketplace é uma loja digital com milhares de soluções de software de terceiros prontas para serem adquiridas e implantadas na AWS.",
      incorrect: {
        0: "AWS Managed Services opera a infraestrutura AWS em nome do cliente.",
        1: "AWS License Manager rastreia e gerencia licenças já adquiridas de fornecedores.",
        3: "AWS Resource Access Manager (RAM) compartilha recursos AWS entre contas."
      }
    }
  },
  {
    id: 101,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa de armazenamento de arquivos totalmente gerenciado, altamente confiável e escalável, acessível por meio do protocolo Server Message Block (SMB). Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon FSx for Windows File Server",
      "Amazon S3",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon FSx for Windows File Server oferece armazenamento de arquivos totalmente gerenciado com suporte nativo ao protocolo SMB e integração com Active Directory.",
      incorrect: {
        0: "Amazon EFS utiliza o protocolo NFS para sistemas Linux, não SMB.",
        2: "Amazon S3 é armazenamento de objetos via API HTTP, não sistema de arquivos SMB.",
        3: "Amazon EBS fornece volumes em bloco anexados a uma instância EC2."
      }
    }
  },
  {
    id: 102,
    domain: "Segurança e Conformidade",
    question: "Uma empresa precisa configurar e gerenciar centralmente grupos de segurança da Amazon VPC em várias contas da AWS em uma organização no AWS Organizations. Qual serviço AWS a empresa deve usar para atender a esses requisitos?",
    options: [
      "AWS Firewall Manager",
      "Amazon GuardDuty",
      "AWS WAF",
      "Amazon Detective"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Firewall Manager permite gerenciar e auditar centralmente regras de AWS WAF, AWS Shield Advanced e Security Groups da VPC em todas as contas do AWS Organizations.",
      incorrect: {
        1: "Amazon GuardDuty detecta ameaças de segurança.",
        2: "AWS WAF filtra tráfego HTTP/HTTPS em aplicações web.",
        3: "Amazon Detective auxilia na investigação de incidentes de segurança."
      }
    }
  },
  {
    id: 103,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa possui uma instância do Amazon EC2 em uma sub-rede privada. A empresa deseja iniciar uma conexão com a Internet para obter atualizações do sistema operacional e, ao mesmo tempo, impedir que o tráfego da Internet acesse a instância do EC2. Qual serviço gerenciado pela AWS permite isso?",
    options: [
      "Amazon PrivateLink",
      "NAT gateway",
      "VPC endpoint",
      "VPC peering"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Um NAT Gateway implantado em uma sub-rede pública permite que instâncias em sub-redes privadas iniciem conexões de saída para a internet (como baixar patches), bloqueando conexões de entrada não solicitadas.",
      incorrect: {
        0: "Amazon PrivateLink expõe serviços privados entre VPCs sem passar pela internet.",
        2: "VPC endpoint conecta recursos privados a serviços da AWS sem internet.",
        3: "VPC peering interconecta duas VPCs privadamente."
      }
    }
  },
  {
    id: 104,
    domain: "Segurança e Conformidade",
    question: "Qual serviço ou recurso da AWS pode ser usado para identificar serviços que foram usados por um usuário em um intervalo de datas especificado?",
    options: [
      "Network Access Analyzer",
      "AWS Identity and Access Management Access Analyzer",
      "Listas de controle de acesso (ACLs) do Amazon S3",
      "AWS Certificate Manager (ACM)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O IAM Access Analyzer (e os dados de último acesso no IAM) analisa as permissões e identifica quais serviços foram efetivamente acessados por usuários ou roles em um período.",
      incorrect: {
        0: "Network Access Analyzer analisa caminhos de rede na VPC.",
        2: "ACLs do S3 definem permissões básicas de leitura/escrita em buckets.",
        3: "AWS Certificate Manager gerencia certificados SSL/TLS."
      }
    }
  },
  {
    id: 105,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa precisa contratar consultores terceirizados para ajudar a manter e dar suporte ao seu ambiente AWS e às necessidades de negócios da empresa. Qual serviço ou recurso da AWS atenderá a esses requisitos?",
    options: [
      "AWS Support",
      "AWS Organizations",
      "AWS Service Catalog",
      "AWS Partner Network (APN)"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A AWS Partner Network (APN) é a comunidade global de parceiros e consultores certificados que ajudam clientes a projetar, migrar e gerenciar soluções na AWS.",
      incorrect: {
        0: "AWS Support fornece suporte técnico direto dos engenheiros da própria AWS.",
        1: "AWS Organizations gerencia múltiplas contas AWS.",
        2: "AWS Service Catalog gerencia catálogos internos de produtos de TI."
      }
    }
  },
  {
    id: 106,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa deseja criar painéis do Amazon QuickSight semanalmente usando seus dados de faturamento. Qual recurso ou ferramenta da AWS a empresa pode usar para atender a esses requisitos?",
    options: [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Cost Anomaly Detection",
      "AWS Cost and Usage Report"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Cost and Usage Report (CUR) publica os dados mais detalhados de faturamento e uso em um bucket S3, podendo ser integrado diretamente ao Amazon Athena e Amazon QuickSight.",
      incorrect: {
        0: "AWS Cost Explorer fornece gráficos prontos no console, mas não alimenta pipelines personalizados do QuickSight com dados granulares.",
        1: "AWS Budgets envia alertas de limite de gastos.",
        2: "AWS Cost Anomaly Detection usa machine learning para alertar sobre picos inesperados de gastos."
      }
    }
  },
  {
    id: 107,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa planejar, agendar e executar centenas de milhares de trabalhos de computação na AWS. Qual serviço AWS a empresa pode usar para atender a esse requisito?",
    options: [
      "Amazon Simple Queue Service (Amazon SQS)",
      "AWS Service Catalog",
      "AWS Step Functions",
      "AWS Batch"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Batch planeja, agenda e executa centenas de milhares de trabalhos de computação em lote (batch jobs) provisionando dinamicamente instâncias EC2 ou Spot.",
      incorrect: {
        0: "Amazon SQS é um serviço de filas de mensagens.",
        1: "AWS Service Catalog gerencia catálogos de modelos de infraestrutura.",
        2: "AWS Step Functions coordena fluxos de trabalho entre microsserviços."
      }
    }
  },
  {
    id: 108,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual das alternativas a seguir é uma maneira de usar grupos do Amazon EC2 Auto Scaling para dimensionar a capacidade na Nuvem AWS?",
    options: [
      "Transferir recursos de CPU não utilizados entre instâncias EC2.",
      "Use instâncias EC2 sem servidor.",
      "Dimensione automaticamente o número de instâncias do EC2, com base na demanda.",
      "Aumente ou diminua o tamanho das instâncias do EC2 automaticamente, com base na demanda."
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O Amazon EC2 Auto Scaling realiza escalonamento horizontal, adicionando ou removendo automaticamente instâncias EC2 conforme a demanda definida nas políticas.",
      incorrect: {
        0: "Não é possível transferir CPU ociosa de uma instância EC2 para outra.",
        1: "Instâncias EC2 são máquinas virtuais, não computação sem servidor (serverless).",
        3: "Alterar o tamanho (vCPU/RAM) da instância é escalonamento vertical e exige parar a instância, não sendo feito pelo Auto Scaling."
      }
    }
  },
  {
    id: 109,
    domain: "Segurança e Conformidade",
    question: "Qual serviço de segurança da AWS protege aplicativos contra ataques distribuídos de negação de serviço com detecção sempre ativa e mitigações automáticas em linha?",
    options: [
      "Elastic Load Balancing (ELB)",
      "AWS Shield",
      "Amazon Inspector",
      "AWS Web Application Firewall (AWS WAF)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Shield fornece proteção gerenciada contra ataques DDoS com detecção contínua e mitigação automática em linha.",
      incorrect: {
        0: "ELB distribui o tráfego de rede entre instâncias.",
        2: "Amazon Inspector verifica vulnerabilidades de software.",
        3: "AWS WAF filtra requisições maliciosas na camada HTTP/HTTPS (como SQL Injection)."
      }
    }
  },
  {
    id: 110,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS permite que os usuários modelem e provisionem recursos da AWS usando linguagens de programação comuns?",
    options: [
      "AWS Systems Manager",
      "AWS CodePipeline",
      "AWS Cloud Development Kit (AWS CDK)",
      "AWS CloudFormation"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS CDK permite definir infraestrutura em nuvem usando linguagens de programação familiares (TypeScript, Python, Java, C#, Go) e sintetizá-la em templates do CloudFormation.",
      incorrect: {
        0: "AWS Systems Manager gerencia operações e configurações de instâncias.",
        1: "AWS CodePipeline automatiza pipelines de CI/CD.",
        3: "AWS CloudFormation utiliza arquivos declarativos estáticos em YAML ou JSON, não linguagens de programação imperativas."
      }
    }
  },
  {
    id: 111,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual modelo de preço de instância do Amazon EC2 pode oferecer descontos de até 90%?",
    options: [
      "Instâncias Reservadas",
      "Hosts Dedicados",
      "Sob demanda",
      "Instâncias spot"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "As Instâncias Spot aproveitam a capacidade computacional ociosa da AWS oferecendo descontos de até 90% em comparação aos preços sob demanda.",
      incorrect: {
        0: "Instâncias Reservadas oferecem descontos de até 72%.",
        1: "Hosts Dedicados têm preço premium por serem servidores físicos exclusivos.",
        2: "Instâncias sob demanda cobram a tarifa padrão sem desconto."
      }
    }
  },
  {
    id: 112,
    domain: "Segurança e Conformidade",
    question: "Quais tipos de criptografia podem ser usados para proteger objetos em repouso no Amazon S3? (Escolha dois.)",
    options: [
      "Transparent Data Encryption (TDE)",
      "Server-side encryption with Amazon S3 managed encryption keys (SSE-S3)",
      "TLS",
      "Server-side encryption with AWS KMS managed keys (SSE-KMS)",
      "SSL"
    ],
    correctAnswers: [1, 3],
    explanation: {
      correct: "O Amazon S3 suporta criptografia em repouso no lado do servidor usando chaves gerenciadas pelo próprio S3 (SSE-S3) ou chaves gerenciadas pelo AWS KMS (SSE-KMS).",
      incorrect: {
        0: "TDE é uma tecnologia de criptografia de bancos de dados relacionais (como Oracle e SQL Server).",
        2: "TLS é um protocolo de criptografia de dados em trânsito, não em repouso.",
        4: "SSL é o predecessor do TLS, usado para criptografia em trânsito."
      }
    }
  },
  {
    id: 113,
    domain: "Conceitos de Nuvem",
    question: "Qual opção é uma perspectiva que inclui recursos básicos do AWS Cloud Adoption Framework (AWS CAF)?",
    options: [
      "Sustentabilidade",
      "Eficiência de desempenho",
      "Governança",
      "Confiabilidade"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "As seis perspectivas do AWS CAF são: Negócios, Pessoas, Governança, Plataforma, Segurança e Operações.",
      incorrect: {
        0: "Sustentabilidade é um pilar do AWS Well-Architected Framework, não do AWS CAF.",
        1: "Eficiência de desempenho é um pilar do AWS Well-Architected Framework.",
        3: "Confiabilidade é um pilar do AWS Well-Architected Framework."
      }
    }
  },
  {
    id: 114,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está executando e gerenciando seu próprio ambiente Docker em instâncias do Amazon EC2. A empresa deseja uma alternativa para ajudar a gerenciar o tamanho do cluster, a programação e a manutenção do ambiente. Qual serviço da AWS atende a esses requisitos?",
    options: [
      "AWS Lambda",
      "Amazon RDS",
      "AWS Fargate",
      "Amazon Athena"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Fargate é um mecanismo de computação serverless para contêineres (compatível com ECS e EKS) que elimina a necessidade de provisionar, dimensionar ou manter servidores EC2.",
      incorrect: {
        0: "AWS Lambda executa funções de código orientado a eventos, não gerencia clusters Docker completos.",
        1: "Amazon RDS gerencia bancos de dados relacionais.",
        3: "Amazon Athena executa consultas SQL em dados armazenados no Amazon S3."
      }
    }
  },
  {
    id: 115,
    domain: "Faturamento, Preços e Suporte",
    question: "Quais das opções a seguir são benefícios de usar o AWS Trusted Advisor? (Escolha dois.)",
    options: [
      "Fornecimento de orquestração de contêineres de alto desempenho.",
      "Criação e rotação de chaves de criptografia.",
      "Detectando recursos subutilizados para economizar custos.",
      "Melhorar a segurança monitorando proativamente o ambiente AWS.",
      "Implementação de marcação forçada em recursos da AWS"
    ],
    correctAnswers: [2, 3],
    explanation: {
      correct: "O AWS Trusted Advisor analisa sua conta AWS para identificar recursos ociosos/subutilizados (reduzindo custos) e detectar falhas comuns de segurança (como portas abertas e falta de MFA).",
      incorrect: {
        0: "Orquestração de contêineres é feita pelo Amazon ECS ou EKS.",
        1: "Criação e rotação de chaves é feita pelo AWS KMS.",
        4: "Políticas de tags obrigatórias são aplicadas via Tag Policies no AWS Organizations."
      }
    }
  },
  {
    id: 116,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma plataforma de e-learning precisa executar um aplicativo durante 2 meses por ano. O aplicativo será implantado em instâncias do Amazon EC2. Qualquer tempo de inatividade do aplicativo durante esses 2 meses deve ser evitado. Qual opção de compra do EC2 atenderá a esses requisitos de maneira MAIS econômica?",
    options: [
      "Instâncias Reservadas",
      "Hosts Dedicados",
      "Instâncias Spot",
      "Instâncias Sob Demanda"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Para cargas de trabalho sazonais de curta duração (apenas 2 meses por ano) que não toleram interrupções, as Instâncias Sob Demanda (On-Demand) são a escolha mais econômica, pois não exigem compromisso anual.",
      incorrect: {
        0: "Instâncias Reservadas exigem compromisso mínimo de 1 ou 3 anos, gerando desperdício nos 10 meses ociosos.",
        1: "Hosts Dedicados são servidores físicos exclusivos com custo elevado.",
        2: "Instâncias Spot podem ser interrompidas pela AWS a qualquer momento, violando a regra de evitar inatividade."
      }
    }
  },
  {
    id: 117,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está armazenando dados confidenciais de clientes em um bucket do Amazon S3. A empresa deseja proteger os dados contra exclusão ou substituição acidental. Qual recurso do S3 a empresa deve usar para atender a esses requisitos?",
    options: [
      "Regras do ciclo de vida",
      "Versionamento",
      "Políticas de bucket",
      "Criptografia do lado do servidor"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Versionamento do Amazon S3 preserva todas as variantes de um objeto no bucket, permitindo restaurar versões anteriores caso um arquivo seja excluído ou sobrescrito acidentalmente.",
      incorrect: {
        0: "Regras do ciclo de vida automatizam a transição de objetos entre classes de armazenamento ou a expiração deles.",
        2: "Políticas de bucket controlam permissões de acesso, não evitam sobrescritas por usuários autorizados.",
        3: "Criptografia protege a confidencialidade dos dados em repouso, não contra exclusão."
      }
    }
  },
  {
    id: 118,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual opção é uma localização física da infraestrutura global da AWS?",
    options: [
      "AWS DataSync",
      "Região AWS",
      "Amazon Connect",
      "AWS Organizations"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Uma Região AWS é uma localização geográfica física no mundo onde a AWS agrupa múltiplos data centers isolados (Zonas de Disponibilidade).",
      incorrect: {
        0: "AWS DataSync é um serviço de transferência de dados.",
        2: "Amazon Connect é um serviço de contact center em nuvem.",
        3: "AWS Organizations é um serviço de gerenciamento centralizado de contas."
      }
    }
  },
  {
    id: 119,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa deseja proteger suas informações, sistemas e ativos da Nuvem AWS enquanto executa tarefas de avaliação e mitigação de riscos. Qual pilar do AWS Well-Architected Framework é apoiado por essas metas?",
    options: [
      "Segurança",
      "Confiabilidade",
      "Excelência operacional",
      "Eficiência de desempenho"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O pilar de Segurança do AWS Well-Architected Framework foca na proteção de informações, sistemas e ativos por meio de avaliações de risco e estratégias de mitigação.",
      incorrect: {
        1: "Confiabilidade foca na recuperação de falhas e disponibilidade contínua.",
        2: "Excelência operacional foca na execução e monitoramento de sistemas para entregar valor de negócio.",
        3: "Eficiência de desempenho foca no uso otimizado de recursos computacionais."
      }
    }
  },
  {
    id: 120,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual é o propósito de ter um gateway de internet dentro de uma VPC?",
    options: [
      "Para criar uma conexão VPN com a VPC.",
      "Para impor restrições de largura de banda ao tráfego da Internet.",
      "Para balancear a carga do tráfego da Internet nas instâncias do Amazon EC2.",
      "Para permitir a comunicação entre a VPC e a Internet."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Internet Gateway é um componente horizontalmente escalável e redundante da VPC que permite a comunicação de entrada e saída entre instâncias em sub-redes públicas e a internet.",
      incorrect: {
        0: "Conexões VPN utilizam um Virtual Private Gateway ou Transit Gateway.",
        1: "O Internet Gateway não impõe restrições de largura de banda.",
        2: "O balanceamento de carga é realizado pelo Elastic Load Balancing (ELB)."
      }
    }
  },
  {
    id: 121,
    domain: "Segurança e Conformidade",
    question: "Quais tarefas são responsabilidades do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS? (Escolha dois.)",
    options: [
      "Configurar o grupo de segurança fornecido pela AWS.",
      "Classificar os ativos da empresa na Nuvem AWS.",
      "Determine quais zonas de disponibilidade usar para buckets do Amazon S3.",
      "Corrigir ou atualizar o Amazon DynamoDB.",
      "Selecione instâncias do Amazon EC2 para executar o AWS Lambda."
    ],
    correctAnswers: [0, 1],
    explanation: {
      correct: "O cliente é responsável pela segurança 'na' nuvem, o que inclui configurar regras de Security Groups e gerenciar/classificar seus próprios dados e ativos.",
      incorrect: {
        2: "O Amazon S3 replica dados automaticamente entre várias Zonas de Disponibilidade sem configuração manual do cliente.",
        3: "O Amazon DynamoDB é um serviço gerenciado; a AWS aplica todas as atualizações.",
        4: "O AWS Lambda é serverless; a AWS gerencia toda a infraestrutura subjacente."
      }
    }
  },
  {
    id: 122,
    domain: "Conceitos de Nuvem",
    question: "Quais das alternativas a seguir são pilares do AWS Well-Architected Framework? (Escolha dois.)",
    options: [
      "Disponibilidade",
      "Confiabilidade",
      "Escalabilidade",
      "Design responsivo",
      "Excelência operacional"
    ],
    correctAnswers: [1, 4],
    explanation: {
      correct: "Os seis pilares oficiais do AWS Well-Architected Framework são: Excelência Operacional, Segurança, Confiabilidade, Eficiência de Desempenho, Otimização de Custos e Sustentabilidade.",
      incorrect: {
        0: "Disponibilidade é uma característica arquitetural, não um dos seis pilares.",
        2: "Escalabilidade é um benefício da nuvem, não um pilar.",
        3: "Design responsivo é um conceito de interface front-end."
      }
    }
  },
  {
    id: 123,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço ou recurso da AWS é usado para enviar mensagens de texto e e-mail de aplicativos distribuídos?",
    options: [
      "Amazon EC2",
      "Amazon Simple Notification Service (Amazon SNS)",
      "Alertas do Amazon CloudWatch",
      "Amazon Simple Queue Service (Amazon SQS)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon SNS é um serviço de mensagens pub/sub totalmente gerenciado que envia notificações push, SMS (mensagens de texto) e e-mails para assinantes e sistemas distribuídos.",
      incorrect: {
        0: "Amazon EC2 fornece servidores virtuais na nuvem.",
        2: "Alertas do CloudWatch disparam ações com base em métricas, utilizando o SNS por baixo dos panos para enviar notificações.",
        3: "Amazon SQS é um serviço de filas para troca de mensagens entre aplicações, não envia SMS ou e-mails diretamente."
      }
    }
  },
  {
    id: 124,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa possui 5 TB de dados armazenados no Amazon S3. A empresa planeja ocasionalmente realizar consultas nos dados para análise. Qual serviço da AWS a empresa deve usar para executar essas consultas da maneira MAIS econômica?",
    options: [
      "Amazon Redshift",
      "Amazon Kinesis",
      "Amazon RDS",
      "Amazon Athena"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Athena é um serviço de consulta interativa serverless que permite analisar dados diretamente no Amazon S3 usando SQL padrão, pagando apenas por terabyte verificado — ideal para consultas ocasionais.",
      incorrect: {
        0: "Amazon Redshift exige manter um cluster de data warehouse provisionado, sendo mais caro para consultas esporádicas.",
        1: "Amazon Kinesis processa fluxos contínuos de dados em tempo real.",
        2: "Amazon RDS é um banco de dados relacional transacional, inadequado para consultar arquivos estáticos no S3."
      }
    }
  },
  {
    id: 125,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual serviço da AWS é sempre fornecido gratuitamente?",
    options: [
      "AWS WAF",
      "Elastic Load Balancers",
      "Amazon S3",
      "AWS Identity and Access Management (IAM)"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS IAM é um recurso fundamental de controle de acesso oferecido sem custo adicional para todas as contas da AWS.",
      incorrect: {
        0: "AWS WAF cobra por ACLs da web, regras e volume de requisições inspecionadas.",
        1: "Elastic Load Balancers cobram por hora de execução e capacidade utilizada (LCUs).",
        2: "Amazon S3 cobra pelo armazenamento ocupado, requisições e transferência de dados após o nível gratuito."
      }
    }
  },
  {
    id: 126,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja monitorar grupos de segurança mal configurados que permitem acesso irrestrito a portas específicas. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "AWS Trusted Advisor",
      "Amazon CloudWatch",
      "Amazon GuardDuty",
      "AWS Health Dashboard"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Trusted Advisor possui verificações nativas na categoria de Segurança que alertam quando Security Groups permitem acesso irrestrito (0.0.0.0/0) a portas sensíveis.",
      incorrect: {
        1: "Amazon CloudWatch monitora métricas de desempenho e logs.",
        2: "Amazon GuardDuty detecta atividades maliciosas e ameaças ativas.",
        3: "AWS Health Dashboard informa sobre o status operacional dos serviços da AWS."
      }
    }
  },
  {
    id: 127,
    domain: "Segurança e Conformidade",
    question: "Qual serviço da AWS pode identificar quando uma instância do Amazon EC2 foi encerrada?",
    options: [
      "Amazon EventBridge",
      "AWS CloudTrail",
      "AWS Compute Optimizer",
      "AWS Identity and Access Management (IAM)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS CloudTrail registra todas as chamadas de API na conta, incluindo a chamada TerminateInstances, mostrando quem encerrou a instância EC2 e quando.",
      incorrect: {
        0: "Amazon EventBridge roteia eventos em tempo real entre serviços, não é o repositório de auditoria histórica.",
        2: "AWS Compute Optimizer recomenda tipos ideais de instâncias com base em métricas de uso.",
        3: "AWS IAM gerencia permissões e identidades."
      }
    }
  },
  {
    id: 128,
    domain: "Conceitos de Nuvem",
    question: "Qual recurso do AWS Cloud Adoption Framework (AWS CAF) pertence à perspectiva das pessoas?",
    options: [
      "Gestão de eventos",
      "Arquitetura de dados",
      "Fluência na nuvem",
      "Parceria estratégica"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Fluência na nuvem (Cloud Fluency), transformação da força de trabalho e evolução cultural são capacidades centrais da perspectiva de Pessoas (People) do AWS CAF.",
      incorrect: {
        0: "Gestão de eventos pertence à perspectiva de Operações.",
        1: "Arquitetura de dados pertence à perspectiva de Plataforma.",
        3: "Parceria estratégica pertence à perspectiva de Negócios."
      }
    }
  },
  {
    id: 129,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa de comércio eletrônico migrou sua infraestrutura de TI de um data center local para a Nuvem AWS. Qual custo é de responsabilidade direta da empresa?",
    options: [
      "Custo de segurança física para o data center AWS",
      "Custo de energia para os servidores AWS.",
      "Custo da infraestrutura de hardware na AWS.",
      "Custo das licenças de software aplicativo."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A empresa continua responsável pelos custos de licenciamento de softwares de terceiros ou aplicativos que ela própria instala e gerencia na nuvem.",
      incorrect: {
        0: "A segurança física dos data centers é coberta pela AWS.",
        1: "O consumo de energia e refrigeração dos servidores é responsabilidade da AWS.",
        2: "A aquisição e manutenção do hardware físico são responsabilidades da AWS."
      }
    }
  },
  {
    id: 130,
    domain: "Segurança e Conformidade",
    question: "Qual dos seguintes serviços pode ser usado para bloquear o tráfego de rede para uma instância? (Escolha dois.)",
    options: [
      "Amazon CloudWatch",
      "Security groups (Grupos de Segurança)",
      "Amazon Virtual Private Cloud (Amazon VPC) Flow logs",
      "Network ACLs (ACLs de Rede)",
      "AWS CloudTrail"
    ],
    correctAnswers: [1, 3],
    explanation: {
      correct: "Security Groups (no nível da instância) e Network ACLs (no nível da sub-rede) atuam como firewalls virtuais que controlam e bloqueiam o tráfego de rede para instâncias EC2.",
      incorrect: {
        0: "Amazon CloudWatch monitora métricas e logs, não bloqueia tráfego.",
        2: "VPC Flow Logs apenas registra metadados do tráfego de rede para análise.",
        4: "AWS CloudTrail audita chamadas de API na conta."
      }
    }
  },
  {
    id: 131,
    domain: "Conceitos de Nuvem",
    question: "O que significa o conceito de agilidade na computação em nuvem AWS? (Escolha dois.)",
    options: [
      "O baixo custo de entrada na computação em nuvem",
      "A capacidade de experimentar rapidamente.",
      "A velocidade com que a AWS cria novas regiões da AWS.",
      "A velocidade com que os recursos da AWS são implementados.",
      "A eliminação do desperdício de capacidade"
    ],
    correctAnswers: [1, 3],
    explanation: {
      correct: "Na nuvem AWS, agilidade significa a velocidade com que novos recursos de TI são disponibilizados aos desenvolvedores e a facilidade de experimentar e inovar rapidamente com baixo risco.",
      incorrect: {
        0: "Baixo custo inicial refere-se à troca de despesas de capital por variáveis.",
        2: "A expansão global da AWS refere-se ao alcance global, não à agilidade operacional do cliente.",
        4: "A eliminação de desperdício refere-se à elasticidade e otimização de custos."
      }
    }
  },
  {
    id: 132,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa deseja receber uma notificação quando um limite de custo específico da AWS for atingido. Quais serviços ou ferramentas da AWS a empresa pode usar para atender a esse requisito? (Escolha dois.)",
    options: [
      "Cost Explorer",
      "Amazon CloudWatch",
      "AWS Cost and Usage Report",
      "Amazon Simple Queue Service (Amazon SQS)",
      "AWS Budgets"
    ],
    correctAnswers: [1, 4],
    explanation: {
      correct: "O AWS Budgets envia alertas personalizados quando gastos ultrapassam orçamentos definidos, e os alarmes de cobrança do Amazon CloudWatch (Billing Alarms) também notificam quando a fatura estimada atinge um limite.",
      incorrect: {
        0: "Cost Explorer permite visualizar e analisar custos históricos, sem alertas automáticos de limite.",
        2: "AWS Cost and Usage Report exporta arquivos detalhados de faturamento para o S3.",
        3: "Amazon SQS é um serviço de filas de mensagens entre aplicações."
      }
    }
  },
  {
    id: 133,
    domain: "Segurança e Conformidade",
    question: "Uma empresa possui uma conta AWS. A empresa deseja auditar sua senha e acessar detalhes de rotação de chaves para fins de conformidade. Qual serviço ou ferramenta da AWS atenderá a esse requisito?",
    options: [
      "AWS Audit Manager",
      "IAM Credential Report",
      "IAM Access Analyzer",
      "AWS Artifact"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O IAM Credential Report gera um relatório em CSV listando todos os usuários da conta e o status de suas credenciais (senhas, chaves de acesso, data da última rotação e MFA).",
      incorrect: {
        0: "AWS Audit Manager auxilia na coleta contínua de evidências para auditorias de conformidade geral.",
        2: "IAM Access Analyzer identifica recursos compartilhados externamente.",
        3: "AWS Artifact fornece relatórios de conformidade da própria infraestrutura da AWS."
      }
    }
  },
  {
    id: 134,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa executa milhares de simulações simultâneas usando o AWS Batch. Cada simulação não tem estado, é tolerante a falhas e dura até 3 horas. Qual modelo de precificação permite à empresa otimizar custos e atender a esses requisitos?",
    options: [
      "Instâncias Spot",
      "Instâncias Sob Demanda",
      "Instâncias Reservadas",
      "Instâncias Dedicadas"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Cargas de trabalho sem estado (stateless) e tolerantes a falhas são o caso de uso ideal para Instâncias Spot, que oferecem descontos de até 90% sobre o preço sob demanda.",
      incorrect: {
        1: "Instâncias Sob Demanda são mais caras e desnecessárias quando a aplicação tolera interrupções.",
        2: "Instâncias Reservadas exigem compromisso de 1 a 3 anos.",
        3: "Instâncias Dedicadas têm alto custo e são voltadas a requisitos de conformidade."
      }
    }
  },
  {
    id: 135,
    domain: "Faturamento, Preços e Suporte",
    question: "Em que nível de suporte os usuários recebem acesso a um concierge de suporte?",
    options: [
      "Basic Support",
      "Developer Support",
      "Business Support",
      "Enterprise Support"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A equipe de Concierge Support (especialistas em faturamento e gestão de contas) está disponível exclusivamente no plano AWS Enterprise Support.",
      incorrect: {
        0: "Basic Support oferece apenas suporte básico de faturamento e fóruns.",
        1: "Developer Support oferece suporte técnico por e-mail em horário comercial.",
        2: "Business Support oferece suporte técnico 24/7, mas não inclui Concierge Support nem TAM."
      }
    }
  },
  {
    id: 136,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa está migrando para a Nuvem AWS. A empresa deseja compreender e identificar possíveis configurações incorretas de segurança ou comportamentos inesperados. A empresa deseja priorizar quaisquer controles de proteção de que possa precisar. Qual recurso de perspectiva de segurança do AWS Cloud Adoption Framework (AWS CAF) atenderá a esses requisitos?",
    options: [
      "Gerenciamento de identidade e acesso",
      "Engenharia de plataforma",
      "Disponibilidade e gestão de continuidade",
      "Detecção de ameaças"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A capacidade de Detecção de ameaças (Threat Detection) na perspectiva de Segurança do AWS CAF ajuda a identificar configurações incorretas e comportamentos anômalos para priorizar controles de proteção.",
      incorrect: {
        0: "Gerenciamento de identidade e acesso foca em autenticação e autorização de usuários.",
        1: "Engenharia de plataforma pertence à perspectiva de Plataforma.",
        2: "Disponibilidade e gestão de continuidade pertence à perspectiva de Operações."
      }
    }
  },
  {
    id: 137,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual dos seguintes é um serviço de banco de dados grafos totalmente gerenciado na AWS?",
    options: [
      "Amazon FSx",
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon Neptune"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Neptune é um serviço de banco de dados de grafos rápido, confiável e totalmente gerenciado, otimizado para armazenar e navegar por relacionamentos altamente conectados.",
      incorrect: {
        0: "Amazon FSx é um serviço de sistemas de arquivos gerenciados.",
        1: "Amazon DynamoDB é um banco de dados NoSQL de chave-valor e documentos.",
        2: "Amazon Aurora é um banco de dados relacional."
      }
    }
  },
  {
    id: 138,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual recurso da AWS oferece uma plataforma gratuita para os usuários da AWS ingressarem em grupos da comunidade, fazerem perguntas, encontrarem respostas e lerem artigos gerados pela comunidade sobre práticas recomendadas?",
    options: [
      "AWS re:Post",
      "AWS Knowledge Center",
      "AWS Enterprise Support",
      "AWS IQ"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS re:Post é o serviço gratuito de perguntas e respostas impulsionado pela comunidade da AWS, substituindo os antigos fóruns da AWS.",
      incorrect: {
        1: "AWS Knowledge Center contém artigos oficiais de perguntas frequentes criados pelos engenheiros da AWS.",
        2: "AWS Enterprise Support é o plano pago mais alto de suporte técnico.",
        3: "AWS IQ permite contratar especialistas certificados terceirizados sob demanda para projetos pagos."
      }
    }
  },
  {
    id: 139,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa migrar um banco de dados PostgreSQL local para o Amazon RDS. Qual serviço ou ferramenta da AWS a empresa deve usar para atender a esse requisito?",
    options: [
      "AWS Database Migration Service (AWS DMS)",
      "Cloud Adoption Readiness Tool",
      "AWS Migration Hub",
      "AWS Application Migration Service"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Database Migration Service (AWS DMS) permite migrar bancos de dados relacionais e não relacionais para a AWS de forma rápida e segura com tempo de inatividade mínimo.",
      incorrect: {
        1: "Cloud Adoption Readiness Tool avalia a prontidão organizacional para a nuvem.",
        2: "AWS Migration Hub fornece um painel centralizado para acompanhar o progresso de várias migrações.",
        3: "AWS Application Migration Service migra servidores completos (lift-and-shift), não bancos de dados especificamente."
      }
    }
  },
  {
    id: 140,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS converte texto em vozes realistas?",
    options: [
      "Amazon Transcribe",
      "Amazon Textract",
      "Amazon Rekognition",
      "Amazon Polly"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Polly utiliza aprendizado profundo para sintetizar fala humana realista a partir de texto (Text-to-Speech).",
      incorrect: {
        0: "Amazon Transcribe faz o inverso: converte fala/áudio em texto (Speech-to-Text).",
        1: "Amazon Textract extrai texto, manuscritos e dados estruturados de documentos digitalizados.",
        2: "Amazon Rekognition analisa imagens e vídeos."
      }
    }
  },
  {
    id: 141,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa pesquisar texto em documentos armazenados no Amazon S3. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Rekognition",
      "Amazon Kendra",
      "Amazon Polly",
      "Amazon Lex"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Kendra é um serviço de pesquisa inteligente corporativa alimentado por machine learning que indexa e busca respostas em documentos não estruturados armazenados no S3 e outros repositórios.",
      incorrect: {
        0: "Amazon Rekognition analisa imagens e vídeos.",
        2: "Amazon Polly converte texto em áudio.",
        3: "Amazon Lex constrói interfaces de conversação (chatbots) com voz e texto."
      }
    }
  },
  {
    id: 142,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja um serviço de banco de dados de série temporal que facilite o armazenamento e a análise de trilhões de eventos todos os dias. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "Amazon Timestream",
      "Amazon Forecast",
      "Amazon DocumentDB (with MongoDB compatibility)",
      "Amazon Neptune"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon Timestream é um banco de dados de séries temporais (time-series) rápido, escalável e serverless criado especificamente para IoT e aplicações operacionais que geram trilhões de eventos diários.",
      incorrect: {
        1: "Amazon Forecast utiliza machine learning para gerar previsões de séries temporais.",
        2: "Amazon DocumentDB é um banco de dados de documentos compatível com MongoDB.",
        3: "Amazon Neptune é um banco de dados de grafos."
      }
    }
  },
  {
    id: 143,
    domain: "Segurança e Conformidade",
    question: "Quais dos itens a seguir são recursos de ACLs de rede conforme usados na Nuvem AWS? (Escolha dois.)",
    options: [
      "Eles avaliam todas as regras antes de permitir o tráfego.",
      "Tem estado (stateful).",
      "Eles operam no nível da instância.",
      "Eles processam as regras em ordem, começando pela regra de número mais baixo, ao decidir se permitem o tráfego.",
      "Não tem estado (stateless)."
    ],
    correctAnswers: [3, 4],
    explanation: {
      correct: "As Network ACLs (NACLs) são sem estado (stateless — o tráfego de retorno precisa ser explicitamente permitido) e avaliam as regras em ordem crescente pelo número da regra.",
      incorrect: {
        0: "Avaliar todas as regras antes de decidir é o comportamento dos Security Groups, não das NACLs.",
        1: "Security Groups são stateful; NACLs são stateless.",
        2: "Security Groups operam no nível da instância; NACLs operam no nível da sub-rede."
      }
    }
  },
  {
    id: 144,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual dos itens a seguir é um serviço gerenciado da AWS usado especificamente para extrair, transformar e carregar dados (ETL)?",
    options: [
      "AWS Glue",
      "AWS Snowball Edge",
      "Amazon Athena",
      "Amazon S3"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Glue é um serviço serverless de integração de dados que facilita descobrir, preparar, extrair, transformar e carregar (ETL) dados para análise.",
      incorrect: {
        1: "AWS Snowball Edge é um dispositivo físico de transferência de dados e computação de borda.",
        2: "Amazon Athena executa consultas SQL interativas no S3.",
        3: "Amazon S3 é armazenamento de objetos."
      }
    }
  },
  {
    id: 145,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa deseja armazenar dados no Amazon S3. A empresa raramente acessa os dados e os dados podem ser regenerados se necessário. A empresa deseja armazenar os dados na classe de armazenamento mais econômica. Qual classe de armazenamento S3 atenderá a esse requisito?",
    options: [
      "S3 Intelligent-Tiering",
      "S3 Standard-Infrequent Access (S3 Standard-IA)",
      "S3 Standard",
      "S3 One Zone-Infrequent Access (S3 One Zone-IA)"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A classe S3 One Zone-IA armazena dados em uma única Zona de Disponibilidade por um custo 20% menor que o S3 Standard-IA, sendo ideal para dados raramente acessados e facilmente recriáveis.",
      incorrect: {
        0: "S3 Intelligent-Tiering cobra taxa de monitoramento e move dados automaticamente entre camadas Multi-AZ.",
        1: "S3 Standard-IA replica dados em pelo menos três Zonas de Disponibilidade, custando mais que o One Zone-IA.",
        2: "S3 Standard é projetado para dados acessados com frequência e tem custo mais alto."
      }
    }
  },
  {
    id: 146,
    domain: "Segurança e Conformidade",
    question: "Uma empresa está usando o Amazon DynamoDB para seu banco de dados de aplicativos. Quais tarefas são de responsabilidade da AWS, de acordo com o modelo de responsabilidade compartilhada da AWS? (Escolha dois.)",
    options: [
      "Classificar os dados.",
      "Fornece terminais públicos para armazenar e recuperar dados.",
      "Gerenciar a camada de infraestrutura e o sistema operacional.",
      "Configurar permissões de acesso.",
      "Gerenciar opções de criptografia."
    ],
    correctAnswers: [1, 2],
    explanation: {
      correct: "Como o Amazon DynamoDB é um serviço gerenciado serverless, a AWS gerencia toda a infraestrutura subjacente, o sistema operacional e fornece os endpoints públicos de API para acesso.",
      incorrect: {
        0: "Classificar os dados é sempre responsabilidade do cliente.",
        3: "Configurar políticas e permissões de acesso no IAM é responsabilidade do cliente.",
        4: "Escolher e gerenciar as chaves/opções de criptografia pertence ao cliente."
      }
    }
  },
  {
    id: 147,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está hospedando um aplicativo na Nuvem AWS. A empresa deseja verificar se os serviços subjacentes da AWS e a infraestrutura geral da AWS estão operando normalmente. Qual combinação de serviços da AWS a empresa pode usar para coletar as informações necessárias? (Escolha dois.)",
    options: [
      "AWS Personal Health Dashboard",
      "AWS Service Catalog",
      "AWS Service Health Dashboard",
      "AWS Trusted Advisor",
      "AWS Systems Manager"
    ],
    correctAnswers: [0, 2],
    explanation: {
      correct: "O AWS Service Health Dashboard exibe o status geral da infraestrutura global dos serviços da AWS, enquanto o AWS Personal Health Dashboard fornece alertas personalizados sobre eventos que impactam especificamente os recursos da sua conta.",
      incorrect: {
        1: "AWS Service Catalog gerencia catálogos de produtos de TI aprovados.",
        3: "AWS Trusted Advisor fornece recomendações de otimização e melhores práticas.",
        4: "AWS Systems Manager gerencia operações e automação de instâncias."
      }
    }
  },
  {
    id: 148,
    domain: "Segurança e Conformidade",
    question: "Uma organização quer detectar atividades potencialmente maliciosas com análise contínua de sinais de ameaças. Qual serviço é adequado?",
    options: [
      "AWS WAF",
      "AWS CloudFormation",
      "Amazon GuardDuty",
      "Amazon Route 53"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O Amazon GuardDuty é um serviço de detecção inteligente de ameaças que monitora continuamente logs do CloudTrail, VPC Flow Logs e DNS usando machine learning para identificar atividades maliciosas.",
      incorrect: {
        0: "AWS WAF bloqueia exploits web na camada HTTP/HTTPS.",
        1: "AWS CloudFormation provisiona infraestrutura como código.",
        3: "Amazon Route 53 é um serviço gerenciado de DNS."
      }
    }
  },
  {
    id: 149,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um sistema precisa executar código em resposta ao upload de arquivos S3 sem gerenciar servidores. Qual serviço é adequado?",
    options: [
      "Amazon EBS",
      "AWS Lambda",
      "Amazon EC2 Dedicated Hosts",
      "AWS Direct Connect"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Lambda permite executar código serverless em resposta direta a eventos (como um upload S3 ObjectCreated) sem provisionar ou gerenciar servidores.",
      incorrect: {
        0: "Amazon EBS é armazenamento em bloco para instâncias EC2.",
        2: "Amazon EC2 Dedicated Hosts são servidores físicos dedicados.",
        3: "AWS Direct Connect é uma conexão de rede dedicada."
      }
    }
  },
  {
    id: 150,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual afirmação descreve corretamente uma Região AWS?",
    options: [
      "Um único rack em um data center",
      "Uma rede de distribuição de conteúdo",
      "Um endereço IP público reservado",
      "Área geográfica que contém múltiplas Zonas de Disponibilidade"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Cada Região AWS é uma localização geográfica independente composta por múltiplas Zonas de Disponibilidade (AZs) isoladas e fisicamente separadas.",
      incorrect: {
        0: "Uma Região contém vários data centers completos, não um único rack.",
        1: "Rede de distribuição de conteúdo descreve o Amazon CloudFront.",
        2: "Endereço IP público reservado descreve um Elastic IP."
      }
    }
  },
  {
    id: 151,
    domain: "Segurança e Conformidade",
    question: "Uma SCP permite uma ação, mas a política IAM da role não a autoriza. Qual é o resultado esperado?",
    options: [
      "O serviço ignora políticas IAM",
      "A SCP concede automaticamente a ação",
      "A role recebe permissões de administrador",
      "A ação não é permitida apenas pela SCP"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Service Control Policies (SCPs) definem apenas o limite máximo de permissões (guardrails), mas não concedem permissões por si só. A ação precisa ser explicitamente permitida pela política do IAM da entidade.",
      incorrect: {
        0: "As políticas IAM sempre são avaliadas dentro da conta.",
        1: "SCPs nunca concedem permissões efetivas sozinhas; elas apenas filtram o que pode ser permitido.",
        2: "Nenhuma permissão administrativa é atribuída automaticamente."
      }
    }
  },
  {
    id: 152,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma equipe quer orquestrar uma sequência de etapas, com decisões e tentativas de repetição entre serviços. Qual serviço usar?",
    options: [
      "Amazon EBS",
      "Amazon CloudFront",
      "AWS Step Functions",
      "AWS Batch"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Step Functions é um serviço de orquestração serverless baseado em máquinas de estado que coordena fluxos de trabalho com ramificações condicionais, tratamento de erros e tentativas de repetição (retries).",
      incorrect: {
        0: "Amazon EBS fornece armazenamento em blocos para instâncias EC2.",
        1: "Amazon CloudFront é uma rede de entrega de conteúdo (CDN).",
        3: "AWS Batch agenda e executa trabalhos de computação em lote."
      }
    }
  },
  {
    id: 153,
    domain: "Conceitos de Nuvem",
    question: "Uma aplicação recebe pedidos e os processa de forma assíncrona para que picos não sobrecarreguem o serviço de processamento. Qual princípio é evidenciado?",
    options: [
      "Armazenamento exclusivamente em blocos",
      "Dependência síncrona rígida",
      "Desacoplamento por filas",
      "Escalonamento vertical obrigatório"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O desacoplamento por filas (como o Amazon SQS) absorve picos de tráfego como um buffer intermediário, permitindo que os consumidores processem mensagens no seu próprio ritmo sem falhas em cascata.",
      incorrect: {
        0: "Tipo de armazenamento não resolve acoplamento entre serviços.",
        1: "Dependência síncrona rígida causaria queda no sistema durante picos de acesso.",
        3: "Escalonamento vertical aumenta o tamanho de um servidor único, não desacopla componentes."
      }
    }
  },
  {
    id: 154,
    domain: "Conceitos de Nuvem",
    question: "Qual é uma vantagem de automatizar a infraestrutura com modelos repetíveis?",
    options: [
      "Impedir qualquer mudança futura",
      "Garantir que recursos não gerem cobrança",
      "Dispensar controle de acesso",
      "Reduzir erros manuais e obter implantações consistentes"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "A Infraestrutura como Código (IaC) elimina configurações manuais propensas a falhas humanas e garante que ambientes de desenvolvimento, homologação e produção sejam implantados de forma idêntica.",
      incorrect: {
        0: "Templates podem e devem ser versionados e atualizados continuamente.",
        1: "Recursos provisionados via IaC são cobrados normalmente conforme o uso.",
        2: "O controle de acesso (IAM) continua sendo obrigatório e auditado."
      }
    }
  },
  {
    id: 155,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma equipe precisa executar contêineres usando Kubernetes gerenciado. Qual serviço atende?",
    options: [
      "Amazon ECR",
      "AWS Elastic Beanstalk",
      "Amazon ECS apenas",
      "Amazon EKS"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Elastic Kubernetes Service (Amazon EKS) é o serviço totalmente gerenciado para executar e orquestrar clusters Kubernetes na AWS.",
      incorrect: {
        0: "Amazon ECR é um registro privado para armazenar imagens Docker.",
        1: "AWS Elastic Beanstalk implanta aplicações web sem focar em orquestração Kubernetes.",
        2: "Amazon ECS utiliza o orquestrador proprietário da AWS, não a API padrão do Kubernetes."
      }
    }
  },
  {
    id: 156,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma aplicação deve servir conteúdo estático com baixa latência a usuários distribuídos pelo mundo. Qual componente da infraestrutura global é mais relevante?",
    options: [
      "Volumes EBS",
      "Políticas SCP",
      "Grupos IAM",
      "Locais de borda"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Os Locais de borda (Edge Locations) são pontos de presença globais usados pelo Amazon CloudFront para armazenar conteúdo estático em cache próximo aos usuários finais.",
      incorrect: {
        0: "Volumes EBS são discos locais vinculados a uma única Zona de Disponibilidade.",
        1: "Políticas SCP gerenciam limites de permissões no AWS Organizations.",
        2: "Grupos IAM organizam permissões de usuários."
      }
    }
  },
  {
    id: 157,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Instâncias Linux em várias AZs precisam acessar um sistema de arquivos compartilhado por NFS. Qual serviço é mais apropriado?",
    options: [
      "Amazon S3 Glacier",
      "Amazon EFS",
      "Amazon EBS",
      "Amazon DynamoDB"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Elastic File System (Amazon EFS) fornece armazenamento de arquivos elástico e compartilhado via protocolo NFSv4, acessível simultaneamente por múltiplas instâncias EC2 em várias Zonas de Disponibilidade.",
      incorrect: {
        0: "Amazon S3 Glacier é armazenamento frio para arquivamento de objetos.",
        2: "Amazon EBS é armazenamento em bloco anexado a instâncias dentro de uma única AZ.",
        3: "Amazon DynamoDB é um banco de dados NoSQL."
      }
    }
  },
  {
    id: 158,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa planeja migrar aplicações e deseja identificar dependências e organizar ondas de migração. Qual abordagem é mais apropriada?",
    options: [
      "Descobrir e avaliar o portfólio antes da migração",
      "Comprar servidores locais adicionais antes de começar",
      "Ignorar dependências entre aplicações",
      "Migrar todas as aplicações no mesmo dia"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A fase de descoberta e avaliação do portfólio permite mapear dependências entre servidores e bancos de dados, reduzindo riscos e organizando ondas lógicas de migração.",
      incorrect: {
        1: "Comprar hardware local contraria o objetivo de migrar para a nuvem.",
        2: "Ignorar dependências causa indisponibilidade de sistemas interligados.",
        3: "Migrar tudo de uma vez sem planejamento aumenta drasticamente o risco operacional."
      }
    }
  },
  {
    id: 159,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa quer comparar o custo total de propriedade de infraestrutura local com a nuvem. Qual conceito inclui custos de aquisição, operação e manutenção?",
    options: [
      "RPO",
      "TCO",
      "MFA",
      "DNS"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "TCO (Total Cost of Ownership - Custo Total de Propriedade) engloba todos os custos diretos e indiretos de manter um ambiente local (servidores, energia, refrigeração, espaço físico e equipe) versus a nuvem.",
      incorrect: {
        0: "RPO (Recovery Point Objective) define a perda máxima aceitável de dados medida em tempo.",
        2: "MFA (Multi-Factor Authentication) é autenticação multifator.",
        3: "DNS (Domain Name System) traduz nomes de domínio em endereços IP."
      }
    }
  },
  {
    id: 160,
    domain: "Segurança e Conformidade",
    question: "Uma empresa precisa disponibilizar acesso centralizado e federado para funcionários em várias contas AWS. Qual serviço atende?",
    options: [
      "AWS Shield",
      "Amazon Route 53",
      "AWS IAM Identity Center",
      "Amazon SQS"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS IAM Identity Center (sucessor do AWS Single Sign-On) centraliza o gerenciamento de acesso único (SSO) e federação de identidades para múltiplas contas do AWS Organizations e aplicativos em nuvem.",
      incorrect: {
        0: "AWS Shield protege contra ataques DDoS.",
        1: "Amazon Route 53 é um serviço de DNS.",
        3: "Amazon SQS é um serviço de filas de mensagens."
      }
    }
  },
  {
    id: 161,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um banco de dados instalado em EC2 necessita de armazenamento em blocos persistente. Qual serviço atende?",
    options: [
      "Amazon EFS",
      "AWS Snowball Edge",
      "Amazon S3",
      "Amazon EBS"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Elastic Block Store (Amazon EBS) fornece volumes de armazenamento em blocos persistentes e de baixa latência, ideais para bancos de dados executados em instâncias EC2.",
      incorrect: {
        0: "Amazon EFS é um sistema de arquivos compartilhado via rede (NFS).",
        1: "AWS Snowball Edge é um dispositivo físico de transferência offline.",
        2: "Amazon S3 é armazenamento de objetos, inadequado para arquivos ativos de bancos transacionais."
      }
    }
  },
  {
    id: 162,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa distribuir requisições HTTP entre instâncias EC2 em múltiplas AZs. Qual recurso usar?",
    options: [
      "Amazon SQS",
      "Application Load Balancer",
      "AWS Direct Connect",
      "AWS KMS"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Application Load Balancer (ALB) opera na camada 7 (HTTP/HTTPS) e distribui automaticamente o tráfego web entre instâncias saudáveis em várias Zonas de Disponibilidade.",
      incorrect: {
        0: "Amazon SQS é um serviço de filas assíncronas.",
        2: "AWS Direct Connect estabelece conexão privada dedicada entre data center local e AWS.",
        3: "AWS KMS gerencia chaves de criptografia."
      }
    }
  },
  {
    id: 163,
    domain: "Segurança e Conformidade",
    question: "Uma organização usa várias contas AWS e quer estabelecer limites máximos de permissões para contas membro. Qual recurso usar?",
    options: [
      "Políticas de ciclo de vida do S3",
      "AWS Budgets",
      "Amazon CloudFront",
      "Service Control Policies do AWS Organizations"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "As Service Control Policies (SCPs) do AWS Organizations definem os limites máximos de permissões disponíveis para usuários e roles em contas membro.",
      incorrect: {
        0: "Políticas de ciclo de vida gerenciam a retenção e transição de objetos no S3.",
        1: "AWS Budgets monitora limites de gastos financeiros.",
        2: "Amazon CloudFront entrega conteúdo em cache globalmente."
      }
    }
  },
  {
    id: 164,
    domain: "Conceitos de Nuvem",
    question: "Uma organização deseja reduzir o impacto ambiental de suas cargas de trabalho. Qual pilar do AWS Well-Architected aborda diretamente essa meta?",
    options: [
      "Confiabilidade",
      "Segurança",
      "Excelência operacional",
      "Sustentabilidade"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O pilar de Sustentabilidade foca em minimizar os impactos ambientais da execução de cargas de trabalho na nuvem por meio da maximização da utilização e redução do consumo energético.",
      incorrect: {
        0: "Confiabilidade foca na recuperação de falhas e disponibilidade.",
        1: "Segurança foca na proteção de ativos e dados.",
        2: "Excelência operacional foca em automação e monitoramento de processos."
      }
    }
  },
  {
    id: 165,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa hospeda uma aplicação web que precisa de controle sobre o sistema operacional e a instalação de software. Qual serviço escolher?",
    options: [
      "AWS Lambda",
      "Amazon EC2",
      "Amazon SNS",
      "Amazon S3"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon EC2 fornece capacidade computacional redimensionável (IaaS) com controle administrativo total sobre o sistema operacional, pacotes e configurações.",
      incorrect: {
        0: "AWS Lambda abstrai completamente o sistema operacional.",
        2: "Amazon SNS é um serviço de mensagens e notificações.",
        3: "Amazon S3 é armazenamento de objetos."
      }
    }
  },
  {
    id: 166,
    domain: "Segurança e Conformidade",
    question: "Uma equipe quer saber quem alterou uma política de bucket ontem e por qual chamada de API. Qual serviço consultar?",
    options: [
      "AWS CloudTrail",
      "Amazon CloudWatch Metrics",
      "AWS Budgets",
      "VPC Flow Logs"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS CloudTrail registra o histórico completo de chamadas de API na conta, incluindo identidade do autor, horário, endereço IP de origem e parâmetros da alteração.",
      incorrect: {
        1: "Amazon CloudWatch Metrics monitora dados numéricos de desempenho.",
        2: "AWS Budgets acompanha limites de gastos.",
        3: "VPC Flow Logs captura tráfego de rede IP nas interfaces da VPC."
      }
    }
  },
  {
    id: 167,
    domain: "Conceitos de Nuvem",
    question: "Uma equipe quer identificar riscos de segurança, custo e confiabilidade em uma workload existente. Qual framework oferece orientação para essa revisão?",
    options: [
      "AWS Well-Architected Framework",
      "AWS Service Catalog",
      "AWS Organizations",
      "AWS Cloud Adoption Framework"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Well-Architected Framework (junto com a AWS Well-Architected Tool) fornece perguntas e melhores práticas nos seis pilares para revisar arquiteturas e identificar riscos técnicos.",
      incorrect: {
        1: "AWS Service Catalog gerencia catálogos internos de produtos de TI.",
        2: "AWS Organizations gerencia múltiplas contas AWS.",
        3: "AWS Cloud Adoption Framework orienta a transformação organizacional para a nuvem, não a revisão técnica de workloads."
      }
    }
  },
  {
    id: 168,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma startup pretende testar um novo aplicativo por duas semanas, sem comprar servidores e pagando apenas pelos recursos consumidos. Qual benefício da AWS é demonstrado?",
    options: [
      "Necessidade de estimar a capacidade para cinco anos",
      "Eliminação de qualquer custo operacional",
      "Obrigação de usar somente instâncias reservadas",
      "Substituição de despesas fixas por despesas variáveis"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Ao eliminar o investimento inicial em hardware (despesa fixa / CapEx) e pagar apenas pelo consumo real durante as duas semanas (despesa variável / OpEx), a startup aproveita um dos principais benefícios econômicos da nuvem.",
      incorrect: {
        0: "A nuvem elimina a necessidade de adivinhar capacidade a longo prazo.",
        1: "Custos operacionais variáveis existem conforme o uso.",
        2: "Não há obrigação de reserva; o modelo sob demanda atende testes curtos."
      }
    }
  },
  {
    id: 169,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma instância EC2 em subnet pública possui IP público. Qual componente permite uma rota para a Internet?",
    options: [
      "AWS Storage Gateway",
      "Internet Gateway",
      "NAT Gateway obrigatório",
      "Amazon EFS"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Para que uma sub-rede seja pública e permita comunicação bidirecional com a internet, a VPC precisa ter um Internet Gateway anexado e uma rota apontando para ele na tabela de rotas.",
      incorrect: {
        0: "AWS Storage Gateway integra armazenamento local à nuvem.",
        2: "NAT Gateway é usado para sub-redes privadas iniciarem tráfego de saída sem receber conexões de entrada.",
        3: "Amazon EFS é um sistema de arquivos NFS."
      }
    }
  },
  {
    id: 170,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma equipe quer investigar quais serviços elevaram a fatura nos últimos três meses. Qual ferramenta usar?",
    options: [
      "AWS Artifact",
      "AWS Cost Explorer",
      "AWS CloudFormation",
      "AWS Pricing Calculator"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Cost Explorer oferece interface visual interativa para filtrar, agrupar e analisar custos e uso históricos por serviço, conta ou tag ao longo dos últimos meses.",
      incorrect: {
        0: "AWS Artifact disponibiliza relatórios de conformidade.",
        2: "AWS CloudFormation provisiona infraestrutura como código.",
        3: "AWS Pricing Calculator estima custos futuros antes da implantação."
      }
    }
  },
  {
    id: 171,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa quer usar serviços gerenciados para dedicar mais tempo à lógica de negócio e menos à manutenção de servidores. Qual benefício está sendo buscado?",
    options: [
      "Controle físico direto dos data centers",
      "Redução da sobrecarga operacional",
      "Obrigatoriedade de usar bare metal",
      "Necessidade de aplicar patches em todos os hosts AWS"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Serviços gerenciados e serverless transferem tarefas indiferenciadas (como provisionamento, patches de SO e backups) para a AWS, reduzindo a sobrecarga operacional da equipe.",
      incorrect: {
        0: "Clientes não possuem controle físico sobre os data centers da AWS.",
        2: "Serviços gerenciados abstraem o hardware, ao contrário de servidores bare metal.",
        3: "Em serviços gerenciados, a AWS aplica os patches na infraestrutura subjacente."
      }
    }
  },
  {
    id: 172,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma equipe quer preparar e transformar dados por pipelines ETL gerenciados. Qual serviço usar?",
    options: [
      "Amazon Athena",
      "AWS CloudTrail",
      "Amazon Route 53",
      "AWS Glue"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Glue oferece um catálogo de dados unificado e mecanismos ETL serverless para descobrir, limpar, transformar e carregar dados entre fontes.",
      incorrect: {
        0: "Amazon Athena executa consultas SQL ad-hoc diretamente no S3.",
        1: "AWS CloudTrail audita chamadas de API.",
        2: "Amazon Route 53 é um serviço de DNS."
      }
    }
  },
  {
    id: 173,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma organização quer minimizar o impacto de falhas de infraestrutura dentro de uma Região AWS. Qual estratégia é MAIS apropriada?",
    options: [
      "Concentrar instâncias em uma única subnet",
      "Implantar componentes em várias Zonas de Disponibilidade",
      "Criar uma segunda conta na mesma AZ",
      "Usar apenas uma instância com volume maior"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Implantar recursos em múltiplas Zonas de Disponibilidade (Multi-AZ) dentro de uma Região protege a aplicação contra falhas de energia, rede ou desastres em um único data center.",
      incorrect: {
        0: "Uma sub-rede está vinculada a uma única Zona de Disponibilidade, criando ponto único de falha.",
        2: "Contas diferentes na mesma AZ compartilham a mesma infraestrutura física subjacente.",
        3: "Escalonar verticalmente uma única instância não elimina a falha caso a AZ fique indisponível."
      }
    }
  },
  {
    id: 174,
    domain: "Segurança e Conformidade",
    question: "Quais DUAS práticas ajudam a proteger o acesso à conta root da AWS?",
    options: [
      "Habilitar MFA",
      "Desabilitar alertas de login",
      "Criar access keys root para todas as aplicações",
      "Compartilhar credenciais root com operadores",
      "Evitar o uso da conta root em tarefas diárias"
    ],
    correctAnswers: [0, 4],
    explanation: {
      correct: "Ativar a autenticação multifator (MFA) no usuário root e restringir seu uso apenas a tarefas exclusivas da conta (criando usuários/roles IAM para o dia a dia) são práticas fundamentais.",
      incorrect: {
        1: "Alertas de login da conta root devem ser monitorados via CloudTrail/EventBridge, nunca desativados.",
        2: "Chaves de acesso do usuário root nunca devem ser criadas ou usadas em aplicações.",
        3: "As credenciais root jamais devem ser compartilhadas."
      }
    }
  },
  {
    id: 175,
    domain: "Segurança e Conformidade",
    question: "Qual serviço gerencia chaves criptográficas usadas por vários serviços AWS?",
    options: [
      "Amazon Athena",
      "Amazon Route 53",
      "AWS WAF",
      "AWS Key Management Service"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Key Management Service (AWS KMS) permite criar, rotacionar e controlar chaves de criptografia integradas nativamente a serviços como S3, EBS, RDS e DynamoDB.",
      incorrect: {
        0: "Amazon Athena executa consultas SQL no S3.",
        1: "Amazon Route 53 é um serviço de DNS.",
        2: "AWS WAF é um firewall de aplicação web."
      }
    }
  },
  {
    id: 176,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço traduz nomes de domínio e pode realizar verificações de integridade para roteamento DNS?",
    options: [
      "AWS CloudTrail",
      "Amazon EBS",
      "Amazon Inspector",
      "Amazon Route 53"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Route 53 é um serviço web de DNS altamente disponível que traduz domínios em IPs e executa health checks para rotear tráfego apenas para endpoints saudáveis.",
      incorrect: {
        0: "AWS CloudTrail registra logs de auditoria de API.",
        1: "Amazon EBS fornece armazenamento em blocos.",
        2: "Amazon Inspector analisa vulnerabilidades em EC2 e contêineres."
      }
    }
  },
  {
    id: 177,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço é um registro gerenciado para armazenar imagens de contêiner?",
    options: [
      "Amazon Redshift",
      "Amazon ECR",
      "Amazon ECS",
      "Amazon EFS"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Elastic Container Registry (Amazon ECR) é um registro de contêineres totalmente gerenciado que facilita armazenar, gerenciar e implantar imagens Docker e OCI.",
      incorrect: {
        0: "Amazon Redshift é um data warehouse em nuvem.",
        2: "Amazon ECS é um serviço de orquestração de contêineres.",
        3: "Amazon EFS é um sistema de arquivos compartilhado via NFS."
      }
    }
  },
  {
    id: 178,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Quais DUAS características são associadas ao Amazon S3?",
    options: [
      "Armazenamento de objetos",
      "Versionamento de objetos",
      "Volume de blocos anexado como disco de boot EC2",
      "Sistema de arquivos SMB nativo",
      "Banco de dados relacional gerenciado"
    ],
    correctAnswers: [0, 1],
    explanation: {
      correct: "O Amazon S3 é um serviço de armazenamento de objetos escalável e oferece versionamento nativo para manter histórico de alterações e proteger contra exclusões acidentais.",
      incorrect: {
        2: "Volumes de bloco para boot EC2 são fornecidos pelo Amazon EBS.",
        3: "Sistema de arquivos SMB nativo é fornecido pelo Amazon FSx for Windows File Server.",
        4: "Bancos relacionais gerenciados são fornecidos pelo Amazon RDS e Aurora."
      }
    }
  },
  {
    id: 179,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual classe de armazenamento S3 é apropriada para arquivamento de longo prazo com recuperação não imediata e custo reduzido?",
    options: [
      "S3 Standard",
      "S3 Glacier Deep Archive",
      "EBS gp3",
      "S3 Express One Zone"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O S3 Glacier Deep Archive é a classe de armazenamento mais econômica do Amazon S3, projetada para retenção de dados por 7 a 10 anos com tempo de recuperação de 12 a 48 horas.",
      incorrect: {
        0: "S3 Standard é voltado para dados acessados com frequência e acesso imediato.",
        2: "EBS gp3 é um volume de armazenamento em bloco de uso geral, não uma classe do S3.",
        3: "S3 Express One Zone é uma classe de altíssimo desempenho e baixa latência para acessos frequentes."
      }
    }
  },
  {
    id: 180,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço fornece aceleração de tráfego usando a rede global AWS e endereços IP estáticos anycast?",
    options: [
      "AWS Global Accelerator",
      "Amazon Route 53 apenas",
      "Amazon EFS",
      "AWS Snowball"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Global Accelerator atribui dois endereços IP estáticos anycast como ponto de entrada fixo e roteia o tráfego pela rede global otimizada da AWS até os endpoints regionais.",
      incorrect: {
        1: "Route 53 realiza resolução DNS, mas não fornece IPs estáticos anycast nem proxy de tráfego na rede troncal.",
        2: "Amazon EFS é armazenamento de arquivos NFS.",
        3: "AWS Snowball é um dispositivo físico de transferência de dados."
      }
    }
  },
  {
    id: 181,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço publica notificações para vários assinantes por tópicos?",
    options: [
      "Amazon SNS",
      "Amazon SQS",
      "Amazon Athena",
      "Amazon EBS"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon Simple Notification Service (Amazon SNS) utiliza o modelo Publish/Subscribe (pub/sub), onde mensagens enviadas a um tópico são distribuídas simultaneamente a todos os assinantes (Lambda, SQS, HTTP, SMS, e-mail).",
      incorrect: {
        1: "Amazon SQS é um serviço de filas ponto-a-ponto onde cada mensagem é consumida por um único consumidor.",
        2: "Amazon Athena executa consultas SQL no S3.",
        3: "Amazon EBS fornece volumes em bloco."
      }
    }
  },
  {
    id: 182,
    domain: "Faturamento, Preços e Suporte",
    question: "Quais DUAS ferramentas ajudam a gerenciar custos AWS?",
    options: [
      "AWS WAF para relatórios de fatura",
      "Amazon Inspector para cobrança consolidada",
      "AWS Cost Explorer para analisar histórico",
      "AWS Shield para estimativas prévias",
      "AWS Budgets para alertas de orçamento"
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "O AWS Cost Explorer permite analisar o histórico e tendências de gastos, enquanto o AWS Budgets monitora orçamentos definidos e dispara alertas proativos.",
      incorrect: {
        0: "AWS WAF é um firewall de aplicação web.",
        1: "Amazon Inspector verifica vulnerabilidades de software.",
        3: "AWS Shield protege contra ataques DDoS."
      }
    }
  },
  {
    id: 183,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa cria uma plataforma de comércio eletrônico acessível globalmente e deseja usar um serviço web DNS altamente disponível e escalável para conectar os usuários à plataforma. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Route 53",
      "Amazon VPC",
      "Amazon EC2",
      "Amazon RDS"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon Route 53 é o serviço DNS em nuvem altamente disponível e escalável da AWS, projetado para rotear usuários finais para aplicações globais com SLA de 100% de disponibilidade.",
      incorrect: {
        1: "Amazon VPC é a rede virtual privada onde os recursos são hospedados.",
        2: "Amazon EC2 fornece instâncias de computação.",
        3: "Amazon RDS gerencia bancos de dados relacionais."
      }
    }
  },
  {
    id: 184,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa de uma rede de entrega de conteúdo que forneça entrega segura de dados, vídeos, aplicativos e APIs para usuários em todo o mundo, com baixa latência e altas velocidades de transferência. Qual serviço da AWS atende a esses requisitos?",
    options: [
      "Amazon S3",
      "Elastic Load Balancing",
      "Amazon Elastic Transcoder",
      "Amazon CloudFront"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon CloudFront acelera a entrega de conteúdo estático e dinâmico, vídeos e APIs em escala global usando Edge Locations com suporte a HTTPS e integração nativa com AWS Shield e WAF.",
      incorrect: {
        0: "Amazon S3 armazena objetos em regiões específicas.",
        1: "Elastic Load Balancing balanceia tráfego dentro de uma região.",
        2: "Amazon Elastic Transcoder converte arquivos de mídia."
      }
    }
  },
  {
    id: 185,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS permite implantar e gerenciar aplicativos rapidamente na nuvem sem precisar se preocupar com a infraestrutura subjacente, bastando fazer upload do código?",
    options: [
      "AWS Elastic Beanstalk",
      "Amazon EC2",
      "AWS Batch",
      "Amazon Lightsail"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Elastic Beanstalk gerencia automaticamente o provisionamento de capacidade, balanceamento de carga, auto scaling e monitoramento da integridade da aplicação após o envio do código.",
      incorrect: {
        1: "Amazon EC2 exige que você gerencie o sistema operacional e a infraestrutura.",
        2: "AWS Batch executa trabalhos em lote.",
        3: "Amazon Lightsail fornece servidores virtuais privados (VPS) que ainda exigem administração do servidor."
      }
    }
  },
  {
    id: 186,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa executar consultas SQL diretamente em arquivos CSV e Parquet armazenados no Amazon S3 sem provisionar servidores ou carregar dados em um banco. Qual serviço usar?",
    options: [
      "Amazon RDS",
      "Amazon Athena",
      "Amazon ElastiCache",
      "Amazon Neptune"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Athena é um serviço de consulta interativa serverless que lê formatos abertos (CSV, JSON, ORC, Avro, Parquet) diretamente no S3 usando SQL padrão.",
      incorrect: {
        0: "Amazon RDS exige provisionar instâncias e importar os dados para tabelas relacionais.",
        2: "Amazon ElastiCache é um serviço de cache em memória (Redis/Memcached).",
        3: "Amazon Neptune é um banco de dados de grafos."
      }
    }
  },
  {
    id: 187,
    domain: "Segurança e Conformidade",
    question: "Qual serviço da AWS ajuda a proteger aplicativos contra ataques DDoS na camada de rede e transporte, oferecendo proteção básica automática sem custo adicional para todos os clientes AWS?",
    options: [
      "AWS WAF",
      "AWS Shield Standard",
      "Amazon GuardDuty",
      "AWS Firewall Manager"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Shield Standard é ativado automaticamente e gratuitamente para todos os clientes AWS, protegendo contra os ataques DDoS mais comuns nas camadas 3 e 4.",
      incorrect: {
        0: "AWS WAF é cobrado separadamente e atua na camada 7 (HTTP/HTTPS).",
        2: "Amazon GuardDuty é um serviço pago de detecção de ameaças.",
        3: "AWS Firewall Manager gerencia regras de firewall em múltiplas contas."
      }
    }
  },
  {
    id: 188,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa deseja configurar suas cargas de trabalho para executar as funções pretendidas e se recuperar rapidamente de falhas. Qual pilar do AWS Well-Architected Framework se alinha a esses objetivos?",
    options: [
      "Confiabilidade",
      "Sustentabilidade",
      "Eficiência de desempenho",
      "Segurança"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O pilar de Confiabilidade garante que uma carga de trabalho desempenhe sua função pretendida de forma consistente e se recupere automaticamente de interrupções.",
      incorrect: {
        1: "Sustentabilidade foca na eficiência energética e ambiental.",
        2: "Eficiência de desempenho foca na seleção ideal de recursos computacionais.",
        3: "Segurança foca na proteção de dados e controle de acessos."
      }
    }
  },
  {
    id: 189,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja identificar buckets do Amazon S3 que são compartilhados com outra conta da AWS. Qual serviço ou recurso da AWS atenderá a esses requisitos?",
    options: [
      "IAM credential report",
      "AWS Lake Formation",
      "Amazon CloudWatch",
      "IAM Access Analyzer"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O IAM Access Analyzer utiliza raciocínio automatizado para analisar políticas baseadas em recursos e identificar buckets S3, roles IAM ou chaves KMS compartilhados com entidades externas.",
      incorrect: {
        0: "IAM Credential Report audita senhas e chaves de acesso de usuários IAM.",
        1: "AWS Lake Formation facilita a criação e governança de data lakes.",
        2: "Amazon CloudWatch monitora métricas e logs."
      }
    }
  },
  {
    id: 190,
    domain: "Segurança e Conformidade",
    question: "Uma empresa está usando o Amazon DynamoDB. Qual tarefa é de responsabilidade da empresa, segundo o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Gerenciar permissões de acesso ao banco de dados.",
      "Proteja o sistema operacional.",
      "Corrigir o sistema operacional.",
      "Provisionar hosts."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Em serviços gerenciados como o Amazon DynamoDB, o cliente é responsável por configurar políticas do IAM para controlar quem pode ler ou gravar nas tabelas, além de gerenciar seus dados.",
      incorrect: {
        1: "A proteção do sistema operacional subjacente pertence à AWS.",
        2: "Aplicar patches no SO pertence à AWS.",
        3: "Provisionar e manter os servidores físicos pertence à AWS."
      }
    }
  },
  {
    id: 191,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa deseja uma avaliação personalizada de seu ambiente local atual. A empresa deseja entender seus custos operacionais projetados na Nuvem AWS. Qual serviço ou ferramenta da AWS atenderá a esses requisitos?",
    options: [
      "AWS Control Tower",
      "Migration Evaluator",
      "AWS Trusted Advisor",
      "Amazon Inspector"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Migration Evaluator (antigo TSO Logic) cria um caso de negócios baseado em dados reais do ambiente local atual para projetar custos operacionais e economia na Nuvem AWS.",
      incorrect: {
        0: "AWS Control Tower automatiza a configuração e governança de ambientes multi-conta na AWS.",
        2: "AWS Trusted Advisor fornece recomendações de otimização para recursos já implantados na AWS.",
        3: "Amazon Inspector verifica vulnerabilidades de software em instâncias EC2 e contêineres."
      }
    }
  },
  {
    id: 192,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual conceito de nuvem é demonstrado usando o AWS Compute Optimizer?",
    options: [
      "Alcance global",
      "Redimensionamento",
      "Elasticidade",
      "Validação de segurança"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Compute Optimizer utiliza machine learning para analisar métricas históricas de utilização e recomendar os tipos e tamanhos ideais de recursos (Right-sizing / Redimensionamento), evitando superprovisionamento.",
      incorrect: {
        0: "Alcance global refere-se à implantação em regiões da AWS ao redor do mundo.",
        2: "Elasticidade refere-se à expansão e retração automática conforme a demanda varia em tempo real.",
        3: "Validação de segurança não é o propósito do Compute Optimizer."
      }
    }
  },
  {
    id: 193,
    domain: "Faturamento, Preços e Suporte",
    question: "Um usuário tem uma carga de trabalho com estado que será executada no Amazon EC2 pelos próximos três anos. Qual é o modelo de preços MAIS econômico para esta carga de trabalho?",
    options: [
      "Instâncias Reservadas",
      "Instâncias Dedicadas",
      "Instâncias sob demanda",
      "Instâncias spot"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Para cargas de trabalho contínuas, com estado e com horizonte previsível de 3 anos, as Instâncias Reservadas (Reserved Instances) oferecem descontos de até 72% em troca do compromisso de longo prazo.",
      incorrect: {
        1: "Instâncias Dedicadas têm custo elevado por usarem hardware físico exclusivo.",
        2: "Instâncias sob demanda cobram a tarifa padrão sem desconto de compromisso.",
        3: "Instâncias Spot podem ser interrompidas a qualquer momento, sendo inadequadas para cargas com estado contínuas."
      }
    }
  },
  {
    id: 194,
    domain: "Segurança e Conformidade",
    question: "O que um usuário pode realizar usando o AWS CloudTrail?",
    options: [
      "Gere um relatório de credenciais do usuário IAM.",
      "Avalie a conformidade das configurações de recursos da AWS com políticas e diretrizes.",
      "Registrar chamadas de API feitas para serviços AWS.",
      "Certifique-se de que as instâncias do Amazon EC2 sejam corrigidas com as atualizações de segurança mais recentes."
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS CloudTrail registra, monitora e retém atividades da conta relacionadas a ações e chamadas de API em toda a infraestrutura da AWS.",
      incorrect: {
        0: "Relatórios de credenciais são gerados pelo IAM Credential Report.",
        1: "Avaliar conformidade de configurações ao longo do tempo é função do AWS Config.",
        3: "Aplicar patches em instâncias EC2 é função do AWS Systems Manager Patch Manager."
      }
    }
  },
  {
    id: 195,
    domain: "Segurança e Conformidade",
    question: "Uma empresa está planejando hospedar suas cargas de trabalho na AWS. Qual serviço da AWS exige que a empresa atualize e corrija o sistema operacional convidado?",
    options: [
      "Amazon S3",
      "Amazon EC2",
      "Amazon DynamoDB",
      "Amazônia Aurora"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon EC2 é um serviço de Infraestrutura como Serviço (IaaS), no qual o cliente tem controle total sobre o sistema operacional convidado e é responsável por aplicar patches e atualizações.",
      incorrect: {
        0: "Amazon S3 é um serviço gerenciado de armazenamento de objetos sem acesso ao sistema operacional subjacente.",
        2: "Amazon DynamoDB é um banco NoSQL serverless totalmente gerenciado pela AWS.",
        3: "Amazon Aurora é um banco relacional gerenciado onde a AWS mantém o sistema operacional subjacente."
      }
    }
  },
  {
    id: 196,
    domain: "Segurança e Conformidade",
    question: "Qual serviço ou recurso da AWS procurará e identificará recursos da AWS que são compartilhados externamente?",
    options: [
      "AWS Fargate",
      "AWS IAM Access Analyzer",
      "Amazon OpenSearch Service",
      "AWS Control Tower"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS IAM Access Analyzer analisa políticas baseadas em recursos para identificar buckets S3, funções IAM, chaves KMS e outros recursos compartilhados com entidades externas.",
      incorrect: {
        0: "AWS Fargate é computação serverless para contêineres.",
        2: "Amazon OpenSearch Service é um serviço gerenciado de busca e análise de logs.",
        3: "AWS Control Tower configura e governa ambientes multi-conta."
      }
    }
  },
  {
    id: 197,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS uma empresa pode usar para projetar e criar visualmente aplicativos sem servidor?",
    options: [
      "AWS Batch",
      "AWS App Runner",
      "AWS Application Composer",
      "AWS Lambda"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Application Composer (atualmente integrado ao AWS Infrastructure Composer) permite projetar e conectar visualmente arquiteturas serverless em uma tela arrastar-e-soltar, gerando infraestrutura como código automaticamente.",
      incorrect: {
        0: "AWS Batch executa trabalhos de computação em lote.",
        1: "AWS App Runner implanta aplicações web conteinerizadas diretamente do código-fonte ou imagem.",
        3: "AWS Lambda executa funções serverless, mas não é uma ferramenta visual de composição arquitetural."
      }
    }
  },
  {
    id: 198,
    domain: "Segurança e Conformidade",
    question: "Uma empresa implantou uma instância do Amazon EC2. Qual opção é uma responsabilidade da AWS no modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Configuração de dispositivos de infraestrutura",
      "Configuração de grupos de segurança em cada instância",
      "Gerenciando e criptografando dados de aplicativos",
      "Instalação de atualizações e patches de segurança do sistema operacional convidado"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A AWS é responsável pela segurança 'da' nuvem, incluindo a configuração e manutenção física de roteadores, switches e dispositivos de infraestrutura subjacentes.",
      incorrect: {
        1: "Configurar Security Groups é responsabilidade do cliente.",
        2: "Gerenciar e criptografar dados de aplicativos é responsabilidade do cliente.",
        3: "Atualizar o sistema operacional convidado da EC2 é responsabilidade do cliente."
      }
    }
  },
  {
    id: 199,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa gerar relatórios para business intelligence e análises operacionais em petabytes de dados semiestruturados e estruturados. Esses relatórios são produzidos a partir de consultas SQL padrão em dados que estão em um data lake do Amazon S3. Qual serviço da AWS oferece a capacidade de analisar esses dados?",
    options: [
      "Amazon Redshift",
      "Amazon DynamoDB",
      "Amazon Neptune",
      "Amazon RDS"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon Redshift (especialmente com o recurso Redshift Spectrum) permite executar consultas SQL analíticas complexas em escala de petabytes combinando dados do data warehouse com dados diretamente no data lake do Amazon S3.",
      incorrect: {
        1: "Amazon DynamoDB é um banco NoSQL transacional de chave-valor.",
        2: "Amazon Neptune é um banco de dados de grafos.",
        3: "Amazon RDS é voltado para cargas transacionais (OLTP), não análises em escala de petabytes."
      }
    }
  },
  {
    id: 200,
    domain: "Segurança e Conformidade",
    question: "Qual tarefa de manutenção é de responsabilidade do cliente, de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Atualizações e patches de segurança do Amazon EC2",
      "Manutenção do switch de rede",
      "Conectividade física entre zonas de disponibilidade",
      "Atualizações de hardware e patches de firmware"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "No Amazon EC2, o cliente gerencia o sistema operacional convidado e é responsável por aplicar todas as atualizações e patches de segurança.",
      incorrect: {
        1: "Manutenção de switches físicos pertence à AWS.",
        2: "A rede física de fibra entre Zonas de Disponibilidade pertence à AWS.",
        3: "Atualizações de hardware e firmware dos servidores físicos pertencem à AWS."
      }
    }
  },
  {
    id: 201,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa que possui AWS Enterprise Support está lançando uma nova versão de um produto popular em 2 meses. A empresa espera um grande aumento no tráfego de seu site. O site está hospedado em instâncias do Amazon EC2. Que medidas a empresa deve tomar para avaliar a sua prontidão para escalar para este lançamento?",
    options: [
      "Substitua as instâncias EC2 por funções AWS Lambda.",
      "Use o suporte do AWS Infrastructure Event Management (IEM).",
      "Envie uma solicitação no AWS Marketplace para monitorar o evento.",
      "Revise os relatórios de cobertura no console do AWS Cost Management."
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Infrastructure Event Management (IEM), incluído no plano Enterprise Support, oferece orientação arquitetural e operacional dedicada antes, durante e após grandes eventos planejados ou lançamentos.",
      incorrect: {
        0: "Reescrever toda a aplicação para Lambda em 2 meses não avalia a prontidão da arquitetura atual.",
        2: "O AWS Marketplace é uma loja de softwares de terceiros, não um serviço de monitoramento de eventos.",
        3: "Relatórios de cobertura analisam descontos de reservas, não capacidade técnica para picos de tráfego."
      }
    }
  },
  {
    id: 202,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa deseja lançar diversas cargas de trabalho na AWS. Cada carga de trabalho está relacionada a uma unidade de negócios diferente. A empresa deseja separar e acompanhar os custos de cada unidade de negócios. Qual solução atenderá a esses requisitos com a MENOR sobrecarga operacional?",
    options: [
      "Use o AWS Organizations e crie uma conta para cada unidade de negócios.",
      "Use uma tabela do Amazon DynamoDB para registrar os custos de cada unidade de negócios.",
      "Use uma planilha para controlar os proprietários e os custos de cada recurso.",
      "Use o console de faturamento da AWS para atribuir proprietários a recursos e rastrear custos."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Criar contas separadas por unidade de negócios dentro do AWS Organizations isola automaticamente os recursos e consolida os custos por conta na fatura, com mínima sobrecarga operacional.",
      incorrect: {
        1: "Manter registros manuais de custos em uma tabela DynamoDB exige desenvolvimento e manutenção desnecessários.",
        2: "Planilhas manuais são propensas a erros e não escalam.",
        3: "O console de faturamento não atribui proprietários diretamente sem o uso de contas separadas ou tags de alocação."
      }
    }
  },
  {
    id: 203,
    domain: "Faturamento, Preços e Suporte",
    question: "Muitas vezes, uma empresa não usa toda a capacidade atual do Amazon EC2 para executar cargas de trabalho sem estado. A empresa deseja otimizar seus custos de EC2. Qual tipo de instância do EC2 atenderá a esses requisitos?",
    options: [
      "Instâncias Spot",
      "Instâncias Reservadas",
      "Instâncias Dedicadas",
      "Instâncias sob demanda"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Para cargas de trabalho sem estado (stateless) e flexíveis, as Instâncias Spot oferecem descontos de até 90% aproveitando capacidade ociosa da AWS.",
      incorrect: {
        1: "Instâncias Reservadas exigem compromisso de 1 a 3 anos e são indicadas para uso contínuo previsível.",
        2: "Instâncias Dedicadas têm custo mais alto por isolarem hardware físico.",
        3: "Instâncias sob demanda pagam o preço integral sem otimização de desconto."
      }
    }
  },
  {
    id: 204,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa está usando o nível gratuito da AWS para vários serviços da AWS para um aplicativo. O que acontecerá se o período de uso do nível gratuito expirar ou se o uso do aplicativo exceder os limites de uso do nível gratuito?",
    options: [
      "Serão cobradas da empresa as taxas de serviço pré-pagas padrão pelo uso que exceder o uso do nível gratuito.",
      "A empresa será cobrada pelos serviços consumidos durante o período do Nível Gratuito, mais encargos adicionais pelo consumo do serviço após o período do Nível Gratuito.",
      "A conta AWS da empresa será congelada e poderá ser reiniciada após o estabelecimento de um plano de pagamento.",
      "O AWS Support entrará em contato com a empresa para definir taxas de serviço padrão."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Quando o período de 12 meses do AWS Free Tier termina ou o consumo mensal ultrapassa a cota gratuita, a AWS passa a cobrar automaticamente as tarifas padrão sob demanda (pay-as-you-go) apenas pelo uso excedente.",
      incorrect: {
        1: "O consumo dentro dos limites durante o período gratuito não é cobrado retroativamente.",
        2: "A conta não é congelada; os serviços continuam operando normalmente sob cobrança padrão.",
        3: "As tarifas padrão são aplicadas automaticamente sem necessidade de contato do suporte."
      }
    }
  },
  {
    id: 205,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja migrar petabytes de dados de seu data center local para a AWS. A empresa não deseja utilizar conexão com a internet para realizar a migração. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Connect",
      "AWS DataSync",
      "AWS Snowmobile",
      "AWS Direct Connect"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Snowmobile é um caminhão de transferência física segura capaz de mover até 100 petabytes por viagem sem utilizar a conexão de internet da empresa.",
      incorrect: {
        0: "Amazon Connect é um serviço de contact center em nuvem.",
        1: "AWS DataSync realiza transferências online pela rede.",
        3: "AWS Direct Connect estabelece uma conexão dedicada de rede, não sendo um serviço de transporte físico offline para petabytes."
      }
    }
  },
  {
    id: 206,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual serviço ou recurso da AWS pode oferecer descontos em alguns custos de serviços da AWS em troca de um compromisso de gastos?",
    options: [
      "Savings Plans",
      "Basic Support",
      "AWS Pricing Calculator",
      "Amazon Detective"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Os Savings Plans oferecem descontos de até 72% sobre o uso de computação (EC2, Fargate, Lambda) em troca de um compromisso de gasto por hora durante 1 ou 3 anos.",
      incorrect: {
        1: "Basic Support é o nível gratuito de suporte da AWS.",
        2: "AWS Pricing Calculator serve apenas para estimar custos.",
        3: "Amazon Detective investiga incidentes de segurança."
      }
    }
  },
  {
    id: 207,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja usar instâncias do Amazon EC2 para fornecer um site estático para usuários em todo o mundo. A empresa precisa minimizar a latência para os usuários. Qual solução atende a esses requisitos?",
    options: [
      "Use instâncias EC2 na mesma zona de disponibilidade, mas em contas AWS diferentes.",
      "Use instâncias EC2 na mesma zona de disponibilidade, mas em diferentes regiões da AWS.",
      "Use instâncias EC2 em vários pontos de presença.",
      "Use o Amazon CloudFront com as instâncias EC2 configuradas como origem."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Configurar o Amazon CloudFront com as instâncias EC2 como origem distribui o conteúdo em cache nos locais de borda (Edge Locations) próximos aos usuários globais, reduzindo drasticamente a latência.",
      incorrect: {
        0: "Contas diferentes na mesma AZ não reduzem a latência geográfica.",
        1: "Zonas de Disponibilidade são exclusivas de cada região, e replicar EC2 globalmente é mais caro e complexo que usar CloudFront.",
        2: "Pontos de presença (Edge Locations) hospedam cache do CloudFront, não instâncias EC2."
      }
    }
  },
  {
    id: 208,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma equipe de pesquisadores vai coletar dados em locais remotos ao redor do mundo. Muitos locais não possuem conectividade com a Internet. A equipe precisa capturar os dados em campo e transferi-los posteriormente para a Nuvem AWS. Qual serviço da AWS oferecerá suporte a esses requisitos?",
    options: [
      "AWS Outposts",
      "AWS Snow Family",
      "AWS Migration Hub",
      "AWS Transfer Family"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "A família AWS Snow (como Snowcone e Snowball Edge) fornece dispositivos físicos portáteis e resistentes para coleta, processamento de borda e transferência offline de dados em locais sem internet.",
      incorrect: {
        0: "AWS Outposts exige conectividade contínua de rede com a Região AWS pai.",
        2: "AWS Migration Hub acompanha o progresso de migrações de servidores e bancos.",
        3: "AWS Transfer Family gerencia transferências de arquivos online via SFTP/FTPS/FTP."
      }
    }
  },
  {
    id: 209,
    domain: "Conceitos de Nuvem",
    question: "Quais das opções a seguir são benefícios que uma empresa recebe ao migrar uma carga de trabalho de produção local para a AWS? (Escolha dois.)",
    options: [
      "A AWS oferece suporte gratuito de gerentes técnicos de contas (TAM).",
      "A AWS gerencia toda a segurança na nuvem.",
      "A AWS oferece economias de escala.",
      "AWS oferece alta disponibilidade.",
      "A AWS treina a equipe da empresa no uso de todos os serviços da AWS."
    ],
    correctAnswers: [2, 3],
    explanation: {
      correct: "Ao migrar para a AWS, as empresas se beneficiam das elevadas economias de escala (preços mais baixos devido ao volume global) e da infraestrutura projetada para alta disponibilidade em múltiplas AZs e regiões.",
      incorrect: {
        0: "Um Gerente Técnico de Contas (TAM) está disponível apenas no plano pago Enterprise Support.",
        1: "A segurança 'na' nuvem (dados, IAM, firewalls) é responsabilidade do cliente.",
        4: "A AWS oferece recursos de capacitação, mas não treina gratuitamente toda a equipe do cliente em todos os serviços."
      }
    }
  },
  {
    id: 210,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja economizar custos arquivando dados que não são mais acessados com frequência pelos usuários finais. Qual recurso do Amazon S3 atenderá a esse requisito?",
    options: [
      "S3 Bloqueio de objeto",
      "S3 Versionamento",
      "S3 Inventario",
      "S3 Ciclo de vida"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "As regras de Ciclo de vida do S3 (S3 Lifecycle) automatizam a transição de objetos antigos para classes de armazenamento mais baratas (como S3 Glacier) ou sua expiração.",
      incorrect: {
        0: "S3 Object Lock impede que objetos sejam excluídos ou sobrescritos (modelo WORM).",
        1: "S3 Versionamento mantém múltiplas versões de um objeto.",
        2: "S3 Inventory gera relatórios programados dos objetos e metadados armazenados."
      }
    }
  },
  {
    id: 211,
    domain: "Conceitos de Nuvem",
    question: "Qual vantagem da computação em nuvem uma empresa está aplicando ao usar regiões da AWS para aumentar a disponibilidade de aplicativos para usuários em diferentes países?",
    options: [
      "Alcance global",
      "Previsão de capacidade",
      "Preços pré-pagos",
      "Economias de escala"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Implantar aplicações em múltiplas Regiões da AWS ao redor do mundo em minutos demonstra a vantagem do Alcance Global (Go Global in Minutes).",
      incorrect: {
        1: "Previsão de capacidade refere-se a parar de adivinhar infraestrutura antecipadamente.",
        2: "Preços pré-pagos referem-se a pagar apenas pelo consumo.",
        3: "Economias de escala referem-se à redução de custos unitários pelo volume global da AWS."
      }
    }
  },
  {
    id: 212,
    domain: "Conceitos de Nuvem",
    question: "Qual das alternativas a seguir é um princípio de design do AWS Well-Architected Framework para excelência operacional na Nuvem AWS?",
    options: [
      "Implementar uma base sólida de gerenciamento de identidade e acesso.",
      "Globalize-se em minutos.",
      "Faça alterações frequentes, pequenas e reversíveis.",
      "Pare de gastar dinheiro em infraestrutura de hardware para operações de data center."
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Realizar alterações frequentes, pequenas e reversíveis reduz o raio de impacto de eventuais falhas e facilita a reversão rápida, sendo um princípio oficial do pilar de Excelência Operacional.",
      incorrect: {
        0: "Implementar uma base sólida de IAM é um princípio do pilar de Segurança.",
        1: "Globalizar-se em minutos é uma das seis vantagens gerais da nuvem.",
        3: "Deixar de gastar com data centers é uma das seis vantagens gerais da nuvem."
      }
    }
  },
  {
    id: 213,
    domain: "Conceitos de Nuvem",
    question: "Qual é a vantagem de usar a computação sem servidor AWS?",
    options: [
      "A segurança do aplicativo será totalmente gerenciada pela AWS.",
      "A implantação e o gerenciamento de aplicativos não são necessários.",
      "Monitoramento e registro não são necessários.",
      "O gerenciamento da infraestrutura é transferido para a AWS."
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Na computação serverless (como AWS Lambda e Fargate), o provisionamento, escalabilidade e manutenção dos servidores subjacentes são totalmente gerenciados pela AWS.",
      incorrect: {
        0: "O cliente continua responsável pela segurança do código da aplicação e das permissões.",
        1: "O cliente ainda precisa implantar e atualizar o código de negócio.",
        2: "Monitoramento e logs (via CloudWatch) continuam sendo fundamentais."
      }
    }
  },
  {
    id: 214,
    domain: "Segurança e Conformidade",
    question: "Um desenvolvedor deseja que os usuários da AWS acessem os serviços da AWS usando credenciais de segurança temporárias. Qual serviço ou recurso da AWS o desenvolvedor deve usar para fornecer essas credenciais?",
    options: [
      "Serviço de token de segurança da AWS (AWS STS)",
      "Políticas do IAM",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "Grupos de usuários IAM"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Security Token Service (AWS STS) emite credenciais de segurança temporárias e com privilégios limitados para usuários federados ou funções IAM.",
      incorrect: {
        1: "Políticas do IAM definem permissões em formato JSON, mas não emitem tokens.",
        2: "IAM Identity Center gerencia SSO entre contas, utilizando STS internamente.",
        3: "Grupos de usuários IAM organizam usuários permanentes."
      }
    }
  },
  {
    id: 215,
    domain: "Segurança e Conformidade",
    question: "Uma empresa usa serviços e ferramentas de segurança da AWS. A empresa precisa de um serviço para ajudar a gerenciar os alertas de segurança e deve organizá-los em um único painel. Qual serviço AWS a empresa deve usar para atender a esses requisitos?",
    options: [
      "Amazon Macie",
      "Amazon GuardDuty",
      "AWS Security Hub",
      "Amazon Inspector"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Security Hub agrega, organiza e prioriza alertas de segurança (findings) de vários serviços AWS (GuardDuty, Inspector, Macie, Firewall Manager) e parceiros em um painel centralizado.",
      incorrect: {
        0: "Amazon Macie descobre e protege dados sensíveis no Amazon S3.",
        1: "Amazon GuardDuty detecta ameaças inteligentes na conta.",
        3: "Amazon Inspector verifica vulnerabilidades de software em EC2 e contêineres."
      }
    }
  },
  {
    id: 216,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa deseja executar suas cargas de trabalho na Nuvem AWS de maneira eficaz, reduzir a sobrecarga de gerenciamento e melhorar os processos. Qual pilar do AWS Well-Architected Framework representa esses requisitos?",
    options: [
      "Eficiência de desempenho",
      "Excelência operacional",
      "Confiabilidade",
      "Otimização de custos"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O pilar de Excelência Operacional foca na capacidade de executar sistemas de forma eficaz, obter insights operacionais e aprimorar continuamente processos e procedimentos.",
      incorrect: {
        0: "Eficiência de desempenho foca no uso otimizado de recursos computacionais.",
        2: "Confiabilidade foca na resiliência e recuperação de falhas.",
        3: "Otimização de custos foca na redução de despesas desnecessárias."
      }
    }
  },
  {
    id: 217,
    domain: "Segurança e Conformidade",
    question: "Qual tarefa uma empresa pode realizar usando grupos de segurança na Nuvem AWS?",
    options: [
      "Aplicar um firewall sem estado (stateless) a uma instância do Amazon EC2.",
      "Proteja os dados armazenados em cache pelo Amazon CloudFront.",
      "Permitir acesso a uma instância do Amazon EC2 somente por meio de uma porta específica.",
      "Negar acesso a endereços IP maliciosos em nível de sub-rede."
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Os Security Groups funcionam como firewalls virtuais com estado (stateful) no nível da instância EC2, permitindo especificar exatamente quais portas e protocolos podem receber tráfego.",
      incorrect: {
        0: "Security Groups são com estado (stateful), não stateless.",
        1: "Proteger distribuições CloudFront contra ataques web é feito pelo AWS WAF e AWS Shield.",
        3: "Negar IPs específicos no nível da sub-rede é função das Network ACLs (NACLs)."
      }
    }
  },
  {
    id: 218,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa planeja executar uma carga de trabalho com uso intensivo de computação que usa unidades de processamento gráfico (GPUs). Qual tipo de instância do Amazon EC2 a empresa deve usar?",
    options: [
      "Computação acelerada.",
      "Uso geral.",
      "Otimizado para computação.",
      "Armazenamento otimizado."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "As instâncias de Computação Acelerada (Accelerated Computing, como famílias P, G e Inf) utilizam coprocessadores de hardware ou GPUs para cargas como machine learning e processamento gráfico.",
      incorrect: {
        1: "Uso geral (famílias M, T) oferece equilíbrio entre computação, memória e rede.",
        2: "Otimizado para computação (família C) é voltado para processos intensivos de CPU, não GPU.",
        3: "Armazenamento otimizado (famílias I, D) é projetado para alto IOPS em armazenamento local."
      }
    }
  },
  {
    id: 219,
    domain: "Conceitos de Nuvem",
    question: "Quais recursos estão na perspectiva da plataforma do AWS Cloud Adoption Framework (AWS CAF)? (Escolha dois.)",
    options: [
      "Integração contínua e entrega contínua (CI/CD)",
      "Proteção de infraestrutura",
      "Engenharia de dados",
      "Gestão de desempenho e capacidade",
      "Gerenciamento de alterações e liberações"
    ],
    correctAnswers: [0, 2],
    explanation: {
      correct: "Integração contínua e entrega contínua (CI/CD) e Engenharia de dados (Data Engineering) são capacidades oficiais da perspectiva de Plataforma do AWS CAF.",
      incorrect: {
        1: "Proteção de infraestrutura pertence à perspectiva de Segurança.",
        3: "Gestão de desempenho e capacidade pertence à perspectiva de Operações.",
        4: "Gerenciamento de alterações e liberações pertence à perspectiva de Operações."
      }
    }
  },
  {
    id: 220,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual classe de armazenamento do Amazon S3 é MAIS econômica para padrões de acesso desconhecidos?",
    options: [
      "S3 Standard",
      "S3 Standard-Infrequent Access (S3 Standard-IA)",
      "S3 One Zone-Infrequent Access (S3 One Zone-IA)",
      "S3 Intelligent-Tiering"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O S3 Intelligent-Tiering monitora automaticamente os padrões de acesso e move os objetos entre camadas de acesso frequente e infrequente sem impacto de desempenho, otimizando custos quando o padrão é desconhecido ou variável.",
      incorrect: {
        0: "S3 Standard tem custo mais alto se os dados passarem a ser acessados raramente.",
        1: "S3 Standard-IA cobra taxas de recuperação se os dados forem acessados com frequência inesperada.",
        2: "S3 One Zone-IA armazena dados em apenas uma AZ e também cobra taxa por acesso."
      }
    }
  },
  {
    id: 221,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa planeja usar um dispositivo Amazon Snowball Edge para transferir arquivos para a Nuvem AWS. Quais atividades relacionadas a um dispositivo Snowball Edge estão disponíveis gratuitamente para a empresa?",
    options: [
      "Uso do dispositivo Snowball Edge por um período de 10 dias",
      "A transferência de dados do Amazon S3 para o dispositivo Snowball Edge",
      "A transferência de dados do dispositivo Snowball Edge para o Amazon S3",
      "Uso diário do dispositivo Snowball Edge após 10 dias"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Na AWS, a transferência de dados de entrada (Data Transfer In) de um dispositivo Snowball Edge para o Amazon S3 é gratuita; cobram-se apenas a taxa de serviço do trabalho e o frete.",
      incorrect: {
        0: "O uso do dispositivo inclui uma taxa fixa de serviço que cobre os primeiros 10 dias no local.",
        1: "A transferência de saída (exportação) do Amazon S3 para o dispositivo Snowball possui cobrança por GB transferido.",
        3: "Após os 10 dias iniciais, há cobrança diária adicional pela retenção do dispositivo."
      }
    }
  },
  {
    id: 222,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja gerenciar serviços de TI implantados e governar sua infraestrutura como modelos de código (IaC). Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "AWS Resource Explorer",
      "AWS Service Catalog",
      "AWS Organizations",
      "AWS Systems Manager"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Service Catalog permite que organizações criem e gerenciem catálogos de produtos de TI aprovados (baseados em templates IaC do CloudFormation) para governança e autoatendimento padronizado.",
      incorrect: {
        0: "AWS Resource Explorer facilita a busca e descoberta de recursos existentes na conta.",
        2: "AWS Organizations gerencia múltiplas contas AWS e políticas SCP.",
        3: "AWS Systems Manager gerencia operações e configurações em instâncias."
      }
    }
  },
  {
    id: 223,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está usando uma plataforma central de dados para gerenciar vários tipos de dados de seus clientes. A empresa deseja usar os serviços da AWS para descobrir, transformar e visualizar os dados. Qual combinação de serviços da AWS a empresa deve usar para atender a esses requisitos? (Escolha dois.)",
    options: [
      "AWS Glue",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Redshift",
      "Amazon QuickSight",
      "Amazon Quantum Ledger Database (Amazon QLDB)"
    ],
    correctAnswers: [0, 3],
    explanation: {
      correct: "O AWS Glue descobre, cataloga e transforma dados (ETL), enquanto o Amazon QuickSight cria painéis interativos para visualização e análise de Business Intelligence.",
      incorrect: {
        1: "Amazon EFS é um sistema de arquivos compartilhado via NFS.",
        2: "Amazon Redshift é um data warehouse para armazenamento analítico, não a ferramenta de visualização.",
        4: "Amazon QLDB é um banco de dados de razão imutável (ledger)."
      }
    }
  },
  {
    id: 224,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa global deseja migrar seus aplicativos de terceiros para a Nuvem AWS. A empresa deseja a ajuda de uma equipe global de especialistas para concluir a migração de forma mais rápida e confiável, de acordo com as melhores práticas internas da AWS. Qual serviço ou recurso da AWS atenderá a esses requisitos?",
    options: [
      "AWS Support",
      "AWS Professional Services",
      "AWS Launch Wizard",
      "AWS Managed Services (AMS)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Professional Services é uma equipe global de especialistas da própria AWS que trabalha em conjunto com a equipe do cliente para planejar e executar migrações complexas e projetos na nuvem.",
      incorrect: {
        0: "AWS Support oferece suporte técnico reativo e consultoria geral, mas não executa projetos de migração sob medida.",
        2: "AWS Launch Wizard é uma ferramenta guiada de provisionamento para cargas específicas.",
        3: "AWS Managed Services (AMS) assume a operação contínua da infraestrutura pós-implantação."
      }
    }
  },
  {
    id: 225,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual serviço ou recurso da AWS fornece respostas às perguntas relacionadas à segurança mais frequentes que a AWS recebe de seus usuários?",
    options: [
      "AWS Artifact",
      "Amazon Connect",
      "AWS Chatbot",
      "AWS Knowledge Center (Centro de Conhecimento)"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Knowledge Center (integrado ao AWS re:Post) publica artigos e respostas oficiais elaboradas pelos engenheiros da AWS para as dúvidas mais frequentes dos clientes.",
      incorrect: {
        0: "AWS Artifact disponibiliza relatórios de auditoria e conformidade.",
        1: "Amazon Connect é um serviço de contact center.",
        2: "AWS Chatbot integra alertas da AWS ao Slack e Microsoft Teams."
      }
    }
  },
  {
    id: 226,
    domain: "Segurança e Conformidade",
    question: "Qual é a responsabilidade do cliente ao usar o AWS Lambda de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Gerenciando o código dentro da função Lambda.",
      "Confirmando se o hardware está funcionando no data center.",
      "Aplicar patch do sistema operacional",
      "Desligar funções do Lambda quando elas não estiverem mais em uso."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "No AWS Lambda, a AWS gerencia servidores, runtime e sistema operacional, cabendo ao cliente desenvolver, atualizar e proteger o código da função e suas permissões IAM.",
      incorrect: {
        1: "A integridade do hardware físico é responsabilidade da AWS.",
        2: "O sistema operacional e o ambiente de execução são mantidos pela AWS.",
        3: "Funções Lambda são acionadas por eventos e não ficam ligadas consumindo recursos ociosos."
      }
    }
  },
  {
    id: 227,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja migrar seus bancos de dados relacionais locais para a Nuvem AWS. A empresa pretende utilizar a infraestrutura o mais próximo possível da sua localização geográfica atual. Qual serviço ou recurso da AWS a empresa deve usar para selecionar sua área de implantação do Amazon RDS?",
    options: [
      "Amazon Connect",
      "AWS Wavelength",
      "Regiões AWS",
      "AWS Direct Connect"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O cliente escolhe a Região AWS geograficamente mais próxima de seus usuários ou sede para implantar suas instâncias do Amazon RDS com menor latência e conformidade de residência de dados.",
      incorrect: {
        0: "Amazon Connect é um serviço de contact center.",
        1: "AWS Wavelength incorpora computação na borda de redes móveis 5G.",
        3: "AWS Direct Connect é uma conexão dedicada de rede."
      }
    }
  },
  {
    id: 228,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa está explorando a adoção da nuvem híbrida e precisa estender a infraestrutura, os serviços, as APIs e as ferramentas da AWS para seu próprio data center local para atender a requisitos de baixa latência e processamento local de dados. Qual serviço da AWS atende a esse requisito?",
    options: [
      "AWS Snowmobile",
      "AWS Local Zones",
      "AWS Outposts",
      "AWS Fargate"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Outposts entrega racks físicos gerenciados pela AWS diretamente no data center local do cliente, permitindo executar serviços nativos da AWS localmente com a mesma API e ferramentas.",
      incorrect: {
        0: "AWS Snowmobile é um caminhão para migração offline em massa de petabytes.",
        1: "AWS Local Zones colocam infraestrutura da AWS em grandes centros urbanos gerenciados pela própria AWS, não dentro do data center privado do cliente.",
        3: "AWS Fargate é computação serverless para contêineres na nuvem."
      }
    }
  },
  {
    id: 229,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja fornecer desktops e aplicativos virtuais Windows gerenciados a seus funcionários remotos por meio de conexões de rede seguras. Quais serviços da AWS a empresa pode usar para atender a esses requisitos? (Escolha dois.)",
    options: [
      "Amazon Connect",
      "Amazon AppStream 2.0",
      "Amazon WorkSpaces",
      "AWS Site-to-Site VPN",
      "Amazon Elastic Container Service (Amazon ECS)"
    ],
    correctAnswers: [1, 2],
    explanation: {
      correct: "O Amazon WorkSpaces fornece desktops virtuais persistentes na nuvem (DaaS) e o Amazon AppStream 2.0 realiza streaming seguro de aplicativos desktop para qualquer navegador.",
      incorrect: {
        0: "Amazon Connect é um serviço de contact center em nuvem.",
        3: "AWS Site-to-Site VPN interconecta redes corporativas a VPCs.",
        4: "Amazon ECS orquestra contêineres."
      }
    }
  },
  {
    id: 230,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa possui um grupo centralizado de usuários com grandes requisitos de armazenamento de arquivos que excederam o espaço disponível no local. A empresa deseja ampliar seus recursos de armazenamento de arquivos para esse grupo, mantendo ao mesmo tempo o benefício de desempenho do compartilhamento local de conteúdo. Qual é a solução AWS MAIS eficiente operacionalmente para este cenário?",
    options: [
      "Crie um bucket do Amazon S3 para cada usuário. Monte cada bucket usando um utilitário de montagem do sistema de arquivos S3.",
      "Configurar e implantar um gateway de arquivos do AWS Storage Gateway. Conecte a estação de trabalho de cada usuário ao gateway de arquivos.",
      "Mova o ambiente de trabalho de cada usuário para o Amazon WorkSpaces. Configure uma conta do Amazon WorkDocs para cada usuário.",
      "Implante uma instância do Amazon EC2 e anexe um volume de IOPS provisionadas do Amazon Elastic Block Store (Amazon EBS). Compartilhe o volume EBS diretamente com os usuários."
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Um File Gateway do AWS Storage Gateway fornece armazenamento em nuvem praticamente ilimitado no S3 enquanto mantém um cache local de alta velocidade acessível via protocolos SMB/NFS.",
      incorrect: {
        0: "Criar um bucket por usuário e configurar utilitários de montagem em cada máquina gera alta sobrecarga operacional e não oferece cache local nativo.",
        2: "Migrar todos os usuários para WorkSpaces muda toda a operação de desktop sem necessidade.",
        3: "Gerenciar servidores de arquivos EC2 com volumes EBS exige administração contínua de SO, backups e capacidade fixa."
      }
    }
  },
  {
    id: 231,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja integrar o processamento de linguagem natural (PNL) em painéis de business intelligence (BI). A empresa quer fazer perguntas e receber respostas com visualizações relevantes. Qual serviço ou ferramenta da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Lex",
      "Amazon Rekognition",
      "Amazon Macie",
      "Amazon QuickSight Q"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon QuickSight Q é um recurso alimentado por machine learning que permite aos usuários fazer perguntas de negócios em linguagem natural e obter respostas instantâneas na forma de gráficos e visualizações.",
      incorrect: {
        0: "Amazon Lex é usado para construir chatbots e interfaces de conversação por voz e texto.",
        1: "Amazon Rekognition analisa imagens e vídeos.",
        2: "Amazon Macie descobre e protege dados confidenciais armazenados no Amazon S3."
      }
    }
  },
  {
    id: 232,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço AWS é um banco de dados relacional compatível com MySQL e PostgreSQL?",
    options: [
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon Neptune",
      "Amazon Redshift"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Aurora é um banco de dados relacional criado para a nuvem totalmente compatível com MySQL e PostgreSQL, oferecendo desempenho até cinco vezes superior ao MySQL padrão.",
      incorrect: {
        0: "Amazon DynamoDB é um banco de dados NoSQL de chave-valor e documentos.",
        2: "Amazon Neptune é um banco de dados de grafos.",
        3: "Amazon Redshift é um data warehouse colunar para análise de dados."
      }
    }
  },
  {
    id: 233,
    domain: "Conceitos de Nuvem",
    question: "Qual princípio de design de arquitetura descreve a necessidade de isolar falhas entre componentes dependentes na Nuvem AWS?",
    options: [
      "Acople fracamente os componentes.",
      "Projeto para automação.",
      "Projeto para pontos únicos de falha.",
      "Use um design monolítico."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Acoplar fracamente (Loose Coupling) os componentes reduz interdependências diretas, garantindo que a falha ou sobrecarga de um serviço não derrube todo o sistema.",
      incorrect: {
        1: "Projeto para automação foca em substituir tarefas manuais por scripts e pipelines.",
        2: "Arquiteturas em nuvem devem eliminar pontos únicos de falha, nunca projetar para eles.",
        3: "Designs monolíticos concentram dependências e dificultam o isolamento de falhas."
      }
    }
  },
  {
    id: 234,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS facilita o monitoramento e a solução de problemas de logs de aplicativos e recursos de nuvem?",
    options: [
      "Amazon CloudWatch",
      "Amazon EC2",
      "AWS CloudTrail",
      "AWS Identity and Access Management (IAM)"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon CloudWatch coleta e monitora métricas, logs de aplicações e eventos operacionais em tempo real, facilitando o diagnóstico de problemas.",
      incorrect: {
        1: "Amazon EC2 fornece instâncias de computação virtual.",
        2: "AWS CloudTrail audita chamadas de API e eventos de governança na conta.",
        3: "AWS IAM gerencia identidades e permissões de acesso."
      }
    }
  },
  {
    id: 235,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS usa uma combinação de editores e assinantes?",
    options: [
      "AWS Lambda",
      "Amazon Simple Notification Service (Amazon SNS)",
      "Amazon CloudWatch",
      "AWS CloudFormation"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon SNS utiliza o modelo Publish/Subscribe (pub/sub), onde editores enviam mensagens a um tópico e vários assinantes recebem essas notificações simultaneamente.",
      incorrect: {
        0: "AWS Lambda executa código serverless orientado a eventos.",
        2: "Amazon CloudWatch monitora métricas e logs.",
        3: "AWS CloudFormation provisiona infraestrutura como código."
      }
    }
  },
  {
    id: 236,
    domain: "Conceitos de Nuvem",
    question: "Qual recurso do AWS Cloud Adoption Framework (AWS CAF) pertence à perspectiva de negócios?",
    options: [
      "Gerenciamento de programas e projetos",
      "Observabilidade",
      "Gerenciamento de alterações e liberações",
      "Ciência de dados"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Ciência de dados (Data Science), monetização de dados e estratégia de produto são capacidades da perspectiva de Negócios (Business) do AWS CAF.",
      incorrect: {
        0: "Gerenciamento de programas e projetos pertence à perspectiva de Governança.",
        1: "Observabilidade pertence à perspectiva de Operações.",
        2: "Gerenciamento de alterações e liberações pertence à perspectiva de Operações."
      }
    }
  },
  {
    id: 237,
    domain: "Conceitos de Nuvem",
    question: "Qual perspectiva no AWS Cloud Adoption Framework (AWS CAF) inclui um recurso para dados bem projetados e arquitetura analítica?",
    options: [
      "Plataforma",
      "Governança",
      "Operações",
      "Segurança"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A perspectiva de Plataforma (Platform) abrange arquitetura de plataformas, engenharia de dados e arquitetura analítica.",
      incorrect: {
        1: "Governança foca em controle financeiro, gestão de portfólio e gestão de riscos.",
        2: "Operações foca em observabilidade, disponibilidade e gestão de incidentes.",
        3: "Segurança foca na proteção de dados, identidades e infraestrutura."
      }
    }
  },
  {
    id: 238,
    domain: "Conceitos de Nuvem",
    question: "Quais opções são recursos de perspectiva de pessoas do AWS Cloud Adoption Framework (AWS CAF)? (Escolha dois.)",
    options: [
      "Gestão de portfólio",
      "Desenvolvimento de aplicativos modernos",
      "Alinhamento organizacional",
      "Gestão de riscos",
      "Desenho da organização"
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "Alinhamento organizacional (Organizational Alignment) e Desenho da organização (Organization Design) pertencem à perspectiva de Pessoas do AWS CAF.",
      incorrect: {
        0: "Gestão de portfólio pertence à perspectiva de Governança.",
        1: "Desenvolvimento de aplicativos modernos pertence à perspectiva de Plataforma.",
        3: "Gestão de riscos pertence à perspectiva de Governança."
      }
    }
  },
  {
    id: 239,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa precisa de uma ponte entre a tecnologia e os negócios para ajudar a evoluir para uma cultura de crescimento e aprendizagem contínuos. Qual perspectiva no AWS Cloud Adoption Framework (AWS CAF) serve como essa ponte?",
    options: [
      "Pessoas",
      "Segurança",
      "Governança",
      "Operações"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A perspectiva de Pessoas (People) atua como ponte entre tecnologia e negócios, acelerando a adoção por meio de evolução cultural, liderança e fluência na nuvem.",
      incorrect: {
        1: "Segurança foca na integridade e conformidade dos sistemas.",
        2: "Governança foca na maximização de benefícios organizacionais e redução de riscos.",
        3: "Operações foca na entrega contínua e confiável dos serviços."
      }
    }
  },
  {
    id: 240,
    domain: "Segurança e Conformidade",
    question: "Qual opção é de responsabilidade da AWS no modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Gerenciamento de patches para aplicativos executados em instâncias do Amazon EC2",
      "Identidade do aplicativo e gerenciamento de acesso",
      "Segurança de dados de aplicativos",
      "Gerenciamento de patches da infraestrutura subjacente para serviços gerenciados"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Em serviços gerenciados (como Amazon RDS, DynamoDB e Lambda), a AWS é responsável por aplicar patches e manter o sistema operacional e a infraestrutura subjacente.",
      incorrect: {
        0: "Aplicar patches em aplicativos rodando em EC2 é responsabilidade do cliente.",
        1: "Gerenciar identidades e acessos (IAM) é responsabilidade do cliente.",
        2: "A segurança e criptografia dos dados dos aplicativos pertence ao cliente."
      }
    }
  },
  {
    id: 241,
    domain: "Conceitos de Nuvem",
    question: "Quais princípios de design uma empresa deve aplicar às cargas de trabalho da Nuvem AWS para maximizar a sustentabilidade e minimizar o impacto ambiental? (Escolha dois.)",
    options: [
      "Reduza a necessidade dos usuários reinstalar aplicativos.",
      "Forçar reinstalações frequentes de aplicativos pelos usuários.",
      "Minimizar o uso de serviços gerenciados.",
      "Maximize a utilização de instâncias do Amazon EC2.",
      "Minimizar a utilização de instâncias do Amazon EC2."
    ],
    correctAnswers: [0, 3],
    explanation: {
      correct: "O pilar de Sustentabilidade recomenda maximizar a utilização dos recursos provisionados (evitando capacidade ociosa) e reduzir o impacto do dispositivo do cliente (evitando atualizações ou reinstalações desnecessárias).",
      incorrect: {
        1: "Forçar downloads e reinstalações frequentes aumenta o consumo de rede e energia nos dispositivos finais.",
        2: "A AWS recomenda maximizar o uso de serviços gerenciados para compartilhar infraestrutura de forma mais eficiente.",
        4: "Subutilizar instâncias desperdiça energia; o objetivo é maximizar a eficiência por recurso ativo."
      }
    }
  },
  {
    id: 242,
    domain: "Conceitos de Nuvem",
    question: "Qual pilar do AWS Well-Architected Framework se concentra na alocação estruturada e simplificada de recursos de computação?",
    options: [
      "Eficiência de desempenho",
      "Excelência operacional",
      "Sustentabilidade",
      "Confiabilidade"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O pilar de Eficiência de Desempenho (Performance Efficiency) concentra-se no uso estruturado e eficiente de recursos de computação e na escolha das soluções ideais conforme os requisitos evoluem.",
      incorrect: {
        1: "Excelência operacional foca em automação, monitoramento e melhoria contínua de processos.",
        2: "Sustentabilidade foca na redução do impacto ambiental e consumo energético.",
        3: "Confiabilidade foca na recuperação automática de falhas e disponibilidade."
      }
    }
  },
  {
    id: 243,
    domain: "Conceitos de Nuvem",
    question: "Quais recursos do AWS Cloud Adoption Framework (AWS CAF) pertencem à perspectiva de governança? (Escolha dois.)",
    options: [
      "Gestão de riscos",
      "Gerenciamento de programas e projetos",
      "Gestão de produtos",
      "Gestão de portfólio",
      "Gestão de eventos"
    ],
    correctAnswers: [0, 3],
    explanation: {
      correct: "Gestão de riscos (Risk Management) e Gestão de portfólio (Portfolio Management) fazem parte da perspectiva de Governança do AWS CAF.",
      incorrect: {
        1: "Gerenciamento de programas e projetos pertence à perspectiva de Governança, mas apenas Gestão de riscos e Gestão de portfólio estão entre as alternativas corretas combinadas aqui.",
        2: "Gestão de produtos pertence à perspectiva de Negócios.",
        4: "Gestão de eventos pertence à perspectiva de Operações."
      }
    }
  },
  {
    id: 244,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa deseja usar o AWS Managed Services (AMS) para suporte operacional e quer entender o escopo do AMS. Qual recurso do AMS atenderá a esses requisitos?",
    options: [
      "Monitoramento de log de aplicativos",
      "Configuração do pipeline DevSecOps",
      "Zona de destino e gerenciamento de rede",
      "Desenvolvimento de aplicativos do cliente"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Managed Services (AMS) opera a infraestrutura AWS em nome do cliente, incluindo gerenciamento de landing zones, rede, segurança, patches e backups.",
      incorrect: {
        0: "O AMS gerencia a infraestrutura subjacente, não o código ou logs internos da lógica de negócios.",
        1: "A criação de pipelines DevSecOps do aplicativo pertence à equipe de desenvolvimento.",
        3: "O AMS não desenvolve aplicações personalizadas para o cliente."
      }
    }
  },
  {
    id: 245,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja usar recursos de machine learning para analisar dados de log de suas instâncias do Amazon EC2 e conduzir investigações de segurança com eficiência. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon QuickSight",
      "Amazon GuardDuty",
      "Amazon Detective",
      "Amazon Inspector"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O Amazon Detective utiliza machine learning e gráficos de comportamento para analisar logs (VPC Flow Logs, CloudTrail, GuardDuty) e investigar rapidamente a causa raiz de incidentes de segurança.",
      incorrect: {
        0: "Amazon QuickSight é uma ferramenta de Business Intelligence.",
        1: "Amazon GuardDuty detecta ameaças ativas, mas o Amazon Detective é projetado especificamente para investigar e analisar a causa raiz.",
        3: "Amazon Inspector verifica vulnerabilidades de software."
      }
    }
  },
  {
    id: 246,
    domain: "Segurança e Conformidade",
    question: "Uma empresa está lançando um aplicativo móvel na Nuvem AWS. A empresa deseja que os usuários do aplicativo façam login por meio de provedores de identidade de mídia social (IdPs). Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "Amazon Cognito",
      "AWS Secrets Manager",
      "Amazon CloudFront",
      "AWS Lambda"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon Cognito fornece autenticação, autorização e gerenciamento de usuários para aplicativos web e móveis, suportando login federado com Google, Facebook, Apple e Amazon.",
      incorrect: {
        1: "AWS Secrets Manager armazena e rotaciona segredos e credenciais de banco de dados.",
        2: "Amazon CloudFront é uma rede de entrega de conteúdo (CDN).",
        3: "AWS Lambda executa código serverless."
      }
    }
  },
  {
    id: 247,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja definir uma política central de proteção de dados que funcione em todos os serviços da AWS para recursos de computação, armazenamento e banco de dados. Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "AWS Elastic Disaster Recovery",
      "AWS Batch",
      "AWS Backup",
      "Amazon FSx"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Backup centraliza e automatiza políticas de backup e proteção de dados em vários serviços da AWS (EC2, EBS, RDS, DynamoDB, EFS, FSx e Storage Gateway).",
      incorrect: {
        0: "AWS Elastic Disaster Recovery foca na replicação contínua e recuperação rápida de servidores após desastres.",
        1: "AWS Batch executa trabalhos de computação em lote.",
        3: "Amazon FSx fornece sistemas de arquivos gerenciados."
      }
    }
  },
  {
    id: 248,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa precisa categorizar e rastrear o custo de uso da AWS com base nas categorias de negócios. Qual serviço ou recurso da AWS a empresa deve usar para atender a esses requisitos?",
    options: [
      "AWS Security Hub",
      "Tags de alocação de custos",
      "AWS Cost and Usage Report",
      "AWS Organizations"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "As Tags de alocação de custos (Cost Allocation Tags) permitem rotular recursos por centro de custo, projeto ou departamento para rastrear gastos detalhados nos relatórios de faturamento.",
      incorrect: {
        0: "AWS Security Hub centraliza alertas de segurança.",
        2: "AWS Cost and Usage Report exporta dados brutos de faturamento, dependendo das tags para categorização interna.",
        3: "AWS Organizations agrupa contas, enquanto as tags categorizam recursos individuais."
      }
    }
  },
  {
    id: 249,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS pode migrar dados entre serviços de armazenamento da AWS?",
    options: [
      "AWS DataSync",
      "AWS Direct Connect",
      "AWS Lake Formation",
      "Amazon S3"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS DataSync automatiza e acelera a transferência online de dados tanto entre armazenamento local e a AWS quanto entre diferentes serviços de armazenamento da AWS (como S3, EFS e FSx).",
      incorrect: {
        1: "AWS Direct Connect é uma conexão de rede dedicada.",
        2: "AWS Lake Formation facilita a criação e governança de data lakes.",
        3: "Amazon S3 é um serviço de armazenamento de objetos."
      }
    }
  },
  {
    id: 250,
    domain: "Faturamento, Preços e Suporte",
    question: "Quais planos de suporte da AWS fornecem acesso a um gerente de conta técnica (TAM) da AWS? (Escolha duas.)",
    options: [
      "AWS Basic Support",
      "AWS Enterprise Support",
      "AWS Developer Support",
      "AWS Business Support",
      "AWS Enterprise On-Ramp Support"
    ],
    correctAnswers: [1, 4],
    explanation: {
      correct: "Tanto o AWS Enterprise Support (TAM dedicado) quanto o AWS Enterprise On-Ramp Support (pool de TAMs) incluem acesso a um Gerente Técnico de Contas.",
      incorrect: {
        0: "Basic Support oferece apenas suporte de faturamento e documentação.",
        2: "Developer Support oferece suporte técnico por e-mail em horário comercial, sem TAM.",
        3: "Business Support oferece suporte 24/7, mas não inclui TAM."
      }
    }
  },
  {
    id: 251,
    domain: "Conceitos de Nuvem",
    question: "Onde os usuários podem encontrar exemplos de designs de soluções da Nuvem AWS?",
    options: [
      "AWS Marketplace",
      "AWS Architecture Center",
      "AWS Trusted Advisor",
      "AWS Service Catalog"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Architecture Center reúne arquiteturas de referência, diagramas, whitepapers e exemplos práticos de soluções projetadas por especialistas da AWS.",
      incorrect: {
        0: "AWS Marketplace é uma loja de softwares de terceiros.",
        2: "AWS Trusted Advisor analisa sua conta e recomenda boas práticas.",
        3: "AWS Service Catalog gerencia catálogos internos de produtos aprovados."
      }
    }
  },
  {
    id: 252,
    domain: "Segurança e Conformidade",
    question: "Uma empresa precisa verificar chaves de acesso IAM que não foram rotacionadas recentemente. Qual serviço AWS a empresa deve usar para atender a esse requisito?",
    options: [
      "Amazon Cognito",
      "AWS WAF",
      "AWS Shield",
      "AWS Trusted Advisor"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Trusted Advisor verifica automaticamente a idade das chaves de acesso IAM e alerta quando alguma chave está ativa há mais de 90 dias sem rotação.",
      incorrect: {
        0: "Amazon Cognito gerencia autenticação de usuários finais em aplicativos.",
        1: "AWS WAF protege aplicações web contra ataques HTTP.",
        2: "AWS Shield protege contra ataques DDoS."
      }
    }
  },
  {
    id: 253,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Quais dos seguintes podem ser componentes de uma VPC na Nuvem AWS? (Escolha duas.)",
    options: [
      "AWS Storage Gateway",
      "Sub-rede",
      "Amazon API Gateway",
      "Internet Gateway",
      "Buckets e objetos do Amazon S3"
    ],
    correctAnswers: [1, 3],
    explanation: {
      correct: "Sub-redes (Subnets) e Internet Gateways são componentes estruturais internos de uma Amazon VPC.",
      incorrect: {
        0: "AWS Storage Gateway é um serviço híbrido implantado localmente ou em EC2.",
        2: "Amazon API Gateway é um serviço regional gerenciado fora da VPC.",
        4: "Amazon S3 é um serviço regional de armazenamento de objetos fora da VPC."
      }
    }
  },
  {
    id: 254,
    domain: "Segurança e Conformidade",
    question: "Qual serviço da AWS uma empresa pode usar para gerenciar chaves de criptografia na nuvem?",
    options: [
      "AWS License Manager",
      "AWS CloudHSM",
      "AWS Directory Service",
      "AWS Certificate Manager (ACM)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS CloudHSM oferece módulos de segurança de hardware (HSM) dedicados na nuvem para gerar, armazenar e gerenciar suas próprias chaves criptográficas em conformidade rigorosa.",
      incorrect: {
        0: "AWS License Manager gerencia licenças de software.",
        2: "AWS Directory Service gerencia diretórios Active Directory na AWS.",
        3: "AWS Certificate Manager provisiona e renova certificados SSL/TLS."
      }
    }
  },
  {
    id: 255,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço ou ferramenta da AWS dá a uma empresa a capacidade de liberar alterações de aplicativos de forma automatizada?",
    options: [
      "Amazon AppFlow",
      "AWS PrivateLink",
      "Amazon EKS Distro",
      "AWS CodeDeploy"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS CodeDeploy automatiza implantações de código em instâncias EC2, servidores locais, funções Lambda e serviços ECS, minimizando o tempo de inatividade.",
      incorrect: {
        0: "Amazon AppFlow integra e transfere dados entre aplicativos SaaS e serviços AWS.",
        1: "AWS PrivateLink fornece conectividade privada entre VPCs e serviços.",
        2: "Amazon EKS Distro é uma distribuição open-source do Kubernetes mantida pela AWS."
      }
    }
  },
  {
    id: 256,
    domain: "Segurança e Conformidade",
    question: "Qual serviço ou recurso da AWS uma empresa pode usar para implantar regras do AWS WAF?",
    options: [
      "Amazon EC2",
      "Application Load Balancer",
      "AWS Trusted Advisor",
      "Network Load Balancer"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS WAF pode ser associado diretamente ao Amazon CloudFront, Application Load Balancer (ALB), Amazon API Gateway e AWS AppSync para filtrar requisições HTTP/HTTPS.",
      incorrect: {
        0: "O AWS WAF não é anexado diretamente a instâncias EC2 individuais (usa-se um ALB ou CloudFront na frente).",
        2: "AWS Trusted Advisor fornece recomendações de boas práticas.",
        3: "Network Load Balancer opera na camada 4 (TCP/UDP), não suportando regras HTTP de camada 7 do AWS WAF."
      }
    }
  },
  {
    id: 257,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa armazena uma grande quantidade de dados que os auditores acessam apenas duas vezes por ano. Qual classe de armazenamento Amazon S3 a empresa deve usar para armazenar os dados com o MENOR custo?",
    options: [
      "Amazon S3 Standard",
      "Amazon S3 Glacier Instant Retrieval",
      "Amazon S3 Outposts",
      "Amazon S3 Intelligent-Tiering"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Entre as opções listadas, o Amazon S3 Glacier Instant Retrieval oferece o menor custo de armazenamento para dados raramente acessados (como uma ou duas vezes por ano) mantendo acesso imediato em milissegundos.",
      incorrect: {
        0: "S3 Standard tem custo de armazenamento muito mais alto, ideal para acessos frequentes.",
        2: "S3 Outposts armazena dados localmente em hardware dedicado AWS Outposts.",
        3: "S3 Intelligent-Tiering cobra taxa de monitoramento por objeto e é mais caro que o Glacier para arquivamento."
      }
    }
  },
  {
    id: 258,
    domain: "Segurança e Conformidade",
    question: "Quais das seguintes opções são maneiras de melhorar a segurança na AWS? (Escolha duas.)",
    options: [
      "Concedendo as permissões mais amplas para todas as funções do IAM",
      "Usando o AWS Artifact",
      "Usando verificações de segurança do AWS Trusted Advisor",
      "Executando código de aplicativo com AWS Cloud",
      "Habilitando autenticação multifator (MFA) com Amazon Cognito"
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "Usar as verificações de segurança do AWS Trusted Advisor (para detectar falhas de configuração) e habilitar autenticação multifator (MFA) no Amazon Cognito fortalecem diretamente a segurança.",
      incorrect: {
        0: "Conceder permissões amplas viola o princípio de privilégio mínimo.",
        1: "AWS Artifact serve para baixar relatórios de conformidade da AWS, não melhora a segurança técnica da conta.",
        3: "Executar código por si só não configura melhoria de segurança."
      }
    }
  },
  {
    id: 259,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa quer armazenar seus arquivos na Nuvem AWS. Os usuários precisam conseguir baixar esses arquivos diretamente usando uma URL pública. Qual serviço ou recurso da AWS atenderá a esse requisito?",
    options: [
      "Amazon Redshift",
      "Amazon S3",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "Cada objeto armazenado no Amazon S3 possui uma URL HTTP/HTTPS exclusiva e pode ser disponibilizado publicamente para download direto via navegador.",
      incorrect: {
        0: "Amazon Redshift é um data warehouse analítico.",
        2: "Amazon EFS é montado via NFS dentro de uma VPC, sem URLs públicas diretas por arquivo.",
        3: "Amazon EBS são volumes em bloco anexados a instâncias EC2."
      }
    }
  },
  {
    id: 260,
    domain: "Conceitos de Nuvem",
    question: "Um usuário está movendo uma carga de trabalho de um data center local para uma arquitetura que é distribuída entre o data center local e a Nuvem AWS. Que tipo de migração é essa?",
    options: [
      "Híbrida para nuvem nativa",
      "On-premises para nuvem nativa",
      "On-premises para híbrida",
      "Nuvem nativa para híbrida"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Mover parte da carga de trabalho de um ambiente totalmente local (On-premises) mantendo integração contínua com recursos locais caracteriza uma migração On-premises para híbrida.",
      incorrect: {
        0: "A origem é totalmente local, não híbrida.",
        1: "Como parte dos recursos permanece no data center local, o destino é híbrido, não 100% nuvem nativa.",
        3: "A origem não era nuvem nativa."
      }
    }
  },
  {
    id: 261,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa está planejando migrar aplicativos para a Nuvem AWS. Durante uma auditoria de sistema, a empresa descobre que seu aplicativo de sistema de gerenciamento de conteúdo (CMS) é incompatível com ambientes de nuvem. Quais estratégias de migração ajudarão a empresa a migrar o aplicativo CMS com o MENOR esforço? (Escolha duas.)",
    options: [
      "Replataforma",
      "Recompra",
      "Aposentar-se",
      "Refatorar",
      "Re-ospedar"
    ],
    correctAnswers: [1, 2],
    explanation: {
      correct: "Quando um aplicativo legado é incompatível com a nuvem, as opções de menor esforço são Recompra (Repurchase — substituir por um produto SaaS moderno) ou Aposentar-se (Retire — desativar o sistema se não for mais necessário).",
      incorrect: {
        0: "Replataforma exige adaptar componentes do sistema para rodar na nuvem.",
        3: "Refatorar exige reescrever o código da aplicação, sendo a estratégia de maior esforço.",
        4: "Re-ospedar (Lift-and-shift) não funciona se o sistema for tecnicamente incompatível com o ambiente de nuvem."
      }
    }
  },
  {
    id: 262,
    domain: "Segurança e Conformidade",
    question: "Uma empresa tem uma política de IAM gerenciada que não concede as permissões necessárias aos usuários para realizar as tarefas exigidas. Como isso pode ser resolvido?",
    options: [
      "Use o AWS Key Management Service (AWS KMS) para criar uma chave gerenciada pelo cliente.",
      "Habilite o AWS Shield Advanced.",
      "Crie uma política IAM personalizada.",
      "Use uma regra gerenciada de firewall de aplicativo web (WAF) de terceiros do AWS Marketplace."
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Quando nenhuma política gerenciada pela AWS atende exatamente às necessidades da função, o administrador deve criar uma política gerenciada pelo cliente (política IAM personalizada) com as permissões específicas.",
      incorrect: {
        0: "AWS KMS gerencia chaves de criptografia, não permissões de ações de usuários.",
        1: "AWS Shield Advanced protege contra ataques DDoS.",
        3: "Regras do AWS WAF filtram tráfego web HTTP, não permissões IAM."
      }
    }
  },
  {
    id: 263,
    domain: "Segurança e Conformidade",
    question: "Qual das alternativas a seguir é uma característica do usuário root da conta da AWS?",
    options: [
      "O usuário root é a primeira identidade de login disponível quando uma conta da AWS é criada.",
      "O usuário root é o único usuário que pode acessar o AWS Management Console.",
      "O usuário root é o único usuário que pode ser configurado com autenticação multifator (MFA).",
      "O usuário root possui uma senha que não pode ser alterada."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Ao criar uma nova conta da AWS, o usuário root (acessado com o e-mail e senha de cadastro) é a primeira identidade criada e possui acesso irrestrito a todos os recursos.",
      incorrect: {
        1: "Qualquer usuário IAM com senha habilitada pode acessar o AWS Management Console.",
        2: "Todos os usuários IAM também podem e devem ser configurados com MFA.",
        3: "A senha do usuário root pode ser alterada a qualquer momento."
      }
    }
  },
  {
    id: 264,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja implementar rapidamente um pipeline de integração/entrega contínua (CI/CD). Qual serviço da AWS atenderá a esse requisito?",
    options: [
      "AWS Config",
      "AWS DataSync",
      "AWS CodeStar",
      "Amazon Cognito"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS CodeStar fornece uma interface unificada e modelos prontos para configurar rapidamente todo o ciclo de desenvolvimento e pipelines de CI/CD (integrando CodeCommit, CodeBuild e CodeDeploy).",
      incorrect: {
        0: "AWS Config audita configurações de recursos.",
        1: "AWS DataSync transfere arquivos entre armazenamento local e AWS.",
        3: "Amazon Cognito gerencia autenticação de usuários em aplicativos."
      }
    }
  },
  {
    id: 265,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Que tipo de armazenamento AWS é efêmero e é excluído quando uma instância do Amazon EC2 é interrompida ou encerrada?",
    options: [
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon EC2 instance store",
      "Amazon S3",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon EC2 Instance Store oferece armazenamento temporário em nível de bloco fisicamente anexado ao servidor host; os dados são perdidos se a instância for parada ou encerrada.",
      incorrect: {
        0: "Amazon EFS é armazenamento persistente compartilhado via NFS.",
        2: "Amazon S3 é armazenamento persistente de objetos.",
        3: "Amazon EBS é armazenamento persistente em blocos independente do ciclo de vida da instância."
      }
    }
  },
  {
    id: 266,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja fornecer acesso a compartilhamentos de arquivos do Windows na AWS a partir de suas cargas de trabalho locais. A empresa não deseja fornecer nenhuma infraestrutura ou aplicativos adicionais em seu data center. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "AWS Snow Family",
      "AWS DataSync",
      "Amazon S3",
      "Amazon FSx File Gateway"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon FSx File Gateway fornece acesso de baixa latência e cache local a compartilhamentos de arquivos totalmente gerenciados do Amazon FSx for Windows File Server a partir de ambientes locais.",
      incorrect: {
        0: "AWS Snow Family é usado para transporte offline de grandes volumes de dados.",
        1: "AWS DataSync realiza transferência agendada de dados, não acesso contínuo em tempo real.",
        2: "Amazon S3 é armazenamento de objetos sem suporte nativo a SMB/Active Directory."
      }
    }
  },
  {
    id: 267,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa de comércio eletrônico deseja usar o Amazon EC2 Auto Scaling para adicionar e remover instâncias do EC2 com base na utilização da CPU. Qual serviço ou recurso da AWS pode iniciar uma ação de Auto Scaling do Amazon EC2 para atingir essa meta?",
    options: [
      "Amazon Simple Notification Service (Amazon SNS)",
      "AWS Systems Manager",
      "Amazon Simple Queue Service (Amazon SQS)",
      "Alarme do Amazon CloudWatch"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Um Alarme do Amazon CloudWatch monitora métricas como a utilização média da CPU e aciona automaticamente as políticas de escalonamento do Amazon EC2 Auto Scaling.",
      incorrect: {
        0: "Amazon SNS envia notificações e mensagens pub/sub.",
        1: "AWS Systems Manager gerencia operações e configurações de instâncias.",
        2: "Amazon SQS é um serviço de filas de mensagens."
      }
    }
  },
  {
    id: 268,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa armazena relatórios mensais em um bucket do Amazon S3. A empresa exporta os dados do relatório em arquivos de valores separados por vírgula (.csv). Um desenvolvedor deseja escrever uma consulta simples que possa ler todos esses arquivos e gerar um relatório resumido. Qual serviço ou recurso da AWS o desenvolvedor deve usar para atender a esses requisitos com a MENOR sobrecarga operacional?",
    options: [
      "Amazon Athena",
      "Amazon Redshift",
      "Amazon EC2",
      "Amazon S3 Select"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon Athena permite executar consultas SQL padrão diretamente sobre múltiplos arquivos CSV armazenados no S3 sem provisionar servidores ou carregar os dados em um banco.",
      incorrect: {
        1: "Amazon Redshift exige provisionar e manter um cluster de data warehouse.",
        2: "Amazon EC2 exigiria configurar servidores e scripts personalizados.",
        3: "Amazon S3 Select filtra apenas um único objeto por vez, não agregando múltiplos arquivos em um relatório resumido."
      }
    }
  },
  {
    id: 269,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Quais serviços da AWS fazem uso de pontos de presença globais? (Escolha dois.)",
    options: [
      "Amazon VPC",
      "AWS Global Accelerator",
      "Amazon CloudFront",
      "AWS Wavelength",
      "AWS Fargate"
    ],
    correctAnswers: [1, 2],
    explanation: {
      correct: "Tanto o Amazon CloudFront (para cache de conteúdo CDN) quanto o AWS Global Accelerator (para ingestão e roteamento otimizado de tráfego na borda) utilizam a rede global de pontos de presença (Edge Locations) da AWS.",
      incorrect: {
        0: "Amazon VPC é um recurso regional.",
        3: "AWS Wavelength utiliza Wavelength Zones dentro de redes 5G de operadoras, não Edge Locations.",
        4: "AWS Fargate executa contêineres dentro de Regiões AWS."
      }
    }
  },
  {
    id: 270,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um usuário precisa de um banco de dados relacional, mas não possui recursos para gerenciar o hardware, a resiliência e a replicação. Qual opção de serviço da AWS atende aos requisitos do usuário?",
    options: [
      "Escolha Amazon ElastiCache para Redis.",
      "Execute o MySQL no Amazon Elastic Container Service (Amazon ECS).",
      "Escolha Amazon RDS para MySQL.",
      "Execute o MySQL no Amazon EC2."
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O Amazon RDS para MySQL é um banco de dados relacional totalmente gerenciado em que a AWS automatiza o provisionamento de hardware, backups, aplicação de patches e replicação Multi-AZ.",
      incorrect: {
        0: "Amazon ElastiCache para Redis é um armazenamento de chave-valor em memória, não um banco relacional.",
        1: "Rodar MySQL em contêineres no ECS exige que o cliente gerencie armazenamento, backups e replicação do banco.",
        3: "Rodar MySQL no EC2 exige gerenciamento completo do sistema operacional e do banco de dados."
      }
    }
  },
  {
    id: 271,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja estabelecer uma conexão de rede privada entre a AWS e sua rede corporativa. Qual serviço ou recurso da AWS atenderá a esse requisito?",
    options: [
      "Amazon Route 53",
      "VPC peering",
      "AWS Direct Connect",
      "Amazon Connect"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Direct Connect estabelece uma conexão de rede física dedicada e privada entre o data center ou rede corporativa da empresa e a AWS, sem passar pela internet pública.",
      incorrect: {
        0: "Amazon Route 53 é um serviço gerenciado de DNS e registro de domínios.",
        1: "VPC peering conecta duas VPCs dentro da AWS, não uma rede corporativa local.",
        3: "Amazon Connect é um serviço de contact center em nuvem."
      }
    }
  },
  {
    id: 272,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Quais serviços ou recursos da AWS oferecem aos usuários a capacidade de criar uma conexão de rede entre duas VPCs? (Escolha dois.)",
    options: [
      "Amazon Route 53",
      "VPC endpoints",
      "VPC peering",
      "AWS Direct Connect",
      "AWS Transit Gateway"
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "Tanto o VPC peering (conexão direta ponto a ponto entre duas VPCs) quanto o AWS Transit Gateway (hub central para interconectar múltiplas VPCs) permitem rotear tráfego privado entre VPCs.",
      incorrect: {
        0: "Amazon Route 53 realiza resolução de nomes DNS.",
        1: "VPC endpoints conectam uma VPC de forma privada a serviços da AWS (como S3 ou DynamoDB), não a outra VPC diretamente.",
        3: "AWS Direct Connect conecta um ambiente local (on-premises) à nuvem AWS."
      }
    }
  },
  {
    id: 273,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja usar pilhas de aplicativos para executar uma carga de trabalho na Nuvem AWS. A empresa deseja usar instâncias pré-configuradas. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Athena",
      "AWS Outposts",
      "Amazon EC2",
      "Amazon Lightsail"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O Amazon Lightsail oferece servidores virtuais privados (VPS) fáceis de usar com blueprints/pilhas pré-configuradas (como WordPress, LAMP, Node.js, Nginx) e preço mensal previsível.",
      incorrect: {
        0: "Amazon Athena executa consultas SQL diretamente no Amazon S3.",
        1: "AWS Outposts estende a infraestrutura física da AWS para o data center local do cliente.",
        2: "Amazon EC2 oferece instâncias flexíveis de infraestrutura básica, exigindo configuração manual mais detalhada de rede e pilha."
      }
    }
  },
  {
    id: 274,
    domain: "Faturamento, Preços e Suporte",
    question: "Quais serviços da AWS são suportados pelos Savings Plans? (Escolha dois.)",
    options: [
      "Amazon DynamoDB",
      "Amazon Redshift",
      "Amazon RDS",
      "Amazon EC2",
      "Amazon SageMaker"
    ],
    correctAnswers: [3, 4],
    explanation: {
      correct: "Os Savings Plans oferecem descontos flexíveis de até 72% sobre o uso de computação no Amazon EC2, AWS Fargate, AWS Lambda e Amazon SageMaker.",
      incorrect: {
        0: "Amazon DynamoDB possui capacidade reservada própria, não coberta por Savings Plans.",
        1: "Amazon Redshift utiliza nós reservados próprios.",
        2: "Amazon RDS utiliza Instâncias Reservadas específicas do RDS."
      }
    }
  },
  {
    id: 275,
    domain: "Faturamento, Preços e Suporte",
    question: "Qual serviço ou ferramenta da AWS pode fornecer recomendações de redimensionamento para recursos do Amazon EC2 sem custo adicional?",
    options: [
      "Amazon S3 analytics",
      "AWS Well-Architected Tool",
      "AWS Cost Explorer",
      "Amazon CloudWatch"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Cost Explorer inclui recomendações nativas de redimensionamento (Right-sizing) para instâncias EC2 subutilizadas sem custo adicional.",
      incorrect: {
        0: "Amazon S3 Analytics analisa padrões de acesso ao armazenamento S3.",
        1: "AWS Well-Architected Tool auxilia na revisão arquitetural contra os seis pilares.",
        3: "Amazon CloudWatch coleta métricas e logs, mas não gera recomendações financeiras de redimensionamento diretamente."
      }
    }
  },
  {
    id: 276,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa opera um data warehouse em escala de petabytes para analisar seus dados. A empresa deseja uma solução que não exija gerenciamento manual de hardware e software. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Redshift",
      "Amazon Neptune",
      "Amazon ElastiCache",
      "Amazon DocumentDB (com compatibilidade com MongoDB)"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Amazon Redshift é um data warehouse totalmente gerenciado em escala de petabytes, onde a AWS cuida do provisionamento de hardware, backups e patches do software.",
      incorrect: {
        1: "Amazon Neptune é um banco de dados de grafos.",
        2: "Amazon ElastiCache é um serviço de cache em memória (Redis/Memcached).",
        3: "Amazon DocumentDB é um banco de dados NoSQL orientado a documentos."
      }
    }
  },
  {
    id: 277,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma biblioteca deseja automatizar a classificação de livros eletrônicos com base no conteúdo dos livros. Qual serviço AWS a biblioteca deve usar para atender a esse requisito?",
    options: [
      "Amazon CloudSearch",
      "Amazon Comprehend",
      "Amazon Redshift",
      "Amazon Aurora"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon Comprehend é um serviço de processamento de linguagem natural (PLN) que utiliza machine learning para analisar textos, extrair tópicos, entidades e classificar documentos automaticamente.",
      incorrect: {
        0: "Amazon CloudSearch é um mecanismo de busca gerenciado para sites e aplicativos.",
        2: "Amazon Redshift é um data warehouse analítico.",
        3: "Amazon Aurora é um banco de dados relacional."
      }
    }
  },
  {
    id: 278,
    domain: "Segurança e Conformidade",
    question: "Qual tarefa é de responsabilidade da AWS, de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "Proteção da infraestrutura de rede física",
      "Criptografia de dados de aplicativos",
      "Configuração de firewalls",
      "Autenticação de usuários do aplicativo"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "A AWS é responsável pela segurança 'da' nuvem, o que inclui proteger fisicamente os data centers, roteadores, cabos e toda a infraestrutura física de rede.",
      incorrect: {
        1: "Criptografar os dados dos aplicativos é responsabilidade do cliente.",
        2: "Configurar firewalls virtuais (Security Groups, Network ACLs, WAF) é responsabilidade do cliente.",
        3: "Gerenciar autenticação e permissões dos usuários é responsabilidade do cliente."
      }
    }
  },
  {
    id: 279,
    domain: "Conceitos de Nuvem",
    question: "Quais opções são recomendações de jornada de transformação em nuvem do AWS Cloud Adoption Framework (AWS CAF)? (Escolha dois.)",
    options: [
      "Fase de visualização",
      "Fase de alinhamento",
      "Fase de avaliação",
      "Fase de migração e modernização",
      "Fase de mobilização"
    ],
    correctAnswers: [0, 1],
    explanation: {
      correct: "As quatro fases oficiais da jornada de transformação do AWS CAF são: Visualizar (Envision), Alinhar (Align), Lançar (Launch) e Escalar (Scale).",
      incorrect: {
        2: "Avaliação (Assess) pertence ao framework de migração (MAP), não às quatro fases do AWS CAF.",
        3: "Migração e modernização pertence às fases do AWS Migration Acceleration Program (MAP).",
        4: "Mobilização (Mobilize) também pertence ao framework de migração MAP."
      }
    }
  },
  {
    id: 280,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja gerar uma lista de usuários IAM. A empresa também deseja visualizar o status de diversas credenciais associadas aos usuários, como senha, chaves de acesso e dispositivos de autenticação multifator (MFA). Qual serviço ou recurso da AWS atenderá a esses requisitos?",
    options: [
      "Relatório de credenciais do IAM",
      "AWS Identity and Access Management Access Analyzer",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "AWS Cost and Usage Report"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O Relatório de credenciais do IAM (IAM Credential Report) gera um arquivo CSV listando todos os usuários da conta e o estado completo de suas senhas, chaves de acesso e MFA.",
      incorrect: {
        1: "IAM Access Analyzer identifica recursos compartilhados externamente com outras contas ou público.",
        2: "IAM Identity Center centraliza o login único (SSO) da força de trabalho.",
        3: "AWS Cost and Usage Report detalha custos e consumo financeiro da conta."
      }
    }
  },
  {
    id: 281,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa está projetando suas cargas de trabalho da AWS para que os componentes possam ser atualizados regularmente e para que as alterações possam ser feitas em incrementos pequenos e reversíveis. Qual pilar do AWS Well-Architected Framework é compatível com esse design?",
    options: [
      "Eficiência de desempenho",
      "Segurança",
      "Excelência operacional",
      "Confiabilidade"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Fazer alterações frequentes, pequenas e reversíveis é um princípio fundamental do pilar de Excelência Operacional do AWS Well-Architected Framework.",
      incorrect: {
        0: "Eficiência de desempenho foca no uso otimizado de recursos computacionais.",
        1: "Segurança foca na proteção de dados, identidades e sistemas.",
        3: "Confiabilidade foca na resiliência e recuperação automática de falhas."
      }
    }
  },
  {
    id: 282,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja rastrear tags, buckets e prefixos para seus objetos do Amazon S3. Qual recurso do S3 atenderá a esse requisito?",
    options: [
      "Ciclo de vida S3",
      "Relatório de inventário S3",
      "Versionamento S3",
      "ACLs S3"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Relatório de inventário do Amazon S3 (S3 Inventory) gera listas auditáveis diárias ou semanais dos objetos e seus metadados (tags, tamanho, criptografia, status de replicação) por bucket ou prefixo.",
      incorrect: {
        0: "Ciclo de vida S3 automatiza a transição entre classes de armazenamento ou expiração de objetos.",
        2: "Versionamento S3 mantém múltiplas versões de um mesmo objeto.",
        3: "ACLs S3 controlam permissões básicas de acesso."
      }
    }
  },
  {
    id: 283,
    domain: "Segurança e Conformidade",
    question: "Uma empresa deseja permitir que os usuários autentiquem e autorizem várias contas da AWS usando um único conjunto de credenciais. Qual serviço ou recurso da AWS atenderá a esse requisito?",
    options: [
      "AWS Control Tower",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "Usuário IAM",
      "AWS Organizations"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS IAM Identity Center permite gerenciar centralmente o acesso Single Sign-On (SSO) para que os usuários façam login com um único conjunto de credenciais em todas as contas do AWS Organizations.",
      incorrect: {
        0: "AWS Control Tower automatiza a criação e governança de landing zones multi-conta.",
        2: "Um usuário IAM tradicional pertence apenas a uma única conta AWS.",
        3: "AWS Organizations gerencia contas e políticas SCP, mas o serviço de SSO é o IAM Identity Center."
      }
    }
  },
  {
    id: 284,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja usar a Nuvem AWS para implantar um aplicativo globalmente. Qual modelo de implantação de arquitetura a empresa deve utilizar para atender a esse requisito?",
    options: [
      "Multi-região",
      "Região única",
      "Única-AZ",
      "Multi-AZ"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "Uma implantação Multi-região distribui a aplicação em várias Regiões geográficas da AWS ao redor do mundo, reduzindo a latência global e aumentando a resiliência regional.",
      incorrect: {
        1: "Região única limita a hospedagem a apenas uma localização geográfica.",
        2: "Única-AZ concentra toda a aplicação em um único data center, sem redundância.",
        3: "Multi-AZ distribui recursos dentro de uma mesma Região, não globalmente."
      }
    }
  },
  {
    id: 285,
    domain: "Segurança e Conformidade",
    question: "Uma empresa está migrando seus aplicativos locais para a Nuvem AWS. A empresa deseja garantir que os aplicativos recebam apenas as permissões mínimas necessárias para realizar todas as operações. Qual serviço da AWS atenderá a esses requisitos?",
    options: [
      "Amazon Macie",
      "AWS Identity and Access Management (IAM)",
      "Amazon GuardDuty",
      "Amazon CloudWatch"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS IAM permite criar políticas granulares e funções (Roles) aplicando o princípio de privilégio mínimo para controlar exatamente quais ações e recursos cada aplicativo pode acessar.",
      incorrect: {
        0: "Amazon Macie descobre e protege dados sensíveis no S3.",
        2: "Amazon GuardDuty detecta ameaças inteligentes na conta.",
        3: "Amazon CloudWatch monitora métricas e logs."
      }
    }
  },
  {
    id: 286,
    domain: "Conceitos de Nuvem",
    question: "Quais opções são recursos de perspectiva de governança do AWS Cloud Adoption Framework (AWS CAF)? (Escolha dois.)",
    options: [
      "Gestão da inovação",
      "Gerenciamento de portfólio de aplicativos",
      "Gestão financeira em nuvem",
      "Gerenciamento de identidade e acesso",
      "Gestão de produtos"
    ],
    correctAnswers: [1, 2],
    explanation: {
      correct: "Gerenciamento de portfólio de aplicativos (Application Portfolio Management) e Gestão financeira em nuvem (Cloud Financial Management) são capacidades oficiais da perspectiva de Governança do AWS CAF.",
      incorrect: {
        0: "Gestão da inovação pertence à perspectiva de Negócios.",
        3: "Gerenciamento de identidade e acesso pertence à perspectiva de Segurança.",
        4: "Gestão de produtos pertence à perspectiva de Negócios."
      }
    }
  },
  {
    id: 287,
    domain: "Conceitos de Nuvem",
    question: "Qual serviço da AWS oferece um local único para monitorar o progresso das migrações de aplicativos?",
    options: [
      "AWS Service Catalog",
      "AWS Application Migration Service",
      "AWS Application Discovery Service",
      "AWS Migration Hub"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "O AWS Migration Hub fornece um painel centralizado para acompanhar o status e o progresso das migrações de aplicativos e bancos de dados realizadas por várias ferramentas da AWS e parceiros.",
      incorrect: {
        0: "AWS Service Catalog gerencia catálogos internos de produtos de TI aprovados.",
        1: "AWS Application Migration Service executa a replicação lift-and-shift dos servidores.",
        2: "AWS Application Discovery Service coleta inventário e métricas dos servidores locais antes da migração."
      }
    }
  },
  {
    id: 288,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa lançou uma instância do Amazon EC2 com o Amazon Linux 2 Amazon Machine Image (AMI) mais recente. Quais ações um administrador de sistema pode realizar para se conectar à instância do EC2? (Escolha dois.)",
    options: [
      "Use uma conexão Remote Desktop Protocol (RDP).",
      "Use o Amazon Connect.",
      "Use o Amazon EC2 Instance Connect.",
      "Use o AWS Batch.",
      "Use o gerenciador de sessões do AWS Systems Manager."
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "Para instâncias Amazon Linux 2, é possível conectar-se via SSH utilizando o Amazon EC2 Instance Connect (direto pelo navegador/CLI) ou sem abrir portas de entrada usando o AWS Systems Manager Session Manager.",
      incorrect: {
        0: "RDP (Remote Desktop Protocol) é utilizado para acesso gráfico a instâncias Windows Server, não Linux.",
        1: "Amazon Connect é um serviço de contact center em nuvem.",
        3: "AWS Batch agenda e executa trabalhos de computação em lote."
      }
    }
  },
  {
    id: 289,
    domain: "Conceitos de Nuvem",
    question: "Qual conceito de arquitetura descreve a capacidade de implantar recursos sob demanda e liberar recursos quando eles não forem mais necessários?",
    options: [
      "Arquitetura dissociada",
      "Resiliência",
      "Elasticidade",
      "Alta disponibilidade"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Elasticidade é a capacidade de adquirir recursos automaticamente quando a demanda aumenta e liberá-los quando não são mais necessários.",
      incorrect: {
        0: "Arquitetura dissociada reduz dependências diretas entre componentes.",
        1: "Resiliência é a capacidade de resistir e se recuperar de falhas.",
        3: "Alta disponibilidade garante que o sistema permaneça acessível com tempo de inatividade mínimo."
      }
    }
  },
  {
    id: 290,
    domain: "Segurança e Conformidade",
    question: "Qual tarefa exige que um usuário faça login como usuário raiz da conta da AWS?",
    options: [
      "A exclusão de uma conta AWS",
      "A criação de uma organização no AWS Organizations",
      "A exclusão de usuários IAM",
      "A exclusão de instâncias do Amazon EC2"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O encerramento (exclusão) definitivo de uma conta da AWS é uma das poucas tarefas restritas exclusivamente às credenciais do usuário raiz (root user).",
      incorrect: {
        1: "Um usuário IAM com permissões adequadas pode criar uma organização no AWS Organizations.",
        2: "Usuários IAM com permissões administrativas podem excluir outros usuários IAM.",
        3: "Usuários IAM autorizados podem encerrar instâncias EC2."
      }
    }
  },
  {
    id: 291,
    domain: "Faturamento, Preços e Suporte",
    question: "O que a classe de armazenamento Intelligent-Tiering do Amazon S3 oferece?",
    options: [
      "Economia automática de custos ao mover objetos entre camadas com base em mudanças no padrão de acesso.",
      "Armazenamento seguro, durável e de menor custo para arquivamento de dados.",
      "Retenção de dados a longo prazo, copiando-os para um volume criptografado do Amazon Elastic Block Store (Amazon EBS).",
      "Flexibilidade de pagamento através da reserva de capacidade de armazenamento."
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O S3 Intelligent-Tiering monitora os padrões de acesso e move automaticamente os objetos entre camadas de acesso frequente, infrequente e arquivamento sem impacto de desempenho ou taxas de recuperação.",
      incorrect: {
        1: "O menor custo absoluto para arquivamento frio pertence ao S3 Glacier Deep Archive.",
        2: "O S3 não copia dados automaticamente para volumes EBS.",
        3: "Não exige reserva antecipada de capacidade."
      }
    }
  },
  {
    id: 292,
    domain: "Faturamento, Preços e Suporte",
    question: "Uma empresa precisa de instâncias do Amazon EC2 para uma carga de trabalho que possa tolerar interrupções. Qual opção de compra de instância do EC2 atende a esse requisito com o MAIOR desconto em comparação aos preços sob demanda?",
    options: [
      "Instâncias reservadas conversíveis",
      "Instâncias reservadas padrão",
      "Hosts Dedicados",
      "Instâncias Spot"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "As Instâncias Spot oferecem o maior desconto possível (até 90% em relação aos preços sob demanda) para cargas de trabalho flexíveis e tolerantes a interrupções.",
      incorrect: {
        0: "Instâncias reservadas conversíveis oferecem descontos de até 66%.",
        1: "Instâncias reservadas padrão oferecem descontos de até 72%.",
        2: "Hosts Dedicados são servidores físicos exclusivos sem desconto agressivo de capacidade ociosa."
      }
    }
  },
  {
    id: 293,
    domain: "Conceitos de Nuvem",
    question: "Uma empresa está planejando migrar para a Nuvem AWS. A empresa deseja identificar resultados de negócios mensuráveis que expliquem o valor da decisão da empresa de migrar. Qual fase da jornada de transformação da nuvem inclui essas atividades?",
    options: [
      "Lançamento",
      "Visualize",
      "Alinhar",
      "Escala"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "A fase Visualize (Envision) do AWS CAF concentra-se em identificar oportunidades de transformação e vincular metas estratégicas a resultados de negócios mensuráveis.",
      incorrect: {
        0: "Lançar (Launch) foca na implantação de pilotos em produção.",
        2: "Alinhar (Align) foca em identificar lacunas de capacidade entre equipes e processos.",
        3: "Escala (Scale) foca em expandir a adoção da nuvem para toda a organização."
      }
    }
  },
  {
    id: 294,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço ou componente da AWS permite que o tráfego de entrada da Internet acesse uma VPC?",
    options: [
      "VPC peering",
      "Internet Gateway",
      "NAT Gateway",
      "AWS WAF"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Internet Gateway (IGW) é o componente anexado à VPC que permite a comunicação bidirecional (entrada e saída) entre sub-redes públicas e a internet.",
      incorrect: {
        0: "VPC peering conecta duas VPCs privadamente sem internet.",
        2: "NAT Gateway permite apenas tráfego de saída de sub-redes privadas para a internet, bloqueando conexões iniciadas externamente.",
        3: "AWS WAF é um firewall de aplicação web que filtra requisições HTTP/HTTPS."
      }
    }
  },
  {
    id: 295,
    domain: "Conceitos de Nuvem",
    question: "Qual diretriz é um princípio de design bem arquitetado para a construção de aplicativos em nuvem?",
    options: [
      "Provisão de recursos para capacidade máxima.",
      "Use componentes firmemente acoplados.",
      "Projeto para recuperação automatizada de falhas.",
      "Mantenha os dados estáticos mais próximos dos recursos de computação."
    ],
    correctAnswers: [2],
    explanation: {
      correct: "Projetar para recuperação automatizada de falhas (como o uso de Auto Scaling, health checks e implantações Multi-AZ) é um princípio central do pilar de Confiabilidade.",
      incorrect: {
        0: "Provisionar para capacidade máxima gera desperdício; a nuvem permite escalar sob demanda.",
        1: "Componentes devem ser fracamente acoplados para isolar falhas.",
        3: "Dados estáticos devem ficar próximos aos usuários finais (via CloudFront), não presos aos servidores de computação."
      }
    }
  },
  {
    id: 296,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa precisa migrar 75 petabytes de dados de seus data centers locais para a AWS. Qual serviço da AWS a empresa deve usar para atender a esses requisitos de maneira MAIS econômica?",
    options: [
      "AWS Direct Connect",
      "AWS Snowmobile",
      "Armazenamento do AWS Snowball Edge otimizado",
      "AWS Storage Gateway"
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O AWS Snowmobile é um caminhão contêiner seguro projetado para migrar volumes massivos de dezenas de petabytes até 100 PB de forma rápida e econômica.",
      incorrect: {
        0: "Transferir 75 PB pela rede via Direct Connect levaria meses ou anos e exigiria largura de banda altíssima.",
        2: "Seriam necessários quase mil dispositivos Snowball Edge (80 TB cada) para mover 75 PB.",
        3: "AWS Storage Gateway é voltado para acesso híbrido contínuo, não migração única de 75 PB."
      }
    }
  },
  {
    id: 297,
    domain: "Faturamento, Preços e Suporte",
    question: "De que forma a Nuvem AWS oferece menor custo total de propriedade (TCO) de recursos de computação do que os data centers locais? (Escolha dois.)",
    options: [
      "A AWS elimina a necessidade de equipe de TI local.",
      "A AWS oferece um modelo de preços único para instâncias do Amazon EC2.",
      "A AWS utiliza economias de escala para reduzir continuamente os preços.",
      "A AWS foi projetada para alta disponibilidade, o que elimina o tempo de inatividade do usuário.",
      "A AWS substitui despesas de capital iniciais por custos pré-pagos."
    ],
    correctAnswers: [2, 4],
    explanation: {
      correct: "A AWS reduz o TCO ao substituir investimentos iniciais em hardware (CapEx) por pagamento variável conforme o uso (OpEx) e ao repassar suas economias de escala em reduções contínuas de preços.",
      incorrect: {
        0: "A empresa ainda precisa de profissionais de TI para gerenciar aplicações, dados e arquitetura na nuvem.",
        1: "Existem vários modelos de preços no EC2 (On-Demand, Spot, Savings Plans, Reserved).",
        3: "Alta disponibilidade depende de como o cliente projeta sua arquitetura na nuvem."
      }
    }
  },
  {
    id: 298,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Uma empresa deseja implantar alguns de seus recursos na Nuvem AWS. Para atender aos requisitos regulamentares, os dados devem permanecer locais e nas instalações. Deve haver baixa latência entre a AWS e os recursos da empresa. Qual serviço ou recurso da AWS pode ser usado para atender a esses requisitos?",
    options: [
      "AWS Outposts",
      "Zonas de disponibilidade",
      "Zonas de comprimento de onda AWS (Wavelength Zones)",
      "Zonas locais da AWS"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Outposts instala racks físicos gerenciados pela AWS diretamente dentro do data center local da empresa, garantindo residência local dos dados e latência ultrabaixa.",
      incorrect: {
        1: "Zonas de disponibilidade ficam nos data centers regionais da AWS, fora das instalações do cliente.",
        2: "Wavelength Zones ficam dentro das redes 5G das operadoras de telecomunicações.",
        3: "Zonas locais da AWS (Local Zones) ficam em instalações da AWS próximas a grandes centros urbanos, não nas dependências privadas do cliente."
      }
    }
  },
  {
    id: 299,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Quais dos seguintes serviços da AWS não têm servidor? (Escolha dois.)",
    options: [
      "Amazon EC2",
      "Amazon Elastic Kubernetes Service (Amazon EKS)",
      "AWS Outposts",
      "AWS Lambda",
      "AWS Fargate"
    ],
    correctAnswers: [3, 4],
    explanation: {
      correct: "O AWS Lambda (execução de funções orientada a eventos) e o AWS Fargate (mecanismo de computação serverless para contêineres) eliminam a necessidade de provisionar ou gerenciar servidores.",
      incorrect: {
        0: "Amazon EC2 oferece servidores virtuais gerenciados pelo cliente.",
        1: "Amazon EKS exige gerenciar nós de trabalho EC2 (a menos que combinado com Fargate).",
        2: "AWS Outposts consiste em servidores físicos instalados localmente."
      }
    }
  },
  {
    id: 300,
    domain: "Faturamento, Preços e Suporte",
    question: "Quando um usuário deseja utilizar suas licenças de software existentes por soquete, por núcleo ou por máquina virtual para um servidor Microsoft Windows em execução na AWS, qual tipo de instância do Amazon EC2 é necessário?",
    options: [
      "Instâncias Spot",
      "Instâncias Dedicadas",
      "Instâncias Reservadas",
      "Hosts Dedicados"
    ],
    correctAnswers: [3],
    explanation: {
      correct: "Os Hosts Dedicados (Dedicated Hosts) fornecem um servidor físico exclusivo com visibilidade total de soquetes e núcleos físicos, permitindo aplicar licenças existentes (BYOL) vinculadas a hardware.",
      incorrect: {
        0: "Instâncias Spot rodam em hardware compartilhado sem visibilidade de soquetes físicos.",
        1: "Instâncias Dedicadas isolam o hardware no nível da conta, mas não expõem soquetes/núcleos físicos para licenciamento BYOL.",
        2: "Instâncias Reservadas são apenas um modelo de desconto de faturamento."
      }
    }
  },
  {
    id: 301,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Um arquiteto de soluções precisa manter uma frota de instâncias do Amazon EC2 para que quaisquer instâncias danificadas sejam substituídas por novas. Qual serviço da AWS o arquiteto de soluções deve usar?",
    options: [
      "AWS Auto Scaling",
      "Amazon GuardDuty",
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS Shield"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Auto Scaling (e o Amazon EC2 Auto Scaling) monitora continuamente a integridade das instâncias e encerra e substitui automaticamente qualquer instância não íntegra para manter a capacidade desejada.",
      incorrect: {
        1: "Amazon GuardDuty detecta ameaças de segurança.",
        2: "Amazon ECS orquestra contêineres.",
        3: "AWS Shield protege contra ataques DDoS."
      }
    }
  },
  {
    id: 302,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "Qual serviço da AWS fornece aplicativos locais com acesso de baixa latência aos dados armazenados na Nuvem AWS?",
    options: [
      "Amazon CloudFront",
      "AWS DataSync",
      "AWS Storage Gateway",
      "AWS Backup"
    ],
    correctAnswers: [2],
    explanation: {
      correct: "O AWS Storage Gateway conecta aplicativos locais ao armazenamento em nuvem (como o Amazon S3) mantendo um cache local dos dados acessados com frequência para garantir latência ultrabaixa.",
      incorrect: {
        0: "Amazon CloudFront entrega conteúdo web globalmente para usuários finais na internet, não integra sistemas de arquivos locais a buckets.",
        1: "AWS DataSync realiza transferências agendadas de dados entre locais e nuvem.",
        3: "AWS Backup centraliza políticas de backup na nuvem."
      }
    }
  },
  {
    id: 303,
    domain: "Tecnologia e Serviços em Nuvem",
    question: "O que o Amazon CloudFront oferece?",
    options: [
      "Distribuição automática do tráfego de entrada de aplicativos em vários destinos, como instâncias do Amazon EC2, contêineres, endereços IP e funções do AWS Lambda.",
      "Entrega segura de dados, vídeos, aplicativos e APIs para usuários em todo o mundo com baixa latência.",
      "Dimensionamento automático para todos os recursos para alimentar um aplicativo a partir de uma única interface unificada.",
      "Capacidade de gerenciar diretamente o tráfego globalmente por meio de uma variedade de tipos de roteamento, incluindo roteamento baseado em latência, DNS geográfico, proximidade geográfica e round robin ponderado."
    ],
    correctAnswers: [1],
    explanation: {
      correct: "O Amazon CloudFront é uma rede global de entrega de conteúdo (CDN) que entrega dados, vídeos, aplicativos e APIs com baixa latência e altas taxas de transferência através de pontos de presença globais.",
      incorrect: {
        0: "Distribuir tráfego de entrada entre instâncias EC2, contêineres e Lambda descreve o Elastic Load Balancing (ELB).",
        2: "Dimensionar vários recursos em uma interface unificada descreve o AWS Auto Scaling.",
        3: "Roteamento DNS geográfico e ponderado descreve o Amazon Route 53."
      }
    }
  },
  {
    id: 304,
    domain: "Segurança e Conformidade",
    question: "Quem é responsável por gerenciar o acesso de usuários e chaves secretas do IAM de acordo com o modelo de responsabilidade compartilhada da AWS?",
    options: [
      "O acesso e as chaves secretas do IAM são estáticos, portanto não há necessidade de alterná-los.",
      "O cliente é responsável pela rotação das chaves.",
      "A equipe do AWS Support fará o rodízio de chaves quando solicitado pelo cliente.",
      "A AWS irá alternar as chaves sempre que necessário."
    ],
    correctAnswers: [1],
    explanation: {
      correct: "No modelo de responsabilidade compartilhada, o cliente é integralmente responsável por gerenciar identidades, permissões e rotacionar periodicamente as chaves de acesso dos usuários IAM.",
      incorrect: {
        0: "Chaves estáticas devem ser rotacionadas regularmente (idealmente a cada 90 dias) ou substituídas por credenciais temporárias via IAM Roles.",
        2: "O AWS Support não gerencia nem rotaciona credenciais internas da conta do cliente.",
        3: "A AWS não altera chaves de acesso de usuários IAM do cliente."
      }
    }
  },
  {
    id: 305,
    domain: "Segurança e Conformidade",
    question: "Uma empresa precisa executar um firewall de terceiros pré-instalado em uma instância do Amazon EC2. Qual serviço ou recurso da AWS pode fornecer esta solução?",
    options: [
      "AWS Marketplace",
      "AWS Trusted Advisor",
      "Grupos de segurança",
      "ACLs de rede"
    ],
    correctAnswers: [0],
    explanation: {
      correct: "O AWS Marketplace oferece um amplo catálogo de imagens de máquina (AMIs) pré-configuradas com firewalls e appliances virtuais de segurança de fornecedores parceiros (como Palo Alto, Fortinet e Cisco).",
      incorrect: {
        1: "AWS Trusted Advisor fornece recomendações de boas práticas na conta.",
        2: "Grupos de segurança são firewalls nativos da AWS, não appliances de terceiros.",
        3: "ACLs de rede são filtros nativos sem estado da VPC."
      }
    }
  }
];