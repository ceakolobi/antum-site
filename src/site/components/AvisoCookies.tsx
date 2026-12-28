import React, { useEffect, useRef, useState } from 'react';
import { ABRIR_COOKIES, gravarEscolha, lerEscolha } from '../utils/cookies';
import { LinkInterno } from './LinkInterno';

const OPCOES = [
  { id: 'estatistica', nome: 'Estatística', texto: 'Contar visitas e páginas mais vistas. Hoje o site não usa nenhum.' },
  { id: 'marketing', nome: 'Marketing', texto: 'Medir anúncios. Hoje o site não usa nenhum.' },
] as const;

const botao = 'px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]';
const cheio = `${botao} bg-[#1D4ED8] border-[#1D4ED8] text-white hover:bg-[#1E40AF]`;

/** Aceitar e recusar têm o mesmo destaque: a escolha é livre. */
export const AvisoCookies: React.FC = () => {
  const [aberto, setAberto] = useState(() => !lerEscolha());
  const [detalhes, setDetalhes] = useState(false);
  const [marcadas, setMarcadas] = useState({ estatistica: false, marketing: false });
  const caixa = useRef<HTMLElement>(null);

  useEffect(() => {
    const reabrir = () => {
      const atual = lerEscolha();
      setMarcadas({ estatistica: !!atual?.estatistica, marketing: !!atual?.marketing });
      setDetalhes(true);
      setAberto(true);
      requestAnimationFrame(() => caixa.current?.focus());
    };
    window.addEventListener(ABRIR_COOKIES, reabrir);
    return () => window.removeEventListener(ABRIR_COOKIES, reabrir);
  }, []);

  if (!aberto) return null;
  const escolher = (estatistica: boolean, marketing: boolean) => {
    gravarEscolha(estatistica, marketing);
    setAberto(false);
  };

  return (
    <section
      ref={caixa}
      tabIndex={-1}
      role="region"
      aria-label="Aviso de cookies"
      className="fixed z-50 inset-x-3 bottom-3 sm:inset-x-auto sm:left-6 sm:bottom-6 sm:w-[26rem] max-h-[85vh] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-xl p-5 outline-none"
    >
      <h2 className="text-base font-bold text-slate-950 dark:text-white">Cookies e privacidade</h2>
      <p className="mt-2 text-sm leading-relaxed">
        Usamos o necessário para o site funcionar, como lembrar o tema, o idioma e o seu acesso. Cookies opcionais, só com a sua autorização.{' '}
        <LinkInterno para="/privacidade" className="font-medium text-[#1D4ED8] dark:text-blue-400 underline underline-offset-2">
          Política de Privacidade
        </LinkInterno>
      </p>

      {detalhes && (
        <div className="mt-4 space-y-3 text-sm">
          <label className="flex gap-3">
            <input type="checkbox" checked disabled className="mt-1 w-4 h-4 shrink-0" />
            <span><strong className="text-slate-950 dark:text-white">Necessários</strong><br />Login, tema, idioma e esta escolha. Sempre ativos.</span>
          </label>
          {OPCOES.map((o) => (
            <label key={o.id} className="flex gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={marcadas[o.id]}
                onChange={(e) => setMarcadas({ ...marcadas, [o.id]: e.target.checked })}
                className="mt-1 w-4 h-4 shrink-0 accent-[#1D4ED8]"
              />
              <span><strong className="text-slate-950 dark:text-white">{o.nome}</strong><br />{o.texto}</span>
            </label>
          ))}
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={() => escolher(false, false)} className={cheio}>Recusar</button>
        <button type="button" onClick={() => escolher(true, true)} className={cheio}>Aceitar</button>
        <button
          type="button"
          onClick={() => (detalhes ? escolher(marcadas.estatistica, marcadas.marketing) : setDetalhes(true))}
          className={`${botao} col-span-2 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800`}
        >
          {detalhes ? 'Salvar minha escolha' : 'Escolher'}
        </button>
      </div>
    </section>
  );
};
