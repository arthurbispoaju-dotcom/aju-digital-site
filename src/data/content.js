import { IconAutomation, IconBrowser, IconCode, IconSlides } from '../components/icons'

export const SOLUTIONS = [
  {
    id: 'sites',
    n: '01',
    tag: 'Criação de sites',
    Icon: IconBrowser,
    title: 'Sua presença digital começa aqui.',
    description:
      'Criamos sites modernos, responsivos e estratégicos que valorizam sua marca, apresentam seus serviços e conectam sua empresa aos clientes.',
    services: ['Sites institucionais', 'Landing pages', 'Sites profissionais', 'Páginas de vendas', 'Redesign de sites'],
    cta: 'Conheça nossos projetos',
    filter: 'sites',
    page: '/criacao-de-sites-aracaju/',
    pageLabel: 'Criação de sites em Aracaju',
  },
  {
    id: 'software',
    n: '02',
    tag: 'Desenvolvimento de software',
    Icon: IconCode,
    title: 'Sistemas sob medida para o seu negócio.',
    description:
      'Desenvolvemos softwares e sistemas web personalizados que organizam processos, centralizam informações e acompanham o crescimento da sua empresa.',
    services: [
      'Sistemas web sob medida',
      'Painéis e dashboards de gestão',
      'Ferramentas internas para equipes',
      'Integrações com APIs e CRMs',
      'Manutenção e evolução de sistemas',
    ],
    cta: 'Veja um sistema em ação',
    filter: 'software',
    page: '/desenvolvimento-de-software-aracaju/',
    pageLabel: 'Desenvolvimento de software em Aracaju',
  },
  {
    id: 'automacoes',
    n: '03',
    tag: 'Automações e IA',
    Icon: IconAutomation,
    title: 'Menos tarefas manuais. Mais eficiência.',
    description:
      'Desenvolvemos automações inteligentes para otimizar processos, melhorar o atendimento e aumentar a produtividade da sua empresa.',
    services: [
      'Automação de atendimento pelo WhatsApp',
      'Fluxos automatizados',
      'Integração entre sistemas',
      'Assistentes com inteligência artificial',
      'Automação de processos empresariais',
    ],
    cta: 'Descubra as possibilidades',
    filter: 'automacoes',
    page: '/automacao-de-processos/',
    pageLabel: 'Automação de processos',
  },
  {
    id: 'apresentacoes',
    n: '04',
    tag: 'Apresentações profissionais',
    Icon: IconSlides,
    title: 'Apresente suas ideias com impacto.',
    description:
      'Transformamos informações em apresentações profissionais, organizadas e visualmente sofisticadas, fortalecendo sua comunicação e transmitindo credibilidade.',
    services: [
      'Apresentações corporativas',
      'Apresentações comerciais',
      'Apresentações institucionais',
      'Pitch decks',
      'Redesign e organização de slides',
    ],
    cta: 'Veja nossas possibilidades',
    filter: 'apresentacoes',
    page: '/apresentacoes-profissionais/',
    pageLabel: 'Apresentações profissionais',
  },
]

export const PROCESS = [
  { n: '01', title: 'Diagnóstico', text: 'Entendemos suas necessidades e objetivos.' },
  { n: '02', title: 'Planejamento', text: 'Definimos a melhor estratégia para o projeto.' },
  { n: '03', title: 'Desenvolvimento', text: 'Transformamos o planejamento em uma solução profissional.' },
  { n: '04', title: 'Entrega', text: 'Apresentamos o resultado e orientamos sobre sua utilização.' },
]

// Perguntas frequentes da página inicial.
// Respostas diretas e completas: é este texto que Google e assistentes de IA (ChatGPT, Gemini, Perplexity, Claude)
// costumam citar quando alguém pergunta sobre a AJU Digital. Também vira FAQPage no schema.org e entra no /llms.txt.
export const HOME_FAQ = [
  [
    'O que a AJU Digital faz?',
    'A AJU Digital cria sites profissionais, desenvolve sistemas web sob medida, monta dashboards de indicadores, automatiza processos (incluindo atendimento no WhatsApp com inteligência artificial) e produz apresentações profissionais para empresas e profissionais liberais.',
  ],
  [
    'Onde fica a AJU Digital e quais regiões atende?',
    'A AJU Digital fica em Aracaju, Sergipe, e atende empresas de Aracaju, de todo o Brasil e do exterior, com reuniões e acompanhamento online.',
  ],
  [
    'Quem está por trás da AJU Digital?',
    'A AJU Digital foi fundada por Arthur Bispo, que trabalha com Salesforce, automação com N8N e Make, desenvolvimento de sistemas web e apresentações interativas.',
  ],
  [
    'Quais ferramentas e tecnologias a AJU Digital usa?',
    'Sites e sistemas em React, HTML, CSS e JavaScript, automações com N8N e Make, integrações por API com CRMs como o Salesforce, planilhas Google e Excel, e assistentes com inteligência artificial.',
  ],
  [
    'Como funciona o orçamento?',
    'Você conta o que precisa pelo formulário ou pelo WhatsApp (79) 99630-2389. Depois de uma conversa rápida, a AJU Digital envia um orçamento fechado, gratuito e sem compromisso, com escopo e prazo definidos antes de começar.',
  ],
  [
    'A AJU Digital faz sites que aparecem no Google e em buscas com IA?',
    'Sim. Os sites são entregues pré-renderizados, com títulos, descrições, sitemap, dados estruturados (schema.org) e cadastro no Google Search Console, para que Google e assistentes de IA consigam ler e entender o conteúdo.',
  ],
]

export const SERVICE_OPTIONS = ['Criação de sites', 'Dashboards', 'Desenvolvimento de software', 'Automações', 'Apresentações profissionais', 'Outros projetos']
