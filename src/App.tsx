import React, { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './router/RouterContext';
import { FloatingMarinaCTA } from './components/FloatingMarinaCTA';
import { MarinaModal } from './components/MarinaModal';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { LabPage } from './pages/LabPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { TermosPage } from './pages/TermosPage';
import { PrivacidadePage } from './pages/PrivacidadePage';
import { CadastroPage } from './pages/CadastroPage';
import { PlanosPage } from './pages/PlanosPage';
import { PlanoDetalhePage } from './pages/PlanoDetalhePage';
import { AreaClientePage } from './pages/AreaClientePage';
import { AdminPage } from './pages/AdminPage';
import { PublicSite } from './site/components/PublicSite';
import type { ThemeMode } from './site/components/BrandChrome';
import { PORTFOLIO_ANTUM } from './site/data/portfolio';
import { PRODUTOS } from './site/data/produtos';
import { lerRota, metaDaRota } from './site/rotas';
import type { Product } from './site/types';
import { ANTUM_DEFAULT_WHATSAPP, buildWhatsAppUrl } from './site/utils/br';
import { t } from './idioma/idioma';
import { ativarCopiaComFonte } from './site/utils/copiaComFonte';

const RouteDispatcher: React.FC = () => {
  const { currentPath } = useRouter();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPath]);

  // 4. Content / Articles
  if (currentPath === '/conteudo') {
    return <ArticlesPage />;
  }

  // 4.1 Article Detail Dynamic Route: /conteudo/:slug
  if (currentPath.startsWith('/conteudo/')) {
    const slug = currentPath.replace('/conteudo/', '');
    return <ArticleDetailPage slug={slug} />;
  }

  // 6.2 Como funciona (oferta de sites)
  if (currentPath === '/como-funciona') {
    return <HowItWorksPage />;
  }

  // 7. Lab
  if (currentPath === '/lab') {
    return <LabPage />;
  }

  // 9. Termos de Uso
  if (currentPath === '/termos') {
    return <TermosPage />;
  }

  // 10. Política de Privacidade
  if (currentPath === '/privacidade') {
    return <PrivacidadePage />;
  }

  // 10.0 Planos / Produtos (catálogo público, preços vêm do banco)
  if (currentPath === '/planos') {
    return <PlanosPage />;
  }

  if (currentPath.startsWith('/planos/')) {
    return <PlanoDetalhePage />;
  }

  // 10.1 Área do cliente (porta de entrada: cadastro e, em breve, Minha Conta)
  if (currentPath === '/area-do-cliente' || currentPath.startsWith('/area-do-cliente/')) {
    return <AreaClientePage />;
  }

  // 11. Cadastro financeiro (público Marina SDR ou por convite)
  if (currentPath === '/cadastro' || currentPath.startsWith('/cadastro/')) {
    return <CadastroPage />;
  }

  // 12. Painel administrativo (login e senha)
  if (currentPath === '/admin' || currentPath === '/admin/') {
    return <AdminPage />;
  }

  return null;
};

/** Quem clica em contratar: a Marina tem página própria de venda; o resto vira conversa no WhatsApp. */
const contratar = (p: Product) => {
  if (p.slug === 'marina-sdr') {
    window.location.assign('/marina-sdr');
    return;
  }
  window.open(
    buildWhatsAppUrl(ANTUM_DEFAULT_WHATSAPP, `Olá! Vim pelo site da Antum e quero uma proposta: ${p.name}.`),
    '_blank',
    'noopener,noreferrer',
  );
};

const Site: React.FC = () => {
  const { currentPath } = useRouter();
  const rota = lerRota(currentPath);
  const [theme, setTheme] = useState<ThemeMode>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );

  useEffect(() => {
    document.title = t(metaDaRota(currentPath).titulo);
  }, [currentPath]);

  // Só no site público: na área do cliente e no painel a cópia continua limpa.
  const sistema = rota.pagina === 'outra';
  useEffect(() => (sistema ? undefined : ativarCopiaComFonte()), [sistema]);

  const alternarTema = () =>
    setTheme((atual) => {
      const novo: ThemeMode = atual === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', novo === 'dark');
      try {
        localStorage.setItem('antum_theme', novo);
      } catch {
        /* navegador sem armazenamento */
      }
      return novo;
    });

  return (
    <PublicSite
      products={PRODUTOS}
      portfolio={PORTFOLIO_ANTUM}
      activePage={rota.pagina}
      itemSlug={rota.slug}
      theme={theme}
      onToggleTheme={alternarTema}
      onStartCheckout={contratar}
    >
      <div className="bg-[#0b0f17] text-slate-100 -mt-12 selection:bg-cyan-500/30">
        <RouteDispatcher />
      </div>
    </PublicSite>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <Site />
      <FloatingMarinaCTA />
      <MarinaModal />
    </RouterProvider>
  );
}
