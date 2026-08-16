import type { Project } from "@/content/types";

export const projects = [
  {
    slug: "connect-auto",
    name: "Connect Auto",
    title: "Connect Auto",
    subtitle:
      "Construindo uma plataforma SaaS para garagistas e revendas de veículos.",
    role: "Cofundador & Full Stack Software Engineer",
    period: "2026 — atual",
    kind: "side-project",
    kindLabel: "Projeto paralelo",
    summary:
      "Uma plataforma SaaS que reúne CRM, estoque, atendimento, vendas e site público da revenda em um único produto.",
    contextLine: "Em desenvolvimento",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "React Query",
      "Zustand",
      "TanStack Table",
      "Tailwind CSS",
      "Docker",
    ],
    visual: "connect-auto",
    headings: {
      context: "O contexto.",
      challenge: "O desafio.",
      role: "Minha atuação.",
      work: "O que desenvolvi.",
      engineering: "Decisões que eu manteria.",
      impact: "O que já posso defender.",
      learned: "O que aprendi com esse trabalho.",
    },
    overview: [
      "A Connect Auto é uma plataforma SaaS para garagistas e revendas de veículos. O produto reúne CRM, estoque, atendimento, propostas, reservas, vendas, tarefas, calendário e o site público da revenda em um único sistema.",
      "É um projeto paralelo que estou construindo como cofundador e engenheiro. Meu trabalho cobre fluxos de produto, arquitetura de Front-end, interface, integração com API, entendimento do domínio, parte do back-end com NestJS e decisões de produto. A plataforma ainda está em desenvolvimento.",
    ],
    context: [
      "A operação de uma revenda costuma ficar espalhada entre planilhas, conversas no WhatsApp e sistemas desconectados.",
      "O produto está sendo desenhado em torno desses fluxos reais: como um lead chega, como um veículo é reservado, como uma proposta é criada e como a negociação caminha pelo funil de vendas.",
    ],
    challenge: [
      "O difícil não é desenhar telas. É traduzir os fluxos da revenda em regras que continuem consistentes entre CRM, estoque, reservas, propostas e vendas.",
      "A interface também precisa lidar com permissões, distribuição de conversas, formulários complexos e um Kanban cujos movimentos dependem de regras de negócio — e não de arrastar livremente.",
    ],
    roleDetail: [
      "Como cofundador e engenheiro, participo das decisões de produto antes de implementar a interface.",
      "Meu trabalho principal está na arquitetura de Front-end e na UI, além de integrar APIs e contribuir com partes do back-end em NestJS quando a feature atravessa essa fronteira.",
    ],
    work: [
      {
        title: "Funil de CRM",
        body: "Modelar etapas, responsabilidade e as regras que movem um lead pelo funil, incluindo um Kanban com drag-and-drop que precisa respeitar essas regras.",
      },
      {
        title: "Estoque e reservas",
        body: "Manter disponibilidade, reservas e propostas alinhadas para a interface não prometer uma unidade que o domínio não pode vender.",
      },
      {
        title: "Distribuição de atendimento",
        body: "Encaminhar conversas e tarefas pela equipe, com permissões que mudam o que cada pessoa pode ver e fazer.",
      },
      {
        title: "Formulários complexos",
        body: "Propostas, dados do veículo e cadastro de clientes — campos reutilizáveis e validação, em vez de telas isoladas.",
      },
      {
        title: "Arquitetura de Front-end",
        body: "Modelo de componentes, primitivas de tabela e uma separação clara entre server state e client state à medida que o produto cresce.",
      },
      {
        title: "Site público da revenda",
        body: "Uma vitrine pública do estoque, alimentada pelo mesmo domínio do produto interno.",
      },
    ],
    decisions: [
      {
        title: "Server state e client state resolvem problemas diferentes",
        body: "O React Query cuida dos dados remotos e do cache, enquanto o Zustand cuida do estado compartilhado da UI — filtros, rascunhos e comportamento da interface. Separar essas responsabilidades deixa sincronização e invalidação mais fáceis de raciocinar.",
      },
      {
        title: "O funil é um domínio, não só uma lista de colunas",
        body: "O Kanban representa regras de negócio. Um lead nem sempre pode se mover livremente se estoque, permissões ou reserva dizem o contrário. As colunas são a interface. As regras por trás delas são o domínio.",
      },
      {
        title: "Reutilizar padrões, não páginas inteiras",
        body: "Tabelas, formulários, validação e permissões aparecem em vários módulos. Prefiro primitivas reutilizáveis para esses padrões recorrentes em vez de forçar páginas diferentes na mesma abstração.",
      },
    ],
    outcomes: [
      "O produto ainda está em desenvolvimento. Ainda não há métricas de produção para compartilhar.",
      "O trabalho até agora tem sido acertar o domínio, a arquitetura e os fluxos centrais antes de falar em escala.",
    ],
    learned: [
      {
        body: "Se o funil não está claro, o Kanban também não estará. O domínio precisa ser definido antes da interface.",
      },
      {
        body: "A maior parte dos bugs nesse tipo de produto é bug de estado. Separar server state e client state deixa a UI mais fácil de mudar.",
      },
    ],
  },
  {
    slug: "magazord",
    name: "Magazord",
    title: "Modernizando e-commerce em escala",
    subtitle:
      "Migração de aplicações legadas para React, Next.js e TypeScript.",
    company: "Magazord Digital Commerce",
    role: "Desenvolvedor Front-end",
    period: "fev/2022 — ago/2025",
    kind: "professional",
    kindLabel: "Profissional",
    summary:
      "Modernização de Front-end de uma plataforma de e-commerce usada por mais de 2.000 lojas — de PHP/Twig para React e Next.js.",
    contextLine: "2.000+ lojas",
    stack: ["React", "Next.js", "TypeScript", "Storybook", "Design System"],
    metrics: [
      { value: "2.000+", label: "Lojas na plataforma" },
      { value: "6,7% → 9,2%", label: "Conversão de avaliações" },
      { value: "~50%", label: "Redução de bundle" },
    ],
    visual: "magazord",
    headings: {
      context: "O contexto.",
      challenge: "O desafio.",
      role: "Minha atuação.",
      work: "O que desenvolvi.",
      engineering: "Decisões que eu manteria.",
      impact: "Impacto.",
      learned: "O que aprendi com esse trabalho.",
    },
    overview: [
      "A Magazord é uma plataforma de commerce digital usada por mais de 2.000 lojas. Entrei como Desenvolvedor Front-end e passei três anos e meio na modernização e evolução das aplicações.",
      "Boa parte desse trabalho foi tirar interfaces de PHP e Twig e levá-las para React, Next.js e TypeScript — inclusive a Área do Cliente — integrando com APIs já existentes e melhorando a qualidade do próprio Front-end.",
    ],
    context: [
      "A plataforma já atendia um grande número de lojas. Parte do Front-end ainda vivia em templates PHP renderizados no servidor. Essa stack entregava páginas, mas tornava reuso, consistência e performance mais difíceis do que precisavam ser.",
      "O trabalho não era um rewrite do zero. Era migrar e evoluir superfícies reais de produto sem quebrar a experiência das lojas que já estavam no ar.",
    ],
    challenge: [
      "Templates legados acumulam exceções com o tempo. Migrá-los significa decidir quais exceções são regras de negócio e quais são só resíduo.",
      "O Front-end também precisava de uma forma mais durável: TypeScript, um Design System, Storybook e um modelo de componentes que reduzisse duplicação em vez de copiar markup de um template para o outro.",
    ],
    roleDetail: [
      "Atuei como Desenvolvedor Front-end nas aplicações que os clientes das lojas de fato usam. Isso incluiu migrar views PHP/Twig para React e Next.js, integrar APIs e contribuir com o Design System.",
      "Performance fazia parte do mesmo trabalho. Uma migração que parece moderna, mas entrega um bundle mais pesado, não é modernização.",
    ],
    work: [
      {
        title: "Migração de legado",
        body: "Reconstruir interfaces PHP/Twig em React e Next.js, em TypeScript, sem tratar os templates antigos como uma spec visual para copiar no piloto automático.",
      },
      {
        title: "Área do Cliente",
        body: "Desenvolver e evoluir a Área do Cliente — uma superfície densa, logada — na stack nova.",
      },
      {
        title: "Design System",
        body: "Componentes compartilhados e Storybook, para a UI comum deixar de ser reimplementada em cada template.",
      },
      {
        title: "Integração com API",
        body: "Conectar o novo Front-end às APIs existentes e tratar explicitamente os estados de loading, erro e vazio.",
      },
      {
        title: "Performance",
        body: "Reduzir o JavaScript enviado ao navegador. O tamanho de bundle nas superfícies em que trabalhei caiu cerca de metade.",
      },
    ],
    decisions: [
      {
        title: "Migrar por fatias de produto, não como um rewrite de uma vez",
        body: "As lojas já estavam no ar. Trocar uma superfície só quando a nova conseguia carregar as mesmas regras — e então remover o template antigo — manteve o risco contido.",
      },
      {
        title: "Um Design System custa menos do que mais uma cópia do mesmo componente",
        body: "A UI legada repetia o mesmo markup entre templates. Componentes compartilhados e Storybook tornaram o novo Front-end mais lento para começar e mais rápido para mudar.",
      },
      {
        title: "Performance é requisito de produto",
        body: "Ir para React não é automaticamente mais rápido. A redução de ~50% no bundle veio de ter cuidado com o que o cliente realmente precisava baixar.",
      },
    ],
    outcomes: [],
    learned: [
      {
        body: "Precisei ler os templates legados para entender as regras de negócio antes de substituí-los.",
      },
      {
        body: "Um Design System ajuda quando várias superfícies compartilham a mesma linguagem de UI — e só se esses componentes de fato forem reutilizados.",
      },
    ],
  },
  {
    slug: "maxbot",
    name: "Maxbot V5",
    title: "Reconstruindo uma plataforma SaaS com Next.js",
    subtitle:
      "Novos fluxos de Produto e Vendas durante a evolução de um sistema legado.",
    company: "Maxbot",
    role: "Desenvolvedor Full Stack · Foco em Front-end",
    period: "ago/2025 — atual",
    kind: "professional",
    kindLabel: "Profissional",
    summary:
      "Reconstrução de interfaces da Maxbot V5 em Next.js e desenvolvimento de novos fluxos nos módulos de Produto e Vendas.",
    contextLine: "Produto & Vendas",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "React Query",
      "Zustand",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
      "shadcn/ui",
      "REST APIs",
      "WebSocket",
    ],
    visual: "maxbot",
    headings: {
      context: "Entre o legado e o novo.",
      challenge: "O desafio.",
      role: "Minha atuação.",
      work: "O que desenvolvi.",
      engineering: "Decisões que eu manteria.",
      impact: "O que mudou.",
      learned: "O que aprendi com esse trabalho.",
    },
    overview: [
      "Trabalho na Maxbot V5, a reconstrução em Next.js de uma plataforma SaaS de atendimento omnichannel já existente.",
      "Boa parte do meu trabalho envolve reconstruir interfaces que já existiam no sistema legado, melhorando estrutura e manutenibilidade.",
      "Também atuo em novas capacidades de Produto e Vendas que não existiam na versão anterior, incluindo gestão de produtos, registro de vendas, orçamentos, baixa de pagamentos e fluxos de importação de produtos e mídia.",
    ],
    context: [
      "A V5 está sendo construída em uma stack moderna de Front-end enquanto o produto existente e o back-end continuam evoluindo.",
      "Isso coloca o trabalho entre duas realidades: preservar regras de negócio e fluxos dos quais os usuários já dependem, e ao mesmo tempo introduzir capacidades novas de Produto e Vendas que não existiam antes.",
    ],
    challenge: [
      "Reconstruir uma tela é fácil de subestimar. O layout costuma ser a menor parte.",
      "O trabalho de verdade é entender as regras existentes, integrar com a API, tratar estados e validação, e reconstruir a interface numa estrutura de componentes que também aguente os novos fluxos de Produto e Vendas.",
    ],
    roleDetail: [
      "Minha responsabilidade principal é o Front-end: implementar interfaces, estruturar componentes reutilizáveis, gerenciar client state e server state, e integrar a aplicação com REST APIs e WebSocket.",
      "Trabalho perto do desenvolvedor de back-end na definição de contratos, no ajuste de fluxos e na conexão das novas features com a API.",
    ],
    work: [
      {
        title: "Módulo de Produto",
        body: "Cadastro e listagem de produtos, incluindo formulários e fluxos ligados à importação de produtos e mídia.",
      },
      {
        title: "Módulo de Vendas",
        body: "Registro e gestão de vendas, orçamentos e baixa de pagamentos — fluxos que não existiam na versão anterior.",
      },
      {
        title: "Importações",
        body: "Fluxos de importação de produtos e mídia, incluindo validação, feedback e estados de erro para operações em lote.",
      },
      {
        title: "UI com bastante dado",
        body: "Tabelas reutilizáveis, filtros, paginação, formulários e padrões de upload compartilhados entre Produto e Vendas.",
      },
      {
        title: "Bases compartilhadas da aplicação",
        body: "Autenticação, internacionalização, notificações e componentes reutilizáveis compartilhados entre módulos, em vez de serem implementados de forma independente em cada tela.",
      },
      {
        title: "Integração com API",
        body: "Integrar REST APIs e recursos de WebSocket em colaboração próxima com o back-end, principalmente quando um fluxo novo pede ajuste dos dois lados.",
      },
    ],
    decisions: [
      {
        title: "Preservar a regra, melhorar a implementação",
        body: "Quando um fluxo legado já representa uma regra de negócio válida, o objetivo não é redesenhar o domínio. Eu mantenho a regra e melhoro a forma como a nova interface a representa e implementa.",
      },
      {
        title: "Reutilizar padrões, não páginas inteiras",
        body: "Produto e Vendas compartilham tabelas, formulários, validação e comportamentos de upload. Criar primitivas reutilizáveis para esses padrões deixa telas novas mais rápidas de construir, sem forçar páginas diferentes na mesma abstração.",
      },
      {
        title: "Server state e UI state resolvem problemas diferentes",
        body: "O React Query cuida dos dados remotos e do cache. O Zustand entra no UI state que precisa ser compartilhado. Separar essas responsabilidades deixa sincronização e invalidação de cache mais fáceis de raciocinar.",
      },
    ],
    outcomes: [
      "A V5 ainda está em desenvolvimento, então ainda não associo métricas de performance ou adoção a este trabalho.",
      "O resultado concreto até agora é uma nova superfície de Produto e Vendas construída em Next.js, incluindo gestão de produtos, vendas, orçamentos, baixa de pagamentos e fluxos de importação que não existiam na versão anterior.",
    ],
    learned: [
      {
        title: "Entender o domínio vem antes de melhorar a interface",
        body: "Reconstruir um produto existente obriga a entender o domínio antes de melhorar a interface. Uma UI mais limpa vale pouco se regras importantes se perdem na migração.",
      },
      {
        title: "Padrões compartilhados importam mais à medida que o produto cresce",
        body: "Quando Produto e Vendas compartilham tabelas, formulários, validação e importação, primitivas reutilizáveis deixam a aplicação mais fácil de evoluir.",
      },
    ],
  },
] satisfies Project[];
