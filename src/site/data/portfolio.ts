import type { PortfolioProject } from '../types';

/** Portfólio real da Antum, do mais atual ao mais antigo. Só entra projeto que abre no endereço informado. */
export type TipoProjeto = 'Sites' | 'Lojas virtuais' | 'Sistemas e CRM' | 'Aplicativos' | 'Inteligência artificial';

export interface DetalheProjeto {
  tipos: TipoProjeto[];
  quando: string;
  feito: string[];
  tecnologia: string[];
}

const img = (nome: string) =>
  `/imagens/portfolio/antum-${nome}-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg`;

interface Item extends DetalheProjeto {
  id: string;
  name: string;
  segment: string;
  summary: string;
  entrega: string;
  imagem: string;
  link: string;
  featured?: boolean;
  /** false = guardado aqui, mas fora do site até ficar pronto ou aprovado. */
  publicar?: boolean;
}

const ITENS: Item[] = [
  {
    id: 'drlhealth',
    name: 'DrLHealth',
    segment: 'Sistema para consultórios médicos',
    summary:
      'Agenda, prontuário, receitas e financeiro no mesmo lugar, para o médico abrir o dia e saber o que fazer. Em fase de testes.',
    entrega: 'SaaS médico',
    imagem: img('drlhealth-saas-prontuario-consultorio'),
    link: 'https://drlhealth.antum.com.br',
    featured: true,
    tipos: ['Sistemas e CRM'],
    quando: 'Dezembro de 2026',
    feito: [
      'Agenda que não aceita dois pacientes no mesmo horário',
      'Prontuário com histórico: cada correção vira uma nova versão',
      'Permissões por função: a recepção não abre o prontuário',
    ],
    tecnologia: ['React', 'Supabase', 'Controle de acesso por clínica', 'Documentos em PDF'],
  },
  {
    id: 'unity-clinic',
    name: 'Unity Clinic',
    segment: 'Dermatologia · Jaraguá do Sul/SC',
    summary:
      'Site da clínica da Dra. Fernanda Kleinschmitd, com páginas por assunto, três idiomas e pedido de agendamento guiado.',
    entrega: 'Site em 3 idiomas',
    imagem: img('unity-clinic-site-dermatologia-jaragua-do-sul'),
    link: 'https://drafernandakleinschmitd.antum.com.br',
    featured: true,
    tipos: ['Sites'],
    quando: 'Dezembro de 2026',
    feito: [
      'Banners por assunto, com tema claro e escuro',
      'Página de agendamento que organiza o pedido do paciente',
      'Português, inglês e espanhol',
    ],
    tecnologia: ['Site estático de alta velocidade', 'Cloudflare', 'WhatsApp', 'SEO local'],
  },
  {
    id: 'brasil-redutores',
    name: 'Brasil Redutores',
    segment: 'Motores elétricos industriais · Joinville/SC',
    summary:
      'Catálogo técnico de motores com ficha por modelo, pedido de orçamento pelo WhatsApp e painel comercial para a equipe.',
    entrega: 'Site-catálogo + CRM',
    imagem: img('brasil-redutores-site-crm-motores-sew-joinville'),
    link: 'https://brasilredutores.com.br',
    featured: true,
    tipos: ['Sites', 'Sistemas e CRM'],
    quando: 'Dezembro de 2026',
    feito: [
      'Página própria para cada linha de motor, com especificações',
      'Painel com login para acompanhar os pedidos',
      'Três idiomas e estrutura para busca por código do motor',
    ],
    tecnologia: ['Painel com login', 'E-mail transacional', 'Google Search Console', 'WhatsApp'],
  },
  {
    id: 'prisma',
    name: 'PRISMA',
    segment: 'Educação · Matemática no Ensino Médio',
    summary:
      'Plataforma para o professor criar provas, gerar versões diferentes e corrigir passo a passo, com ajuda da IA e a palavra final dele. Em testes, com acesso fechado.',
    entrega: 'SaaS para professores',
    imagem: img('prisma-saas-provas-de-matematica'),
    link: '', // acesso fechado: abrir so depois das correcoes de seguranca
    tipos: ['Sistemas e CRM', 'Inteligência artificial'],
    quando: 'Dezembro de 2026',
    feito: ['Prova em folha A4, com versões A, B e C e gabarito', 'Correção por etapas: o acerto no caminho também conta', 'Relatório da turma com os erros mais comuns'],
    tecnologia: ['React', 'PostgreSQL', 'IA Claude', 'Motor de cálculo matemático'],
  },
  {
    id: 'nexus-rpa',
    name: 'NEXUS RPA',
    segment: 'Automação para escritórios contábeis',
    summary:
      'Plataforma da Antum que reúne robôs de software e rotinas contábeis, com os dados de cada empresa separados.',
    entrega: 'SaaS + robôs (RPA)',
    imagem: img('nexus-rpa-saas-contabilidade'),
    link: 'https://nexus.antum.com.br',
    tipos: ['Sistemas e CRM', 'Inteligência artificial'],
    quando: 'Em evolução contínua',
    feito: ['Robôs para tarefas repetitivas', 'Cofre criptografado para senhas e certificados', 'Portal do cliente com link e PIN'],
    tecnologia: ['RPA', 'Banco com isolamento por empresa', 'Criptografia'],
  },
  {
    id: 'marina-sdr-produto',
    name: 'Marina SDR',
    segment: 'Atendimento no WhatsApp com IA',
    summary:
      'Produto da Antum: a atendente que responde, entende o que o cliente precisa e agenda. Cada empresa ensina a sua.',
    entrega: 'Agente de IA',
    imagem: img('marina-sdr-ia-whatsapp'),
    link: 'https://antum.com.br/marina-sdr',
    tipos: ['Inteligência artificial'],
    quando: 'Em evolução contínua',
    feito: ['Base de conhecimento separada por empresa', 'Entende áudio e texto', 'Passa a conversa para uma pessoa quando precisa'],
    tecnologia: ['IA Claude', 'n8n', 'Supabase', 'WhatsApp'],
  },
  {
    id: 'harmony',
    name: 'Harmony',
    segment: 'Proteção veicular',
    summary:
      'Site com cotação online e sistema de gestão para associação de proteção veicular, da proposta à 2ª via do boleto.',
    entrega: 'Site + CRM completo',
    imagem: img('harmony-crm-sistema-protecao-veicular'),
    link: 'https://harmonyagro.com.br/auth',
    tipos: ['Sistemas e CRM', 'Inteligência artificial'],
    quando: 'Em evolução contínua',
    feito: ['Cotação online passo a passo', 'Acessos diferentes para consultor, gerente e administrador', 'Consultora virtual com IA no site'],
    tecnologia: ['Supabase', 'Integração de cobrança Asaas', 'IA no site'],
  },
  {
    id: 'neurovoz',
    name: 'Neurovoz',
    segment: 'Clínica de fonoaudiologia e terapias',
    summary:
      'Sistema de gestão da clínica e aplicativo ligado a ele, com agenda, equipe e documentos no mesmo lugar. O app Android está em testes e o de iPhone em preparação.',
    entrega: 'Sistema + aplicativo',
    imagem: img('neurovoz-sistema-aplicativo-clinica'),
    link: 'https://crm.neurovoz.com.br',
    tipos: ['Sistemas e CRM', 'Aplicativos'],
    quando: 'Em evolução contínua',
    feito: [
      'Agenda por profissional, com pedido de remarcação pelo aplicativo',
      'Documentos em PDF com assinatura eletrônica e QR Code',
      'Acessos separados para administração, equipe e paciente',
    ],
    tecnologia: ['React Native (Expo)', 'Supabase', 'Android e iPhone'],
  },
  {
    id: 'ebooks-dr-eduardo',
    name: 'E-books Dr. Eduardo Scandovieri',
    segment: 'Publicações digitais de saúde',
    summary:
      'Plataforma para apresentar as publicações digitais do médico, com catálogo, área do cliente e páginas institucionais.',
    entrega: 'Loja de e-books',
    imagem: img('dr-eduardo-loja-de-ebooks'),
    link: 'https://ebook.antum.com.br',
    // Em 26/12/2026 o catalogo respondia "Nao foi possivel carregar os e-books". Publicar depois de corrigir.
    publicar: false,
    tipos: ['Lojas virtuais'],
    quando: '2026',
    feito: ['Catálogo de publicações', 'Área do cliente com login', 'Páginas de termos e privacidade'],
    tecnologia: ['Aplicação web', 'Área do cliente'],
  },
  {
    id: 'coluna-de-acao',
    name: 'Coluna de Ação',
    segment: 'Lançamento de livro',
    summary:
      'Página de pré-lançamento do livro do Dr. Ricardo Miyamoto, com a história da obra, o autor e a confirmação de presença no evento.',
    entrega: 'Landing page de evento',
    imagem: img('coluna-de-acao-landing-page-livro'),
    link: 'https://livrocolunadeacao.antum.com.br',
    tipos: ['Sites'],
    quando: 'Novembro de 2026',
    feito: ['Uma página com um objetivo: confirmar presença', 'História do livro e do autor', 'Data, horário e local em destaque'],
    tecnologia: ['Landing page', 'Layout para celular', 'HTTPS'],
  },
  {
    id: 'b4-digital',
    name: 'B4 Digital',
    segment: 'Agência de marketing',
    summary:
      'Site com o conceito "marketing com pulso", inspirado na linha de batimento que faz parte da logo da agência.',
    entrega: 'Site institucional',
    imagem: img('b4-digital-site-agencia-marketing'),
    link: 'https://b4.antum.com.br',
    tipos: ['Sites'],
    quando: 'Novembro de 2026',
    feito: ['Conceito visual criado a partir da logo', 'Várias páginas: serviços, cases e blog', 'Botão de atendimento no WhatsApp'],
    tecnologia: ['Cloudflare Pages', 'Publicação automática pelo GitHub', 'WhatsApp'],
  },
  {
    id: 'rr-solucoes',
    name: 'RR Soluções',
    segment: 'Climatização e serviços prediais · Joinville/SC',
    summary:
      'Site para empresa de climatização e manutenção, com serviços explicados e orçamento direto pelo WhatsApp.',
    entrega: 'Site institucional',
    imagem: img('rr-solucoes-site-climatizacao-joinville'),
    link: 'https://rrsolucoes.antum.com.br',
    tipos: ['Sites'],
    quando: 'Outubro de 2026',
    feito: ['Páginas de serviços e segmentos', 'Galeria de trabalhos', 'Pedido de orçamento em um toque'],
    tecnologia: ['Layout para celular', 'WhatsApp', 'SEO local'],
  },
  {
    id: 'drivo',
    name: 'Drivo',
    segment: 'Gestão de frotas e rastreamento',
    summary:
      'Sistema para acompanhar veículos no mapa, planejar manutenção, fazer checklists e controlar custos de várias empresas.',
    entrega: 'SaaS multiempresa',
    imagem: img('drivo-saas-gestao-de-frotas-rastreamento'),
    link: 'https://drivo.antum.com.br',
    tipos: ['Sistemas e CRM', 'Inteligência artificial'],
    quando: 'Outubro de 2026',
    feito: ['Mapa da frota, com cada empresa vendo só os seus veículos', 'Manutenção, checklists e vencimento de documentos', 'Assistente de IA que ajuda no cadastro'],
    tecnologia: ['PostgreSQL', 'Rastreamento GPS (Traccar)', 'IA Claude'],
  },
  {
    id: 'auto-mecanica-marcos',
    name: 'Auto Mecânica Marcos',
    segment: 'Oficina mecânica · Jaraguá do Sul/SC',
    summary:
      'Site da oficina com serviços, horários e localização, mais uma área de CRM para a equipe acompanhar os contatos.',
    entrega: 'Site + CRM',
    imagem: img('auto-mecanica-marcos-site-crm-jaragua-do-sul'),
    link: 'https://automecanicamarcos.antum.com.br',
    tipos: ['Sites', 'Sistemas e CRM'],
    quando: 'Outubro de 2026',
    feito: ['Páginas de motor, suspensão e scanner', 'Contato pelo WhatsApp em todas as telas', 'Área interna protegida'],
    tecnologia: ['Node.js', 'Docker', 'WhatsApp'],
  },
  {
    id: 'madcorte',
    name: 'MadCorte',
    segment: 'Móveis sob medida · Jaraguá do Sul/SC',
    summary:
      'Site com simulador de orçamento ligado ao sistema da fábrica, que segue do orçamento ao contrato e à entrega.',
    entrega: 'Site + sistema da fábrica',
    imagem: img('madcorte-site-saas-moveis-sob-medida-jaragua-do-sul'),
    link: 'https://madcorte.antum.com.br',
    tipos: ['Sites', 'Sistemas e CRM'],
    quando: 'Outubro de 2026',
    feito: ['Simulador que envia o pedido direto ao painel', 'Orçamento vira contrato, ordem de produção e entrega', 'Acesso com login para a equipe'],
    tecnologia: ['Supabase', 'Controle de acesso por usuário', 'Docker'],
  },
  {
    id: 'direville',
    name: 'Direville Peças Automotivas',
    segment: 'Peças automotivas',
    summary:
      'Loja de caixas de direção, bombas hidráulicas e eixos, com busca por veículo, peça ou código.',
    entrega: 'Loja virtual',
    imagem: img('direville-loja-pecas-automotivas-joinville'),
    link: 'https://direville.com.br',
    tipos: ['Lojas virtuais'],
    quando: 'Outubro de 2026',
    feito: ['Busca por veículo, peça ou código', 'Categorias por tipo de peça', 'Carrinho e atendimento no WhatsApp'],
    tecnologia: ['Cloudflare Pages', 'Domínio próprio', 'WhatsApp'],
  },
  {
    id: 'jujuba-kids',
    name: 'Jujuba Kids',
    segment: 'Moda infantil',
    summary:
      'Loja de roupas e enxoval para bebês, com venda no varejo e no atacado e guia de medidas para acertar o tamanho.',
    entrega: 'Loja virtual',
    imagem: img('jujuba-kids-loja-moda-infantil'),
    link: 'https://jujubakids.com.br',
    tipos: ['Lojas virtuais'],
    quando: 'Outubro de 2026',
    feito: ['Catálogo com filtros por tamanho', 'Área de atacado para lojistas', 'Guia de medidas e favoritos'],
    tecnologia: ['Cloudflare Pages', 'Publicação automática pelo GitHub', 'Domínio próprio'],
  },
  {
    id: 'zion-confort-line',
    name: 'Zion Confort Line',
    segment: 'Energia solar e conforto · Joinville/SC',
    summary:
      'Site de energia solar com loja, simulador de economia e contato direto com o consultor.',
    entrega: 'Site + loja',
    imagem: img('zion-confort-line-site-energia-solar-joinville'),
    link: 'https://zionconfortline.com.br',
    tipos: ['Sites', 'Lojas virtuais'],
    quando: '2026',
    feito: ['Simulador de economia na conta de luz', 'Loja com carrinho', 'Contato direto pelo WhatsApp'],
    tecnologia: ['Cloudflare', 'Publicação automática pelo GitHub', 'WhatsApp'],
  },
  {
    id: 'citrino-semijoias',
    name: 'Citrino Semijoias',
    segment: 'Joias e acessórios · Jaraguá do Sul/SC',
    summary:
      'Loja virtual com painel próprio: a dona cadastra as peças, controla o estoque e emite certificado de garantia.',
    entrega: 'Loja + painel de gestão',
    imagem: img('citrino-semijoias-loja-virtual'),
    link: 'https://citrinosemijoias.com.br',
    tipos: ['Lojas virtuais', 'Sistemas e CRM', 'Inteligência artificial'],
    quando: 'Setembro de 2026',
    feito: ['Estoque com baixa automática e etiquetas com código de barras', 'Consignação para revendedoras, com cálculo de comissão', 'Atendente de IA no WhatsApp'],
    tecnologia: ['Supabase', 'Pagamento InfinitePay', 'Marina SDR'],
  },
  {
    id: 'grupo-pps',
    name: 'Grupo PPS',
    segment: 'Recursos humanos',
    summary:
      'Portal que aproxima candidatos e empresas, com vagas, consultoria e páginas separadas para cada público.',
    entrega: 'Portal de vagas',
    imagem: img('grupo-pps-site-vagas-rh'),
    link: 'https://francarh.antum.com.br',
    tipos: ['Sites'],
    quando: 'Setembro de 2026',
    feito: ['Páginas para candidatos e para empresas', 'Lista de vagas com filtros', 'Tema claro e escuro'],
    tecnologia: ['Cloudflare Pages', 'Layout para celular'],
  },
  {
    id: 'coisa-e-tal',
    name: 'Coisa e Tal',
    segment: 'Produtos para o lar',
    summary: 'Vitrine de produtos para casa, com categorias, ofertas e compra pelo WhatsApp.',
    entrega: 'Loja pelo WhatsApp',
    imagem: img('coisa-e-tal-loja-produtos-para-o-lar'),
    link: 'https://coisaetal.antum.com.br',
    tipos: ['Lojas virtuais'],
    quando: 'Setembro de 2026',
    feito: ['Produtos por categoria', 'Página de ofertas e de dicas', 'Pedido pelo WhatsApp'],
    tecnologia: ['React', 'TypeScript', 'Tailwind CSS', 'Docker'],
  },
  {
    id: 'yafit',
    name: 'Yafit',
    segment: 'Gestão para salões, barbearias e estética',
    summary:
      'Sistema para salão de beleza com agenda, clientes, vendas, estoque e financeiro. O link abre uma demonstração com dados de exemplo.',
    entrega: 'SaaS em demonstração',
    imagem: img('yafit-saas-gestao-salao-de-beleza'),
    link: 'https://yafit.antum.com.br',
    tipos: ['Sistemas e CRM'],
    quando: 'Setembro de 2026',
    feito: ['Agenda do dia com a situação de cada atendimento', 'Venda no balcão, estoque e contas a pagar', 'Troca entre salões no mesmo sistema'],
    tecnologia: ['React', 'TypeScript', 'Docker'],
  },
  {
    id: 'hagoth',
    name: 'Hagoth',
    segment: 'Criação de posts com IA',
    summary:
      'Você descreve o seu negócio e ele cria a legenda, as hashtags e a arte pronta do post, no estilo do seu ramo. Dá para testar sem cadastro.',
    entrega: 'SaaS de conteúdo',
    imagem: img('hagoth-saas-posts-instagram-ia'),
    link: 'https://hagoth.antum.com.br',
    tipos: ['Sistemas e CRM', 'Inteligência artificial'],
    quando: 'Dezembro de 2026',
    feito: ['Texto e arte criados juntos, a partir do ramo', '10 modelos de arte, que mudam por pedido escrito', 'Logo da marca aplicada no post'],
    tecnologia: ['React', 'Supabase', 'IA Claude', 'Banco de fotos'],
  },
  // --- Guardados: só publicar depois de pronto/aprovado pelo cliente ---
  {
    id: 'donna-pet',
    name: 'Donna Pet',
    segment: 'Veterinária em casa · Jaraguá do Sul/SC',
    summary: 'Site e sistema de atendimento veterinário a domicílio, com agendamento e área do tutor.',
    entrega: 'Site + sistema',
    imagem: img('donna-pet-site-saas-veterinaria'),
    link: 'https://donnapet.antum.com.br',
    publicar: false, // aguardando aprovacao da cliente
    tipos: ['Sites', 'Sistemas e CRM'],
    quando: 'Dezembro de 2026',
    feito: ['Agendamento online', 'Área do tutor'],
    tecnologia: ['Docker'],
  },
  {
    id: 'dra-jordana-franca',
    name: 'Dra. Jordana França',
    segment: 'Medicina',
    summary: 'Site médico com áreas de atuação, conteúdos e pedido de agendamento.',
    entrega: 'Site médico',
    imagem: img('dra-jordana-franca-site-medico'),
    link: 'https://drajordanafranca.antum.com.br',
    publicar: false, // faltam CRM medico, endereco e textos
    tipos: ['Sites'],
    quando: 'Dezembro de 2026',
    feito: ['Páginas de atuação e conteúdos'],
    tecnologia: ['Layout para celular'],
  },
  {
    id: 'ncb-beauty',
    name: 'NCB Beauty',
    segment: 'Estúdio de beleza',
    summary: 'Site de estúdio de beleza com serviços e agendamento.',
    entrega: 'Site + agenda',
    imagem: img('ncb-beauty-site-studio-de-beleza'),
    link: 'https://ncb.antum.com.br',
    publicar: false, // fotos e avaliacoes de exemplo ainda no site
    tipos: ['Sites'],
    quando: 'Outubro de 2026',
    feito: ['Serviços e agendamento'],
    tecnologia: ['Layout para celular'],
  },
];

export const PORTFOLIO_ANTUM: PortfolioProject[] = ITENS.map((i) => ({
  id: i.id,
  name: i.name,
  segment: i.segment,
  summary: i.summary,
  resultMetric: i.entrega,
  imageUrl: i.imagem,
  liveUrl: i.link,
  featured: Boolean(i.featured),
  published: i.publicar !== false,
}));

export const DETALHES_PORTFOLIO: Record<string, DetalheProjeto> = Object.fromEntries(
  ITENS.map(({ id, tipos, quando, feito, tecnologia }) => [id, { tipos, quando, feito, tecnologia }]),
);

export const TIPOS_PROJETO: TipoProjeto[] = [
  'Sites',
  'Lojas virtuais',
  'Sistemas e CRM',
  'Aplicativos',
  'Inteligência artificial',
];
