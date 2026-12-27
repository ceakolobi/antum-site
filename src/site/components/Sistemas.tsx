import React from 'react';
import { ArrowRight, Check, ChevronDown, ExternalLink, MessageSquare, ShieldCheck, Truck } from 'lucide-react';
import { SISTEMAS, caminhoSistema, type Sistema } from '../data/sistemas';
import { CAMINHOS } from '../rotas';
import { ANTUM_DEFAULT_WHATSAPP, buildWhatsAppUrl } from '../utils/br';
import { ImageWithFallback } from './ImageWithFallback';
import { LinkInterno } from './LinkInterno';

const S = 'automacao-servicos-de-automacao-e-tecnologia-no-brasil';
const AREA = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const TITULO = 'text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white';
const TEXTO = 'text-slate-600 dark:text-slate-300 leading-relaxed';
const BOTAO = 'inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition cursor-pointer';

/** Logo de cada sistema, igual à usada dentro dele. */
export const LogoSistema: React.FC<{ id: string; grande?: boolean }> = ({ id, grande }) => {
  const icone = grande ? 'w-12 h-12 lg:w-14 lg:h-14' : 'w-9 h-9';
  const nome = `font-display font-extrabold tracking-tight ${grande ? 'text-3xl lg:text-4xl' : 'text-xl'}`;
  if (id === 'nexus-rpa') {
    return (
      <img
        src={`/imagens/logos/antum-nexus-rpa-logo-${S}.svg`}
        alt="NEXUS RPA"
        width={1020}
        height={250}
        className={`w-auto brightness-150 ${grande ? 'h-14 lg:h-[72px]' : 'h-10'}`}
      />
    );
  }
  const Linha = ({ children }: { children: React.ReactNode }) => <span className="inline-flex items-center gap-3">{children}</span>;
  if (id === 'marina-sdr') return <span className={nome}>Marina <span className="text-violet-400">SDR</span></span>;
  if (id === 'drlhealth')
    return <Linha><img src={`/imagens/logos/antum-drlhealth-logo-${S}.svg`} alt="" className={icone} /><span className={nome}>DrLHealth</span></Linha>;
  if (id === 'hagoth')
    return <Linha><img src={`/imagens/logos/antum-hagoth-logo-${S}.png`} alt="" className={`${icone} rounded-xl`} /><span className={nome}>Hag<span className="text-fuchsia-400">oth</span></span></Linha>;
  if (id === 'drivo')
    return (
      <Linha>
        <span className={`${icone} rounded-xl bg-blue-600 text-white flex items-center justify-center`}><Truck className="w-1/2 h-1/2" /></span>
        <span className={nome}>Drivo</span>
      </Linha>
    );
  return <span className={nome}>{SISTEMAS.find((s) => s.id === id)?.nome}</span>;
};

const zap = (s: Sistema) => buildWhatsAppUrl(ANTUM_DEFAULT_WHATSAPP, `Olá! Vi o ${s.nome} no site da Antum e quero uma demonstração.`);

