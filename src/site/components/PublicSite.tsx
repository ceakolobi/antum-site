import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { PortfolioProject, Product } from '../types';
import { DUVIDAS } from '../data/produtos';
import { MODELOS } from '../data/modelos';
import { DETALHES_PORTFOLIO, TIPOS_PROJETO, type TipoProjeto } from '../data/portfolio';
import { BannerCarousel } from './ServiceBanner';
import { ImageWithFallback } from './ImageWithFallback';
import { LinkInterno } from './LinkInterno';
import { CartaoProjeto, CartaoServico, PaginaNaoEncontrada, PaginaProjeto, PaginaServico } from './Vitrine';
import { CAMINHOS, CAMINHO_ADMIN, CAMINHO_CLIENTE, CAMINHO_PLANOS, caminhoServico, type PaginaPublica } from '../rotas';
import { ANTUM_DEFAULT_WHATSAPP, buildWhatsAppUrl } from '../utils/br';
import { ITENS_SISTEMAS, MenuSistemas } from './MenuSistemas';
import { AvisoCookies } from './AvisoCookies';
import { abrirCookies } from '../utils/cookies';
import { SeletorIdioma } from './SeletorIdioma';
import { AntumLogo, ThemeToggle, type ThemeMode } from './BrandChrome';
import { PaginaModelos } from './PaginaModelos';
import { GradeSistemas, PaginaSistema } from './Sistemas';
import { sistemaPorUrl } from '../data/sistemas';
import { PaginaSistemas, TAREFAS_ROBO } from './PaginaSistemas';

type PublicSection = keyof typeof CAMINHOS;

interface PublicSiteProps {
  products: Product[];
  portfolio: PortfolioProject[];
  activePage: PaginaPublica;
  /** Serviço ou projeto aberto, quando a página é de um só. */
  itemSlug?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onStartCheckout: (product: Product) => void;
  /** Conteúdo das páginas do sistema (planos, cadastro, área do cliente, painel, artigos). */
  children?: React.ReactNode;
}

