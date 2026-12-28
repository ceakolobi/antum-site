import { SERVICOS } from './data/servicos';
import { PORTFOLIO_ANTUM } from './data/portfolio';
import { MODELOS } from './data/modelos';
import { SISTEMAS, caminhoSistema, sistemaPorUrl } from './data/sistemas';
import { articlesData as articles } from '../data/articles';

/** Endereços do site. Usado pelo navegador e pelo servidor (título e foto de cada link). */
export type PaginaPublica =
  | 'home'
  | 'produtos'
  | 'sistemas'
  | 'sistema'
  | 'servico'
  | 'portfolio'
  | 'projeto'
  | 'sobre'
  | 'contato'
  | 'modelos'
  | 'outra'
  | 'nao-encontrada';

export interface Rota {
  pagina: PaginaPublica;
  /** Serviço (productSlug) ou id do projeto. */
  slug?: string;
}

export const CAMINHOS = {
  home: '/',
  sistemas: '/rpa-saas-crm',
  produtos: '/servicos',
  modelos: '/modelos',
  portfolio: '/portfolio',
  sobre: '/sobre',
  contato: '/contato',
} as const;
export const CAMINHO_CLIENTE = '/area-do-cliente';
export const CAMINHO_ADMIN = '/admin';
export const CAMINHO_PLANOS = '/planos';

/** Páginas do sistema (cadastro, planos, área do cliente, painel, artigos): título, descrição e se fica fora do Google. */
const OUTRAS: Record<string, [string, string, boolean]> = {
  '/planos': ['Planos e preços | Antum', 'Veja os planos da Antum, o valor de cada um e contrate pelo site.', false],
  '/como-funciona': ['Como funciona | Antum', 'Do primeiro contato ao site no ar, passo a passo.', false],
  '/conteudo': ['Artigos sobre IA e automação | Antum', 'Textos simples sobre inteligência artificial, robôs de software e atendimento.', false],
  '/lab': ['Antum Lab | Testes e protótipos', 'O que a Antum está testando em inteligência artificial e automação.', false],
  '/termos': ['Termos de Uso | Antum', 'Termos de uso do site e dos serviços da Antum.', false],
  '/privacidade': ['Política de Privacidade | Antum', 'Como a Antum usa e protege os seus dados, conforme a LGPD.', false],
  '/cadastro': ['Cadastro | Antum', 'Contrate um plano da Antum.', true],
  [CAMINHO_CLIENTE]: ['Área do Cliente | Antum', 'Boletos, contratos e o andamento do seu projeto.', true],
  [CAMINHO_ADMIN]: ['Painel | Antum', 'Acesso da equipe Antum.', true],
};
const COM_SUBPAGINAS = ['/planos', '/cadastro', CAMINHO_CLIENTE];

/** Endereços do site antigo que mudaram. O servidor manda para o novo com 301 (o Google acompanha). */
export const REDIRECIONAR: Record<string, string> = {
  '/solucoes': '/servicos',
  '/sistemas': '/rpa-saas-crm',
  '/sistemas/marina-sdr': '/marina-sdr',
  '/rpa': '/rpa-saas-crm',
  '/saas': '/rpa-saas-crm',
  '/crm': '/rpa-saas-crm',
  '/clientes': '/portfolio',
  '/portfolio/marina-sdr': '/portfolio/marina-sdr-produto',
  '/portfolio/nefi': '/portfolio/nexus-rpa',
  '/portfolio/sites-ia': '/servicos/sites-e-landing-pages',
  '/portfolio/antum-custom': '/servicos/sistema-sob-medida',
  '/portfolio/custom-saas': '/servicos/sistema-sob-medida',
  '/portfolio/kate': '/servicos/sistema-sob-medida',
  '/portfolio/antum-flow': '/servicos/automacoes-com-ia',
  '/portfolio/sync-bridge': '/servicos/automacoes-com-ia',
};

export const caminhoServico = (productSlug: string) => {
  const s = SERVICOS.find((x) => x.productSlug === productSlug);
  return s ? `/servicos/${s.url}` : CAMINHOS.produtos;
};
export const caminhoProjeto = (id: string) => `/portfolio/${encodeURIComponent(id)}`;

const limpar = (caminho: string) => caminho.replace(/\/+$/, '') || '/';

export function lerRota(caminhoBruto: string): Rota {
  const limpo = limpar(caminhoBruto);
  const caminho = REDIRECIONAR[limpo] ?? limpo;
  const fixa = (Object.keys(CAMINHOS) as Array<keyof typeof CAMINHOS>).find((k) => CAMINHOS[k] === caminho);
  if (fixa) return { pagina: fixa };

  const [, base, item, resto] = caminho.split('/');
  if (item && !resto) {
    if (base === 'servicos') {
      const s = SERVICOS.find((x) => x.url === item);
      if (s) return { pagina: 'servico', slug: s.productSlug };
    }
    if (base === 'sistemas' && sistemaPorUrl(item)) return { pagina: 'sistema', slug: item };
    if (base === 'portfolio') {
      try {
        return { pagina: 'projeto', slug: decodeURIComponent(item) };
      } catch {
        /* endereço malformado */
      }
    }
  }
  if (OUTRAS[caminho] || COM_SUBPAGINAS.some((c) => caminho.startsWith(`${c}/`))) return { pagina: 'outra' };
  if (base === 'conteudo' && item && !resto && articles.some((a) => a.slug === item)) return { pagina: 'outra' };
  return { pagina: 'nao-encontrada' };
}

