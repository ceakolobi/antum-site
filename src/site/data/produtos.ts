import type { Product } from '../types';

export const PRODUTOS: Product[] = [
  {
    id: 'rpa-robos-de-software',
    slug: 'rpa-robos-de-software',
    name: 'RPA: robôs de software',
    category: 'automacao',
    tagline: 'O robô faz o repetitivo. Sua equipe faz o importante.',
    description:
      'Um programa que abre sistemas, preenche, baixa e confere, como uma pessoa faria, sem cansar.',
    benefits: [
      'Acaba com o copiar e colar do dia a dia',
      'Registro de tudo o que o robô fez',
      'Aviso quando algo sai do esperado',
      'Começa por uma tarefa só, para você ver funcionar',
    ],
    priceCents: 0,
    priceLabel: 'Sob consulta',
    billingCycle: 'custom',
    trialDays: 0,
    autoAsaas: false,
    active: true,
    order: 1,
  },
  {
    id: 'saas-sob-medida',
    slug: 'saas-sob-medida',
    name: 'Sistema SaaS sob medida',
    category: 'crm',
    tagline: 'O sistema da sua empresa, sem instalar nada.',
    description:
      'Um sistema com o seu jeito de trabalhar, no computador e no celular. Pode até virar um produto seu.',
    benefits: [
      'Entregue por partes, com você testando cada uma',
      'Senha e permissão para cada pessoa',
      'Dados de cada empresa separados',
      'Relatórios do que importa para você',
    ],
    priceCents: 0,
    priceLabel: 'Sob consulta',
    billingCycle: 'custom',
    trialDays: 0,
    autoAsaas: false,
    active: true,
    order: 2,
  },
  {
    id: 'crms-saas',
    slug: 'crms-saas',
    name: 'CRM de vendas',
    category: 'crm',
    tagline: 'Todos os seus clientes em um quadro só.',
    description:
      'Você vê quem chegou, quem está negociando e quem precisa de retorno hoje.',
    benefits: [
      'Funil visual: do primeiro contato ao fechamento',
      'Histórico de cada cliente em um lugar',
      'Cada vendedor com a própria senha',
      'Montado conforme a sua forma de vender',
    ],
    priceCents: 0,
    priceLabel: 'Sob consulta',
    billingCycle: 'custom',
    trialDays: 0,
    autoAsaas: false,
    active: true,
    order: 3,
  },
  {
    id: 'aplicativos-celular',
    slug: 'aplicativos-celular',
    name: 'Aplicativos Android e iPhone',
    category: 'crm',
    tagline: 'A sua empresa no celular do cliente e da equipe.',
    description:
      'Aplicativo com a sua marca, ligado ao seu sistema, para o cliente e para a equipe.',
    benefits: [
      'Um projeto só para Android e iPhone',
      'Versão de teste para instalar e aprovar no seu celular',
      'Acesso separado para cliente, equipe e administrador',
      'Ajuda para publicar nas lojas',
    ],
    priceCents: 0,
    priceLabel: 'Sob consulta',
    billingCycle: 'custom',
    trialDays: 0,
    autoAsaas: false,
    active: true,
    order: 4,
  },
  {
    id: 'marina-sdr',
    slug: 'marina-sdr',
    name: 'Marina SDR',
    category: 'ia',
    tagline: 'Atendente de IA que responde seu WhatsApp.',
    description:
      'Responde na hora, tira dúvidas com o que você ensinou e passa o cliente pronto para a sua equipe.',
    benefits: [
      'Plano único de R$ 59,90 por mês, sem cobrar por mensagem',
      '7 dias grátis para testar',
      'Você ensina preços, horários e regras da casa',
      'Chama uma pessoa da equipe quando precisa',
    ],
    priceCents: 5990,
    priceLabel: 'R$ 59,90 / mês',
    billingCycle: 'monthly',
    trialDays: 7,
    autoAsaas: true,
    active: true,
    order: 5,
  },
  {
    id: 'sites-landing-pages',
    slug: 'sites-landing-pages',
    name: 'Sites e Landing Pages',
    category: 'site',
    tagline: 'Sua vitrine na internet, feita para gerar contato.',
    description:
      'Site rápido no celular, com texto claro e botão de WhatsApp no lugar certo.',
    benefits: [
      'Visual feito com a sua logo e as suas cores',
      'Textos escritos pela Antum, com a sua aprovação',
      'Preparado para aparecer no Google',
      'Valor combinado antes de começar',
    ],
    priceCents: 0,
    priceLabel: 'Sob consulta',
    billingCycle: 'custom',
    trialDays: 0,
    autoAsaas: false,
    active: true,
    order: 6,
  },
  {
    id: 'automacoes-ia-n8n',
    slug: 'automacoes-ia-n8n',
    name: 'Automações com IA (n8n)',
    category: 'automacao',
    tagline: 'Seus programas trabalhando juntos.',
    description:
      'Ligamos WhatsApp, site, planilha, agenda e cobrança para ninguém digitar a mesma coisa duas vezes.',
    benefits: [
      'A informação passa sozinha de um programa para outro',
      'Avisos e lembretes automáticos',
      'Usa os programas que você já tem, sempre que possível',
      'Suporte direto com a Antum',
    ],
    priceCents: 0,
    priceLabel: 'Sob consulta',
    billingCycle: 'custom',
    trialDays: 0,
    autoAsaas: false,
    active: true,
    order: 7,
  },
];

export const DUVIDAS = [
  {
    question: 'Não entendo nada de tecnologia. Consigo usar?',
    answer:
      'Consegue. Você conta o problema com as suas palavras, e a parte técnica fica com a gente. Antes de entregar, mostramos como usar e deixamos você testar.',
  },
  {
    question: 'Qual a diferença entre site, CRM e SaaS?',
    answer:
      'O site é a vitrine, para o cliente achar você. O CRM é o caderno de clientes inteligente, para não perder venda. O SaaS é o sistema completo da empresa, com agenda, estoque, financeiro e o que mais você precisar.',
  },
  {
    question: 'E qual a diferença entre automação e RPA?',
    answer:
      'A automação liga programas que já sabem conversar entre si. O RPA entra quando o programa não conversa com ninguém: o robô abre a tela e faz os cliques no lugar da pessoa.',
  },
  {
    question: 'Como funciona o teste de 7 dias da Marina SDR?',
    answer:
      'Você usa por 7 dias antes da primeira mensalidade, que é de R$ 59,90. O cadastro é feito pelo próprio site.',
  },
  {
    question: 'Quanto custa um site, sistema ou robô?',
    answer:
      'Depende do tamanho. Primeiro entendemos o que você precisa, depois enviamos a proposta com valor e etapas. Só começamos com a sua aprovação.',
  },
  {
    question: 'Meus dados e os dos meus clientes ficam seguros?',
    answer:
      'Cada pessoa entra com a própria senha e vê só o que pode ver, e os dados de uma empresa ficam separados dos de outra. Você pode pedir a cópia ou a exclusão dos seus dados, como manda a LGPD.',
  },
];