export const PublicSite: React.FC<PublicSiteProps> = ({
  products,
  portfolio,
  activePage,
  itemSlug,
  theme,
  onToggleTheme,
  onStartCheckout,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tipoProjeto, setTipoProjeto] = useState<'Todos' | TipoProjeto>('Todos');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    interest: 'Marina SDR (R$ 59,90/mês)',
    message: '',
    lgpdConsent: false,
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  const activeProducts = products.filter((p) => p.active);
  const publishedPortfolio = portfolio.filter((proj) => proj.published);
  const marinaProduct =
    activeProducts.find((p) => p.slug === 'marina-sdr') || activeProducts[0];

  const projetosFiltrados = publishedPortfolio.filter(
    (p) => tipoProjeto === 'Todos' || DETALHES_PORTFOLIO[p.id]?.tipos.includes(tipoProjeto),
  );

  const servicoAberto = activePage === 'servico' ? activeProducts.find((p) => p.slug === itemSlug) : undefined;
  const projetoAberto = activePage === 'projeto' ? publishedPortfolio.find((p) => p.id === itemSlug) : undefined;
  const naoEncontrada =
    activePage === 'nao-encontrada' ||
    (activePage === 'servico' && !servicoAberto) ||
    (activePage === 'projeto' && !projetoAberto);
  /** A aba do menu continua marcada dentro de um serviço ou projeto. */
  const servicoDeSistema = activePage === 'servico' && ITENS_SISTEMAS.some((i) => i.slug === itemSlug);
  const abaAtiva = servicoDeSistema ? 'sistemas' : activePage === 'servico' ? 'produtos' : activePage === 'sistema' ? 'sistemas' : activePage === 'projeto' ? 'portfolio' : activePage;

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (!contactForm.lgpdConsent) {
      setContactError('É necessário concordar com a Política de Privacidade (LGPD) para enviar.');
      return;
    }
    if (!contactForm.name.trim() || !contactForm.email.includes('@') || !contactForm.message.trim()) {
      setContactError('Preencha nome, e-mail válido e sua mensagem.');
      return;
    }
    setContactSubmitting(true);
    try {
      const r = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          company: contactForm.company.trim(),
          contact: [contactForm.whatsapp.trim(), contactForm.email.trim()].filter(Boolean).join(' | '),
          challenge: contactForm.message.trim(),
          solutionOfInterest: contactForm.interest,
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setContactSuccess(true);
      setContactForm({
        name: '',
        email: '',
        whatsapp: '',
        company: '',
        interest: 'Marina SDR (R$ 59,90/mês)',
        message: '',
        lgpdConsent: false,
      });
    } catch {
      setContactError('Não foi possível registrar seu contato agora. Tente pelo WhatsApp.');
    } finally {
      setContactSubmitting(false);
    }
  };

  const navItems: Array<{ id: PublicSection; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'sistemas', label: 'Sistemas' },
    { id: 'produtos', label: 'Serviços' },
    { id: 'modelos', label: 'Modelos' },
    { id: 'portfolio', label: 'Portfólio' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'contato', label: 'Contato' },
  ];

  const whatsappDirect = buildWhatsAppUrl(
    ANTUM_DEFAULT_WHATSAPP,
    'Olá! Vim pelo site da Antum e gostaria de conversar sobre um projeto.',
  );

  return (
    <div className={`${activePage === 'outra' ? 'dark' : ''} min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100`}>
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo (adapts to light/dark theme) */}
          <LinkInterno
            para={CAMINHOS.home}
            aria-label="Antum Tecnologia — Início"
            className="whitespace-nowrap shrink-0 cursor-pointer flex items-center"
          >
            <AntumLogo size="md" />
          </LinkInterno>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navItems.map((item) => item.id === 'sistemas' ? (
              <MenuSistemas key={item.id} ativo={abaAtiva === 'sistemas'} slugAberto={activePage === 'servico' ? itemSlug : undefined} />
            ) : (
              <LinkInterno
                key={item.id}
                para={CAMINHOS[item.id]}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  abaAtiva === item.id
                    ? 'border-[#1D4ED8] dark:border-blue-400 text-slate-950 dark:text-white'
                    : 'border-transparent hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {item.label}
              </LinkInterno>
            ))}
            <LinkInterno
              para={CAMINHO_PLANOS}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              Planos
            </LinkInterno>
            <LinkInterno
              para={CAMINHO_CLIENTE}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              Área do cliente
            </LinkInterno>
          </nav>

          {/* Zone 3: Theme Toggle + 1 Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <SeletorIdioma />
            {activePage !== 'outra' && <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />}
            <LinkInterno
              para={CAMINHO_PLANOS}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contratar agora
            </LinkInterno>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Abrir menu"
              className="xl:hidden p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-4 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
            {navItems.map((item) => (
              <React.Fragment key={item.id}>
              <LinkInterno
                para={CAMINHOS[item.id]}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg ${
                  abaAtiva === item.id
                    ? 'text-[#1D4ED8] dark:text-blue-400 bg-blue-50/70 dark:bg-slate-800 font-semibold'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </LinkInterno>
              {item.id === 'sistemas' && (
                <div className="ml-3 pl-3 border-l border-slate-200 dark:border-slate-700 grid grid-cols-2 gap-x-2">
                  {ITENS_SISTEMAS.map((i) => (
                    <LinkInterno
                      key={i.slug}
                      para={caminhoServico(i.slug)}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
                    >
                      {i.nome}
                    </LinkInterno>
                  ))}
                </div>
              )}
              </React.Fragment>
            ))}
            <LinkInterno
              para={CAMINHO_PLANOS}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
            >
              Planos
            </LinkInterno>
            <LinkInterno
              para={CAMINHO_CLIENTE}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg"
            >
              Área do cliente
            </LinkInterno>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (marinaProduct) onStartCheckout(marinaProduct);
              }}
              className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] rounded-lg"
            >
              Contratar Marina SDR
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <BannerCarousel />

            {/* Hero Section */}
            <section className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tracking-wide mb-4">
                      Jaraguá do Sul, SC · Sites, sistemas, robôs e inteligência artificial
                    </p>
                    <h1
                      className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.1]"
                      style={{ textWrap: 'balance' }}
                    >
                      Você cuida do seu negócio. A tecnologia cuida do trabalho repetido.
                    </h1>
                    <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                      A Antum cria robôs que fazem as tarefas repetidas, sistemas que organizam a empresa e a atendente de IA que responde o cliente na hora. Você conta o problema, a gente explica sem complicar e resolve.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <LinkInterno
                        para={CAMINHOS.sistemas}
                        className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Ver o que o robô faz
                        <ArrowRight className="w-4 h-4" />
                      </LinkInterno>
                      <LinkInterno
                        para={CAMINHOS.produtos}
                        className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Ver todos os serviços
                      </LinkInterno>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>7 dias grátis na Marina SDR</span>
                      <span aria-hidden="true">·</span>
                      <span>Proposta antes de começar</span>
                      <span aria-hidden="true">·</span>
                      <span>Atendimento para todo o Brasil</span>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                      <ImageWithFallback
                        src="/imagens/antum-consultoria-reuniao-projeto-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg"
                        alt="Consultor conversando com dois clientes em um escritório"
                        fallbackTitle="Antum Tecnologia"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Proof metrics strip below Hero */}
                <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-8">
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white font-mono tabular-nums">
                      R$ 59,90
                    </div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Por mês na Marina SDR, plano único
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white font-mono tabular-nums">
                      7 dias
                    </div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Para testar a Marina SDR antes da primeira mensalidade
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white font-mono tabular-nums">
                      24h
                    </div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      A Marina atende de noite, no domingo e no feriado
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white font-mono tabular-nums">
                      1 lugar
                    </div>
                    <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      Contratos, 2ª via e pedidos na sua Área do Cliente
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* RPA em destaque */}
            <section className="py-16 lg:py-20 bg-[#0B1120] text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                <div className="lg:col-span-7">
                  <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1]" style={{ textWrap: 'balance' }}>
                    RPA: o robô que trabalha no seu computador
                  </h2>
                  <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                    Ele usa os mesmos programas que a sua equipe usa hoje. Você mostra a tarefa uma vez, ele aprende o caminho e avisa quando algo sai do esperado.
                  </p>
                  <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {TAREFAS_ROBO.map(([Icone, nome]) => (
                      <li key={nome} className="flex items-center gap-3 font-semibold">
                        <Icone className="w-5 h-5 shrink-0 text-blue-300" aria-hidden="true" /> {nome}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-9 flex flex-wrap gap-3">
                    <LinkInterno
                      para={CAMINHOS.sistemas}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-lg transition-colors"
                    >
                      Conhecer RPA, SaaS e CRM <ArrowRight className="w-4 h-4" />
                    </LinkInterno>
                    <a
                      href={buildWhatsAppUrl(ANTUM_DEFAULT_WHATSAPP, 'Olá! Tenho uma tarefa repetitiva e quero saber se um robô (RPA) consegue fazer.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/40 rounded-lg transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" /> Contar a minha tarefa
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-5 min-h-[260px] rounded-xl overflow-hidden relative">
                  <ImageWithFallback
                    src="/imagens/antum-rpa-contabilidade-documentos-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg"
                    alt="Profissional somando documentos com calculadora ao lado do notebook"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
            </section>

            <section className="py-16 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Sistemas criados pela Antum</h2>
                <p className="mt-2 mb-8 text-slate-600 dark:text-slate-300 max-w-2xl">Já prontos ou em teste. Escolha um para ver tudo o que ele faz.</p>
                <GradeSistemas />
              </div>
            </section>

            {/* Marina SDR Highlight Section */}
            <section className="py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1120]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                  <div className="lg:col-span-5">
                    <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                      <ImageWithFallback
                        src="/imagens/antum-loja-atendimento-tablet-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg"
                        alt="Lojista conferindo o atendimento no tablet dentro da loja"
                        fallbackTitle="Marina SDR no WhatsApp"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-center">
                    <p className="text-xs font-medium text-[#1D4ED8] dark:text-blue-400 mb-2">
                      Atendente de inteligência artificial
                    </p>
                    <h2
                      className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white"
                      style={{ textWrap: 'balance' }}
                    >
                      Quem responde seu WhatsApp quando você está ocupado?
                    </h2>
                    <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                      A Marina. Ela recebe o cliente, responde o que você ensinou, descobre o que ele precisa e chama você na hora de fechar. É como ter alguém no balcão o dia inteiro, só que no WhatsApp.
                    </p>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          01. Você ensina, ela aprende
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                          Coloque preços, horários, regras e dúvidas comuns. Ela só responde com base nisso.
                        </p>
                      </div>
                      <div className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          02. Você acompanha tudo
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                          Veja as conversas, quem está interessado e quem precisa de retorno.
                        </p>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => marinaProduct && onStartCheckout(marinaProduct)}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Quero testar por 7 dias
                      </button>
                      <a
                        href={whatsappDirect}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Falar com a Antum
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Solutions Catalog Section */}
            <section className="py-16 lg:py-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                      Qual destes problemas é o seu?
                    </h2>
                    <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-2xl">
                      Escolha a situação parecida com a sua e veja como a gente resolve, com exemplo do dia a dia.
                    </p>
                  </div>
                  <LinkInterno
                    para={CAMINHOS.produtos}
                    className="text-sm font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ver explicação de cada um →
                  </LinkInterno>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeProducts.map((product, i) => (
                    <CartaoServico key={product.id} product={product} largo={i === 0} />
                  ))}
                </div>
              </div>
            </section>

            <section className="py-14 lg:py-16 bg-[#0B1120] text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5">
                  <h2 className="text-3xl font-bold tracking-tight">Quer um site que faz o cliente parar para olhar?</h2>
                  <p className="mt-3 text-slate-300 leading-relaxed">
                    Escolha um modelo com movimento. A Antum coloca a sua logo, as suas fotos e os seus serviços.
                  </p>
                  <LinkInterno
                    para={CAMINHOS.modelos}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-lg transition-colors"
                  >
                    Ver os modelos <ArrowRight className="w-4 h-4" />
                  </LinkInterno>
                </div>
                <div className="lg:col-span-7 grid grid-cols-2 gap-3">
                  {MODELOS.slice(0, 4).map((m) => (
                    <LinkInterno key={m.id} para={CAMINHOS.modelos} className="block aspect-[1351/633] rounded-lg overflow-hidden border border-slate-700">
                      <ImageWithFallback src={m.imagem} alt={`Modelo de site para ${m.ramo.toLowerCase()}`} className="w-full h-full object-cover object-top" />
                    </LinkInterno>
                  ))}
                </div>
              </div>
            </section>

            {/* Portfolio: aparece quando houver projeto real publicado */}
            {publishedPortfolio.length > 0 && (
            <section className="py-16 lg:py-20 bg-[#F8FAFC] dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                      Veja o que já fizemos
                    </h2>
                    <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-2xl">
                      Projetos reais. Clique em um deles para ver o que foi feito.
                    </p>
                  </div>
                  <LinkInterno
                    para={CAMINHOS.portfolio}
                    className="text-sm font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ver todos os projetos →
                  </LinkInterno>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {publishedPortfolio.slice(0, 3).map((proj) => (
                    <CartaoProjeto key={proj.id} projeto={proj} />
                  ))}
                </div>
              </div>
            </section>
            )}

            {/* FAQ Accordion */}
            <section className="py-16 lg:py-20 bg-[#F8FAFC] dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-center">
                  Perguntas frequentes
                </h2>
                <p className="mt-2 text-center text-slate-600 dark:text-slate-300">
                  Respostas curtas, sem termo difícil.
                </p>

                <div className="mt-10 divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900">
                  {DUVIDAS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                        >
                          <span className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Bottom Conversion Strip */}
            <section className="py-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
                    Qual tarefa você não aguenta mais repetir?
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Conte para a gente no WhatsApp. Dizemos se dá para automatizar e por onde começar.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => marinaProduct && onStartCheckout(marinaProduct)}
                    className="px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                  >
                    Contratar Marina SDR
                  </button>
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Chamar no WhatsApp
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'produtos' && (
          <section className="py-14 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                  O que a Antum faz, explicado sem complicar
                </h1>
                <p className="mt-3 text-slate-600 dark:text-slate-300">
                  Escolha um serviço para ver o que é, como funciona e um exemplo do dia a dia.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeProducts.map((product, i) => (
                  <CartaoServico key={product.id} product={product} largo={i === 0} />
                ))}
              </div>
            </div>
          </section>
        )}

        {servicoAberto && (
          <PaginaServico
            key={servicoAberto.id}
            product={servicoAberto}
            products={activeProducts}
            portfolio={publishedPortfolio}
            onContratar={onStartCheckout}
          />
        )}
        {projetoAberto && <PaginaProjeto key={projetoAberto.id} projeto={projetoAberto} portfolio={publishedPortfolio} />}
        {naoEncontrada && <PaginaNaoEncontrada />}

        {activePage === 'portfolio' && (
          <section className="py-14 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                  O que já fizemos
                </h1>
                <p className="mt-3 text-slate-600 dark:text-slate-300">
                  Do mais atual ao mais antigo. Escolha um projeto para ver o que foi feito e abrir o endereço dele.
                </p>
              </div>

              {publishedPortfolio.length === 0 ? (
                <div className="mt-10 p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 dark:text-slate-400">
                  Estamos selecionando os projetos para esta galeria. Fale com a Antum para conhecer nossos trabalhos.
                </div>
              ) : (
                <>
                <div className="mt-8 flex flex-wrap gap-2">
                  {(['Todos', ...TIPOS_PROJETO] as const).map((tipo) => (
                    <button
                      key={tipo}
                      type="button"
                      onClick={() => setTipoProjeto(tipo)}
                      aria-pressed={tipoProjeto === tipo}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                        tipoProjeto === tipo
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {tipo}
                    </button>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {projetosFiltrados.map((proj) => (
                    <CartaoProjeto key={proj.id} projeto={proj} />
                  ))}
                </div>
                </>
              )}
            </div>
          </section>
        )}

        {activePage === 'sobre' && (
          <section className="py-14 lg:py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10">
                <div className="lg:col-span-5">
                  <div className="aspect-square rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
                    <ImageWithFallback
                      src="/imagens/antum-consultoria-reuniao-projeto-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg"
                      alt="Consultor conversando com dois clientes em um escritório"
                      fallbackTitle="Antum Tecnologia"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-xs font-medium text-[#1D4ED8] dark:text-blue-400">
                    Sobre a Antum · Jaraguá do Sul, Santa Catarina
                  </p>
                  <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                    Tecnologia que o dono da empresa entende.
                  </h1>
                  <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                    Fundada por Eduardo Amaral em Jaraguá do Sul/SC, a Antum nasceu para resolver um problema comum em pequenas e médias empresas: perder cliente por demorar a responder e perder tempo em programas que não conversam entre si.
                  </p>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                    Fazemos robôs de software (RPA), sistemas SaaS, CRMs, aplicativos, sites, automações e a Marina SDR, nossa atendente de inteligência artificial. Explicamos cada passo antes de fazer.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800 text-sm">
                    <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                      <MapPin className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 mt-1 shrink-0" />
                      <span>Jaraguá do Sul / SC — atendimento para todo o Brasil</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                      <ShieldCheck className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400 mt-1 shrink-0" />
                      <span>Conformidade LGPD, contratos digitais e cobrança transparente</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activePage === 'contato' && (
          <section className="py-14 lg:py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-5">
                  <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    Fale com a Antum
                  </h1>
                  <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                    Conte qual é o problema, com as suas palavras. Não precisa saber o nome técnico.
                  </p>
                  <div className="mt-8 space-y-4 text-sm text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#1D4ED8] dark:text-blue-400" />
                      <span>WhatsApp Comercial · Jaraguá do Sul/SC</span>
                    </div>
                    <a
                      href={whatsappDirect}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Iniciar conversa no WhatsApp
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8">
                  {contactSuccess ? (
                    <div className="py-8 text-center">
                      <div className="text-lg font-bold text-slate-950 dark:text-white">
                        Mensagem registrada com sucesso
                      </div>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                        Recebemos a sua mensagem. Em breve nossa equipe retorna no WhatsApp ou e-mail informado.
                      </p>
                      <button
                        type="button"
                        onClick={() => setContactSuccess(false)}
                        className="mt-6 px-4 py-2 text-sm font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        Enviar outra mensagem
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Seu nome *
                          </label>
                          <input
                            type="text"
                            required
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            E-mail *
                          </label>
                          <input
                            type="email"
                            required
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            WhatsApp *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="(47) 99999-0000"
                            value={contactForm.whatsapp}
                            onChange={(e) => setContactForm({ ...contactForm, whatsapp: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Empresa
                          </label>
                          <input
                            type="text"
                            value={contactForm.company}
                            onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Solução de interesse
                        </label>
                        <select
                          value={contactForm.interest}
                          onChange={(e) => setContactForm({ ...contactForm, interest: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        >
                          <option>RPA: robôs de software</option>
                          <option>Marina SDR (R$ 59,90/mês)</option>
                          <option>Sites e Landing Pages</option>
                          <option>CRM de vendas</option>
                          <option>Sistema SaaS sob medida</option>
                          <option>Aplicativo para celular</option>
                          <option>Automações com IA (n8n)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                          Como podemos ajudar? *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>

                      <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={contactForm.lgpdConsent}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, lgpdConsent: e.target.checked })
                          }
                          className="mt-0.5 rounded border-slate-300 text-[#1D4ED8]"
                        />
                        <span>
                          Concordo com o tratamento dos meus dados para retorno comercial conforme a Política de Privacidade (LGPD).
                        </span>
                      </label>

                      {contactError && (
                        <div className="p-3 text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 rounded-lg">
                          {contactError}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={contactSubmitting}
                        className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                      >
                        {contactSubmitting ? 'Enviando...' : 'Enviar contato'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {activePage === 'sistema' && sistemaPorUrl(itemSlug!) && <PaginaSistema key={itemSlug} sistema={sistemaPorUrl(itemSlug!)!} />}
        {activePage === 'sistemas' && <PaginaSistemas portfolio={publishedPortfolio} />}
        {activePage === 'modelos' && <PaginaModelos />}
        {activePage === 'outra' && children}
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <AntumLogo size="sm" />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Automação com IA, sites, CRMs, SaaS e aplicativos sob medida · Jaraguá do Sul, SC
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              © {new Date().getFullYear()} Antum · CNPJ 08.754.551/0001-52
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600 dark:text-slate-300">
            <LinkInterno
              para={CAMINHOS.home}
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Home
            </LinkInterno>
            <LinkInterno
              para={CAMINHOS.sistemas}
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Sistemas
            </LinkInterno>
            <LinkInterno
              para={CAMINHOS.produtos}
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Serviços
            </LinkInterno>
            <LinkInterno
              para={CAMINHOS.portfolio}
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Portfólio
            </LinkInterno>
            <LinkInterno
              para="/modelos"
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Modelos
            </LinkInterno>
            <LinkInterno
              para="/planos"
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Planos
            </LinkInterno>
            <LinkInterno
              para="/conteudo"
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Artigos
            </LinkInterno>
            <LinkInterno
              para="/termos"
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Termos
            </LinkInterno>
            <LinkInterno
              para="/privacidade"
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Privacidade
            </LinkInterno>
            <button type="button" onClick={abrirCookies} className="hover:text-slate-950 dark:hover:text-white cursor-pointer">
              Cookies
            </button>
            <LinkInterno
              para={CAMINHO_CLIENTE}
              className="hover:text-slate-950 dark:hover:text-white cursor-pointer"
            >
              Área do cliente
            </LinkInterno>
            <LinkInterno
              para={CAMINHO_ADMIN}
              className="font-medium text-slate-800 dark:text-slate-100 hover:text-[#1D4ED8] dark:hover:text-blue-400 cursor-pointer"
            >
              Painel admin
            </LinkInterno>
          </div>
        </div>
      </footer>
      <AvisoCookies />
    </div>
  );
};
