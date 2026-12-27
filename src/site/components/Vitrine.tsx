import React from 'react';
import { ArrowRight, Check, ChevronDown, ExternalLink, MessageSquare } from 'lucide-react';
import type { PortfolioProject, Product } from '../types';
import { SERVICOS, servicoPorSlug } from '../data/servicos';
import { DETALHES_PORTFOLIO } from '../data/portfolio';
import { caminhoSistema, sistemaDoProjeto } from '../data/sistemas';
import { CAMINHOS, caminhoProjeto, caminhoServico } from '../rotas';
import { ANTUM_DEFAULT_WHATSAPP, buildWhatsAppUrl, sanitizeExternalUrl } from '../utils/br';
import { ImageWithFallback } from './ImageWithFallback';
import { LinkInterno } from './LinkInterno';
import { ServiceBanner } from './ServiceBanner';

const AREA = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const TITULO = 'text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white';
const TEXTO = 'text-slate-600 dark:text-slate-300 leading-relaxed';
const CARTAO =
  'group flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-[#1D4ED8] dark:hover:border-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] transition-colors';
const PRIMARIO =
  'inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer';
const SECUNDARIO =
  'inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors';

const Migalha: React.FC<{ para: string; nome: string; atual: string }> = ({ para, nome, atual }) => (
  <nav aria-label="Você está em" className={`${AREA} py-3 text-xs text-slate-600 dark:text-slate-400`}>
    <LinkInterno para={para} className="hover:underline">
      {nome}
    </LinkInterno>
    <span aria-hidden="true"> / </span>
    <span aria-current="page" className="text-slate-900 dark:text-slate-100">{atual}</span>
  </nav>
);