/** Banner 1990x600 de um sistema, com a logo dele. */
export const BannerSistema: React.FC<{ sistema: Sistema; titulo?: 'h1' | 'p'; prioridade?: boolean; naPagina?: boolean }> = ({
  sistema: s,
  titulo: Titulo = 'p',
  prioridade,
  naPagina,
}) => (
  <div className="relative w-full h-full bg-[#0B1120] text-white overflow-hidden lg:h-[clamp(440px,31vw,600px)]">
    <img
      src={s.imagem}
      alt={s.alt}
      width={1990}
      height={600}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
      className="block w-full h-52 object-cover sm:h-72 object-[78%_center] lg:absolute lg:inset-0 lg:h-full lg:object-right"
    />
    <div className="relative lg:absolute lg:inset-0 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-0">
        <div className="lg:max-w-[48%]">
          <LogoSistema id={s.id} grande />
          <Titulo className="mt-5 font-display text-2xl lg:text-4xl font-bold tracking-tight leading-[1.15]" style={{ textWrap: 'balance' }}>
            {s.gancho}
          </Titulo>
          <p className="mt-3 text-sm lg:text-base text-slate-200 leading-relaxed">{s.resumo}</p>
          <p className="mt-3 text-xs font-semibold text-slate-300">{s.situacao}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {naPagina ? (
              <a href={zap(s)} target="_blank" rel="noopener noreferrer" className={`${BOTAO} text-white hover:brightness-110`} style={{ backgroundColor: s.cor }}>
                <MessageSquare className="w-4 h-4" /> Quero uma demonstração
              </a>
            ) : (
              <LinkSistema sistema={s} className={`${BOTAO} text-white hover:brightness-110`} style={{ backgroundColor: s.cor }}>
                Conhecer {s.nome} <ArrowRight className="w-4 h-4" />
              </LinkSistema>
            )}
            <a href={s.link} target="_blank" rel="noopener noreferrer" className={`${BOTAO} text-white bg-white/10 hover:bg-white/20 border border-white/40`}>
              {s.textoLink} <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** A Marina tem página própria fora do aplicativo, por isso abre com link comum. */
const LinkSistema: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { sistema: Sistema }> = ({ sistema, children, ...resto }) =>
  sistema.paginaPropria ? (
    <a {...resto} href={sistema.paginaPropria}>{children}</a>
  ) : (
    <LinkInterno {...resto} para={caminhoSistema(sistema)}>{children}</LinkInterno>
  );

/** Lista dos sistemas da Antum, com logo e foto. */
export const GradeSistemas: React.FC<{ menos?: string }> = ({ menos }) => {
  const lista = SISTEMAS.filter((s) => s.id !== menos);
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${lista.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-3'}`}>
      {lista.map((s) => (
        <LinkSistema
          key={s.id}
          sistema={s}
          className="group relative flex flex-col justify-end min-h-60 rounded-xl overflow-hidden bg-[#0B1120] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <ImageWithFallback src={s.imagem} alt="" fallbackTitle={s.nome} className="absolute inset-0 w-full h-full object-cover object-[82%_center] opacity-90 transition-opacity group-hover:opacity-100" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0B1120] from-25% via-[#0B1120]/60 via-55% to-transparent" aria-hidden="true" />
          <span className="relative p-5">
            <LogoSistema id={s.id} />
            <span className="mt-2 flex items-center justify-between gap-2 text-sm text-slate-200 group-hover:underline">
              {s.tipo} <ArrowRight className="w-4 h-4 shrink-0" />
            </span>
          </span>
        </LinkSistema>
      ))}
    </div>
  );
};

/** Página de venda de um sistema. */
export const PaginaSistema: React.FC<{ sistema: Sistema }> = ({ sistema: s }) => {
  const sanfona = s.funcoes.some((f) => f.itens);
  const quadradas = s.id === 'hagoth';
  return (
    <article>
      <div className="max-w-[1990px] mx-auto">
        <BannerSistema sistema={s} titulo="h1" prioridade naPagina />
      </div>

      <section className="py-14 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className={AREA}>
          <h2 className={TITULO}>Para quem é</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {s.paraQuem.map(([nome, texto]) => (
              <div key={nome} className="pt-5 border-t-2" style={{ borderColor: s.cor }}>
                <h3 className="text-lg font-bold text-slate-950 dark:text-white">{nome}</h3>
                <p className={`mt-2 ${TEXTO}`}>{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 border-b border-slate-200 dark:border-slate-800">
        <div className={AREA}>
          <h2 className={TITULO}>Acontece aí também?</h2>
          <div className={s.foto ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center' : ''}>
          {s.foto && (
            <div className="mt-8 lg:col-span-4 aspect-[4/3] lg:aspect-[4/5] rounded-xl overflow-hidden">
              <ImageWithFallback src={s.foto.imagem} alt={s.foto.alt} fallbackTitle={s.nome} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="mt-8 lg:col-span-8 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {s.dores.map(([dor, solucao]) => (
              <div key={dor} className="py-5 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-10">
                <p className="text-lg text-slate-600 dark:text-slate-400">{dor}</p>
                <p className="flex gap-3 text-lg font-semibold text-slate-950 dark:text-white">
                  <Check className="w-5 h-5 mt-1 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /> {solucao}
                </p>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section id="funcoes" className="py-14 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className={AREA}>
          <h2 className={TITULO}>{s.tituloFuncoes}</h2>
          {sanfona ? (
            <>
              <p className={`mt-3 ${TEXTO}`}>Clique em um assunto para ver o que ele faz.</p>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                {s.funcoes.map((f, i) => (
                  <details key={f.nome} open={i < 2} className="group/f rounded-xl border border-slate-200 dark:border-slate-700">
                    <summary className="flex items-center justify-between gap-4 p-5 font-bold text-slate-950 dark:text-white cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      {f.nome}
                      <ChevronDown className="w-5 h-5 shrink-0 text-slate-500 transition-transform group-open/f:rotate-180" />
                    </summary>
                    <ul className="px-5 pb-5 space-y-2.5">
                      {f.itens?.map((it) => (
                        <li key={it} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /> {it}
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </>
          ) : (
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
              {s.funcoes.map((f) => (
                <div key={f.nome}>
                  <dt className="font-bold text-lg text-slate-950 dark:text-white">{f.nome}</dt>
                  <dd className={`mt-1.5 ${TEXTO}`}>{f.texto}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {s.telas && (
        <section className="py-14 lg:py-20 border-b border-slate-200 dark:border-slate-800">
          <div className={AREA}>
            <h2 className={TITULO}>Veja por dentro</h2>
            <p className={`mt-3 ${TEXTO}`}>{s.telas.aviso}</p>
            <div className={`mt-8 grid grid-cols-1 gap-6 ${quadradas ? 'sm:grid-cols-3' : 'lg:grid-cols-2'}`}>
              {s.telas.itens.map((t, i) => (
                <figure key={t.imagem} className={!quadradas && i === 0 && s.telas!.itens.length % 2 ? 'lg:col-span-2' : ''}>
                  <ImageWithFallback
                    src={t.imagem}
                    alt={`${s.nome}: ${t.legenda}`}
                    fallbackTitle={t.legenda}
                    className={`w-full h-auto rounded-xl border border-slate-200 dark:border-slate-700 ${quadradas ? 'aspect-[4/5] object-cover' : ''}`}
                  />
                  <figcaption className="mt-3 text-sm text-slate-600 dark:text-slate-400">{t.legenda}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 lg:py-20 bg-[#0B1120] text-white">
        <div className={`${AREA} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">Como funciona</h2>
            <ol className="mt-8 space-y-6">
              {s.passos.map(([nome, texto], i) => (
                <li key={nome} className="flex gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-full font-bold flex items-center justify-center" style={{ backgroundColor: s.cor }}>{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold">{nome}</h3>
                    <p className="mt-1 text-slate-300 leading-relaxed">{texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5 lg:pl-8 lg:border-l border-slate-700">
            <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight">
              <ShieldCheck className="w-6 h-6 text-emerald-400" aria-hidden="true" /> Seus dados
            </h2>
            <ul className="mt-6 space-y-4">
              {s.seguranca.map((x) => (
                <li key={x} className="flex gap-3 text-slate-200">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className={`${AREA} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14`}>
          <div className="lg:col-span-5">
            <h2 className={TITULO}>Quanto custa</h2>
            <p className="mt-5 text-xl font-bold text-slate-950 dark:text-white">{s.preco.valor}</p>
            <p className={`mt-2 ${TEXTO}`}>{s.preco.texto}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={zap(s)} target="_blank" rel="noopener noreferrer" className={`${BOTAO} text-white hover:brightness-110`} style={{ backgroundColor: s.cor }}>
                <MessageSquare className="w-4 h-4" /> Quero uma demonstração
              </a>
              <LinkInterno para={CAMINHOS.contato} className={`${BOTAO} text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700`}>
                Prefiro deixar meu contato
              </LinkInterno>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className={TITULO}>Dúvidas comuns</h2>
            <div className="mt-5 divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl">
              {s.duvidas.map(([p, r], i) => (
                <details key={p} open={i === 0} className="group/d">
                  <summary className="flex items-center justify-between gap-4 p-5 font-semibold text-slate-900 dark:text-white cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    {p}
                    <ChevronDown className="w-4 h-4 shrink-0 text-slate-500 transition-transform group-open/d:rotate-180" />
                  </summary>
                  <p className={`px-5 pb-5 text-sm ${TEXTO}`}>{r}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className={AREA}>
          <h2 className={TITULO}>Outros sistemas da Antum</h2>
          <div className="mt-8"><GradeSistemas menos={s.id} /></div>
        </div>
      </section>
    </article>
  );
};
