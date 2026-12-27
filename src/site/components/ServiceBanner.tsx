import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, MessageSquare, Pause, Play } from 'lucide-react';
import type { ServicoBanner } from '../data/servicos';
import { SISTEMAS } from '../data/sistemas';
import { BannerSistema } from './Sistemas';
import { LinkInterno } from './LinkInterno';
import { ANTUM_DEFAULT_WHATSAPP, buildWhatsAppUrl } from '../utils/br';

const TEMPO_MS = 7000;

/** Banner 1990x600 de um serviço. No celular o texto fica abaixo da foto. */
export const ServiceBanner: React.FC<{
  servico: ServicoBanner;
  titulo?: 'h1' | 'h2' | 'p';
  prioridade?: boolean;
  onSaibaMais?: () => void;
}> = ({ servico, titulo: Titulo = 'h2', prioridade = false, onSaibaMais }) => (
  <div className="relative w-full bg-[#0B1120] text-white overflow-hidden lg:h-[clamp(400px,30.15vw,600px)]">
    <img
      src={servico.imagem}
      alt={servico.alt}
      width={1990}
      height={600}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
      className="block w-full h-52 object-cover sm:h-72 object-[78%_center] lg:absolute lg:inset-0 lg:h-full lg:object-right"
    />
    <div className="relative lg:absolute lg:inset-0 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-0">
        <div className="lg:max-w-[46%]">
          <p className="text-xs font-semibold text-blue-300">{servico.aba}</p>
          <Titulo
            className="mt-2 font-display text-2xl lg:text-4xl font-bold tracking-tight leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            {servico.gancho}
          </Titulo>
          <p className="mt-3 text-sm lg:text-base text-slate-200 leading-relaxed">{servico.resumo}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {onSaibaMais && (
              <button
                type="button"
                onClick={onSaibaMais}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-lg transition-colors cursor-pointer"
              >
                Entender como funciona
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <a
              href={buildWhatsAppUrl(
                ANTUM_DEFAULT_WHATSAPP,
                `Olá! Vi o site da Antum e quero saber mais sobre ${servico.aba}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/40 rounded-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Conversar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** Banners da Antum, que abrem o carrossel da home antes dos sistemas. */
const BANNERS_ANTUM = [
  {
    id: 'antum',
    nome: 'Antum',
    rotulo: 'Sites, sistemas e automação',
    gancho: 'Tecnologia que trabalha pela sua empresa.',
    resumo: 'Sites, sistemas, aplicativos, robôs e inteligência artificial, feitos sob medida.',
    imagem: '/imagens/banners/antum-institucional-tecnologia-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg',
    alt: 'Consultor explicando um projeto para dois clientes em uma mesa de reunião',
    para: '/portfolio',
    botao: 'Ver projetos',
    zap: 'Olá! Vi o site da Antum e quero conversar sobre um projeto.',
  },
  {
    id: 'rpa',
    nome: 'RPA',
    rotulo: 'RPA, robôs de software',
    gancho: 'O trabalho repetitivo fica com o robô.',
    resumo: 'Ele abre o sistema, preenche, baixa, confere e avisa quando termina.',
    imagem: '/imagens/banners/antum-rpa-robo-de-software-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg',
    alt: 'Profissional conferindo documentos e contas à mão no escritório',
    para: '/rpa-saas-crm',
    botao: 'Entender o RPA',
    zap: 'Olá! Vi o site da Antum e quero saber mais sobre RPA.',
  },
];

const BannerAntum: React.FC<{ banner: (typeof BANNERS_ANTUM)[number]; prioridade?: boolean }> = ({ banner: b, prioridade }) => (
  <div className="relative w-full h-full bg-[#0B1120] text-white overflow-hidden lg:h-[clamp(440px,31vw,600px)]">
    <img
      src={b.imagem}
      alt={b.alt}
      width={1990}
      height={600}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : 'auto'}
      className="block w-full h-52 object-cover sm:h-72 object-[78%_center] lg:absolute lg:inset-0 lg:h-full lg:object-right"
    />
    <div className="relative lg:absolute lg:inset-0 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-0">
        <div className="lg:max-w-[46%]">
          <p className="text-xs font-semibold text-blue-300">{b.rotulo}</p>
          <p
            className="mt-2 font-display text-2xl lg:text-4xl font-bold tracking-tight leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            {b.gancho}
          </p>
          <p className="mt-3 text-sm lg:text-base text-slate-200 leading-relaxed">{b.resumo}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkInterno
              para={b.para}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-lg transition-colors"
            >
              {b.botao} <ArrowRight className="w-4 h-4" />
            </LinkInterno>
            <a
              href={buildWhatsAppUrl(ANTUM_DEFAULT_WHATSAPP, b.zap)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/40 rounded-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4" /> Conversar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SLIDES = [
  ...BANNERS_ANTUM.map((b) => ({ id: b.id, nome: b.nome, corpo: (p: boolean) => <BannerAntum banner={b} prioridade={p} /> })),
  ...SISTEMAS.map((s) => ({ id: s.id, nome: s.nome, corpo: (p: boolean) => <BannerSistema sistema={s} prioridade={p} /> })),
];

/** Carrossel da home: um banner por sistema, com a logo dele, com pausa e respeito a quem desliga animações. */
export const BannerCarousel: React.FC = () => {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  );
  const [emUso, setEmUso] = useState(false);

  useEffect(() => {
    if (pausado || emUso) return;
    const t = window.setTimeout(() => setAtual((i) => (i + 1) % SLIDES.length), TEMPO_MS);
    return () => window.clearTimeout(t);
  }, [atual, pausado, emUso]);

  const mover = (d: number) => setAtual((i) => (i + d + SLIDES.length) % SLIDES.length);
  const botao =
    'p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer';

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Serviços e sistemas da Antum"
      onMouseEnter={() => setEmUso(true)}
      onMouseLeave={() => setEmUso(false)}
      onFocus={() => setEmUso(true)}
      onBlur={() => setEmUso(false)}
      className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
    >
      <div className="grid grid-cols-1 max-w-[1990px] mx-auto">
        {SLIDES.map((s, i) => (
          <div
            key={s.id}
            aria-hidden={i !== atual}
            inert={i !== atual}
            className={`[grid-area:1/1] bg-[#0B1120] transition-opacity duration-500 motion-reduce:transition-none ${
              i === atual ? 'opacity-100 z-10' : 'opacity-0'
            }`}
          >
            {s.corpo(i === 0)}
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setAtual(i)}
              aria-current={i === atual}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                i === atual
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {s.nome}
            </button>
          ))}
        </div>
        <div className="flex items-center shrink-0">
          <button type="button" aria-label="Banner anterior" onClick={() => mover(-1)} className={botao}>
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label={pausado ? 'Continuar troca automática' : 'Pausar troca automática'}
            onClick={() => setPausado((p) => !p)}
            className={botao}
          >
            {pausado ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button type="button" aria-label="Próximo banner" onClick={() => mover(1)} className={botao}>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