/** Cartão com foto de um serviço. O cartão inteiro é o link. */
export const CartaoServico: React.FC<{ product: Product; largo?: boolean }> = ({ product, largo }) => {
  const servico = servicoPorSlug(product.slug);
  return (
    <LinkInterno para={caminhoServico(product.slug)} className={`${CARTAO} ${largo ? 'md:col-span-2 lg:col-span-3 lg:flex-row' : ''}`}>
      {servico && (
        <div className={`aspect-[16/9] bg-slate-100 dark:bg-slate-800 overflow-hidden ${largo ? 'lg:w-1/2 lg:aspect-[2/1] shrink-0' : ''}`}>
          <ImageWithFallback src={servico.imagem} alt={servico.alt} className="w-full h-full object-cover object-[82%_center]" />
        </div>
      )}
      <div className={`p-6 flex-1 flex flex-col ${largo ? 'lg:p-10 lg:justify-center' : ''}`}>
        <div className="flex items-baseline justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span>{product.name}</span>
          <span className="font-mono font-semibold text-slate-900 dark:text-white whitespace-nowrap">{product.priceLabel}</span>
        </div>
        <h3 className={`mt-2 font-bold text-slate-950 dark:text-white ${largo ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>{servico?.gancho || product.name}</h3>
        <p className={`mt-2 mb-5 text-sm ${TEXTO}`}>{product.description}</p>
        <span className={`${largo ? '' : 'mt-auto'} inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-blue-400 group-hover:underline`}>
          Entender como funciona <ArrowRight className="w-4 h-4" />
        </span>
      </div>
    </LinkInterno>
  );
};

/** Cartão com o print real de um projeto. */
export const CartaoProjeto: React.FC<{ projeto: PortfolioProject; largo?: boolean }> = ({ projeto, largo }) => (
  <LinkInterno para={caminhoProjeto(projeto.id)} className={`${CARTAO} ${largo ? 'md:flex-row' : ''}`}>
    <div className={`aspect-[1280/600] bg-slate-100 dark:bg-slate-800 overflow-hidden ${largo ? 'md:w-3/5 shrink-0' : ''}`}>
      <ImageWithFallback
        src={projeto.imageUrl}
        alt={`Página inicial do projeto ${projeto.name}, ${projeto.segment}, feito pela Antum`}
        fallbackTitle={projeto.name}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <div className="text-xs text-slate-600 dark:text-slate-400">{projeto.segment}</div>
      <h3 className="mt-1.5 text-lg font-bold text-slate-950 dark:text-white">{projeto.name}</h3>
      {DETALHES_PORTFOLIO[projeto.id] && (
        <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{DETALHES_PORTFOLIO[projeto.id].quando}</div>
      )}
      <p className={`mt-2 mb-5 text-sm ${TEXTO}`}>{projeto.summary}</p>
      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">{projeto.resultMetric}</span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 shrink-0 group-hover:underline">
          Conhecer <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  </LinkInterno>
);

const Itens: React.FC<{ itens: string[] }> = ({ itens }) => (
  <ul className="mt-4 space-y-3">
    {itens.map((i) => (
      <li key={i} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
        <Check className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 shrink-0 mt-1" />
        <span>{i}</span>
      </li>
    ))}
  </ul>
);

/** Página própria de um serviço. */
export const PaginaServico: React.FC<{
  product: Product;
  products: Product[];
  portfolio: PortfolioProject[];
  onContratar: (p: Product) => void;
}> = ({ product, products, portfolio, onContratar }) => {
  const servico = servicoPorSlug(product.slug) ?? SERVICOS[0];
  const exemplos = portfolio.filter((p) => servico.projetos.includes(p.id));
  const outros = products.filter((p) => p.slug !== product.slug && servicoPorSlug(p.slug));
  const acao = product.autoAsaas ? 'Quero testar por 7 dias' : 'Pedir uma proposta';

  return (
    <article>
      <Migalha para={CAMINHOS.produtos} nome="Serviços" atual={servico.aba} />
      <div className="max-w-[1990px] mx-auto">
        <ServiceBanner servico={servico} titulo="h1" prioridade />
      </div>

      <section className="py-14 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className={`${AREA} grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16`}>
          <div>
            <h2 className={TITULO}>O que é</h2>
            <p className={`mt-4 text-base sm:text-lg ${TEXTO}`}>{servico.oQueE}</p>
            <p className="mt-6 p-5 text-slate-700 dark:text-slate-200 bg-blue-50 dark:bg-slate-800 rounded-lg leading-relaxed">
              <strong className="font-semibold">Na prática: </strong>
              {servico.exemplo}
            </p>
          </div>
          <div>
            <h2 className={TITULO}>Como funciona</h2>
            <ol className="mt-5 space-y-5">
              {servico.passos.map((passo, i) => (
                <li key={passo} className="flex gap-4 text-slate-700 dark:text-slate-300">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[#1D4ED8] text-white text-sm font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed">{passo}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 border-b border-slate-200 dark:border-slate-800">
        <div className={`${AREA} grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16`}>
          <div>
            <h2 className={TITULO}>O que você recebe</h2>
            <Itens itens={product.benefits} />
            <p className="mt-6 font-mono text-xl font-bold text-slate-950 dark:text-white">{product.priceLabel}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => onContratar(product)} className={PRIMARIO}>
                {acao}
              </button>
            </div>
          </div>
          <div>
            <h2 className={TITULO}>Dúvidas comuns</h2>
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
              {servico.duvidas.map((d, i) => (
                <details key={d.pergunta} open={i === 0} className="group/d">
                  <summary className="flex items-center justify-between gap-4 p-5 font-semibold text-slate-900 dark:text-white cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    {d.pergunta}
                    <ChevronDown className="w-4 h-4 shrink-0 text-slate-500 transition-transform group-open/d:rotate-180" />
                  </summary>
                  <p className={`px-5 pb-5 text-sm ${TEXTO}`}>{d.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {exemplos.length > 0 && (
        <section className="py-14 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className={AREA}>
            <h2 className={TITULO}>Veja funcionando</h2>
            <div
              className={`mt-8 grid grid-cols-1 gap-6 ${
                exemplos.length === 1 ? '' : exemplos.length % 3 === 0 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {exemplos.map((p) => (
                <CartaoProjeto key={p.id} projeto={p} largo={exemplos.length === 1} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 lg:py-20">
        <div className={AREA}>
          <h2 className={TITULO}>Conheça também</h2>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {outros.map((p) => {
              const s = servicoPorSlug(p.slug)!;
              return (
                <LinkInterno key={p.id} para={caminhoServico(p.slug)} className={CARTAO}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <ImageWithFallback src={s.imagem} alt="" fallbackTitle={s.aba} className="w-full h-full object-cover object-[82%_center]" />
                  </div>
                  <span className="p-4 text-sm font-semibold text-slate-950 dark:text-white group-hover:underline">{s.aba}</span>
                </LinkInterno>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
};

/** Página própria de um projeto do portfólio. */
export const PaginaProjeto: React.FC<{ projeto: PortfolioProject; portfolio: PortfolioProject[] }> = ({ projeto, portfolio }) => {
  const d = DETALHES_PORTFOLIO[projeto.id];
  const servicos = SERVICOS.filter((s) => s.projetos.includes(projeto.id));
  const sistema = sistemaDoProjeto(projeto.id);
  const posicao = portfolio.findIndex((p) => p.id === projeto.id);
  const proximos = [1, 2, 3]
    .map((n) => portfolio[(posicao + n) % portfolio.length])
    .filter((p, i, lista) => p && p.id !== projeto.id && lista.indexOf(p) === i);

  return (
    <article>
      <Migalha para={CAMINHOS.portfolio} nome="Portfólio" atual={projeto.name} />
      <section className="pb-14 lg:pb-20 pt-4">
        <div className={`${AREA} grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}>
          <div className="lg:col-span-5">
            <p className="text-sm text-slate-600 dark:text-slate-400">{projeto.segment}</p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white">{projeto.name}</h1>
            <p className={`mt-4 text-base sm:text-lg ${TEXTO}`}>{projeto.summary}</p>
            <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {projeto.resultMetric}
              {d && ` · ${d.quando}`}
            </p>
            {sistema && (
              <p className="mt-4">
                <a href={caminhoSistema(sistema)} className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline">
                  Ver tudo o que o {sistema.nome} faz <ArrowRight className="w-4 h-4" />
                </a>
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {projeto.liveUrl ? (
                <a href={sanitizeExternalUrl(projeto.liveUrl)} target="_blank" rel="noopener noreferrer" className={PRIMARIO}>
                  Abrir o projeto <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <span className="text-sm text-slate-600 dark:text-slate-400">Acesso fechado por enquanto</span>
              )}
              <a
                href={buildWhatsAppUrl(ANTUM_DEFAULT_WHATSAPP, `Olá! Vi o projeto ${projeto.name} no site da Antum e quero algo parecido.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={SECUNDARIO}
              >
                <MessageSquare className="w-4 h-4" /> Quero algo parecido
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 aspect-[1280/600] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
            <ImageWithFallback
              src={projeto.imageUrl}
              alt={`Página inicial do projeto ${projeto.name}, ${projeto.segment}, feito pela Antum`}
              fallbackTitle={projeto.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {d && (
        <section className="py-14 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
          <div className={`${AREA} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10`}>
            <div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">O que foi feito</h2>
              <Itens itens={d.feito} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">Com qual tecnologia</h2>
              <Itens itens={d.tecnologia} />
            </div>
            {servicos.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white">Serviço usado</h2>
                <ul className="mt-4 space-y-3">
                  {servicos.map((s) => (
                    <li key={s.productSlug}>
                      <LinkInterno
                        para={caminhoServico(s.productSlug)}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline"
                      >
                        {s.aba} <ArrowRight className="w-4 h-4" />
                      </LinkInterno>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {proximos.length > 0 && (
        <section className="py-14 lg:py-20">
          <div className={AREA}>
            <h2 className={TITULO}>Outros projetos</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {proximos.map((p) => (
                <CartaoProjeto key={p.id} projeto={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};

export const PaginaNaoEncontrada: React.FC = () => (
  <section className="py-24">
    <div className="max-w-2xl mx-auto px-4 text-center">
      <h1 className={TITULO}>Esta página não existe</h1>
      <p className={`mt-3 ${TEXTO}`}>O endereço pode ter mudado ou sido digitado errado.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <LinkInterno para={CAMINHOS.home} className={PRIMARIO}>
          Ir para o início
        </LinkInterno>
        <LinkInterno para={CAMINHOS.produtos} className={SECUNDARIO}>
          Ver os serviços
        </LinkInterno>
      </div>
    </div>
  </section>
);