export interface MetaPagina {
  titulo: string;
  descricao: string;
  imagem: string;
  /** Fora do Google: áreas fechadas e páginas inexistentes. */
  oculta: boolean;
  status: 200 | 404;
}

const IMAGEM_PADRAO = SERVICOS[0].imagem;
const FIXAS: Partial<Record<PaginaPublica, [string, string]>> = {
  home: [
    'Antum | RPA, SaaS, CRM, sites e automação com IA',
    'Antum Tecnologia em Jaraguá do Sul/SC. Robôs de software (RPA), sistemas SaaS, CRM, aplicativos, sites e a atendente de WhatsApp Marina SDR.',
  ],
  sistemas: [
    'RPA, SaaS e CRM para empresas | Antum',
    'Robôs de software que fazem o trabalho repetido, sistemas sob medida, CRM de vendas e aplicativos. Veja exemplos e descubra qual é o seu caso.',
  ],
  produtos: [
    'Serviços | Antum',
    'Robôs de software, sistemas sob medida, CRM, aplicativos, atendente de IA, sites e automações. Veja o que é cada um, como funciona e um exemplo do dia a dia.',
  ],
  portfolio: ['Portfólio | Antum', 'Sites, lojas, sistemas e inteligência artificial que a Antum já fez, do mais atual ao mais antigo.'],
  sobre: ['Sobre a Antum | Jaraguá do Sul/SC', 'Tecnologia que o dono da empresa entende. Conheça a Antum, de Jaraguá do Sul, Santa Catarina.'],
  contato: ['Fale com a Antum', 'Conte o problema com as suas palavras. A Antum diz se dá para resolver e por onde começar.'],
  modelos: ['Modelos de site para escolher | Antum', 'Escolha um modelo de site com movimento e a Antum deixa com a sua logo, as suas cores e as suas fotos.'],
};

export function metaDaRota(caminho: string): MetaPagina {
  const rota = lerRota(caminho);
  const monta = (titulo: string, descricao: string, imagem = IMAGEM_PADRAO): MetaPagina => ({
    titulo,
    descricao,
    imagem,
    oculta: false,
    status: 200,
  });
  const inexistente: MetaPagina = {
    ...monta('Página não encontrada | Antum', 'Este endereço não existe no site da Antum.'),
    oculta: true,
    status: 404,
  };

  if (rota.pagina === 'outra') {
    const limpo = limpar(caminho);
    const artigo = articles.find((a) => limpo === `/conteudo/${a.slug}`);
    if (artigo) return monta(`${artigo.title} | Antum`, artigo.excerpt, artigo.imagem?.src);
    const base = OUTRAS[limpo] ?? OUTRAS[COM_SUBPAGINAS.find((c) => limpo.startsWith(`${c}/`))!];
    return { ...monta(base[0], base[1]), oculta: base[2] };
  }
  if (rota.pagina === 'modelos') return monta(FIXAS.modelos![0], FIXAS.modelos![1], MODELOS[0].imagem);
  if (rota.pagina === 'sistema') {
    const s = sistemaPorUrl(rota.slug!)!;
    return monta(`${s.nome}: ${s.tipo} | Antum`, s.descricaoGoogle, s.imagem);
  }
  if (rota.pagina === 'servico') {
    const s = SERVICOS.find((x) => x.productSlug === rota.slug);
    return s ? monta(`${s.aba} | Antum`, `${s.gancho} ${s.resumo}`, s.imagem) : inexistente;
  }
  if (rota.pagina === 'projeto') {
    const p = PORTFOLIO_ANTUM.find((x) => x.id === rota.slug);
    return p?.published ? monta(`${p.name} | Portfólio Antum`, p.summary, p.imageUrl) : inexistente;
  }
  const fixa = FIXAS[rota.pagina];
  return fixa ? monta(fixa[0], fixa[1]) : inexistente;
}

export const enderecosPublicos = () => [
  ...Object.values(CAMINHOS),
  '/marina-sdr',
  ...Object.keys(OUTRAS).filter((c) => !OUTRAS[c][2]),
  ...articles.map((a) => `/conteudo/${a.slug}`),
  ...SISTEMAS.filter((s) => !s.paginaPropria).map(caminhoSistema),
  ...SERVICOS.map((s) => `/servicos/${s.url}`),
  ...PORTFOLIO_ANTUM.filter((p) => p.published).map((p) => caminhoProjeto(p.id)),
];
