import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CAMINHOS, caminhoServico } from '../rotas';
import { LinkInterno } from './LinkInterno';

/** O que fica embaixo de "Sistemas" no menu (computador e celular). */
export const ITENS_SISTEMAS = [
  { slug: 'rpa-robos-de-software', nome: 'RPA', texto: 'Robôs para tarefas repetidas' },
  { slug: 'saas-sob-medida', nome: 'SaaS', texto: 'Sistema com o jeito da sua empresa' },
  { slug: 'crms-saas', nome: 'CRM', texto: 'Clientes e vendas organizados' },
  { slug: 'aplicativos-celular', nome: 'Aplicativos', texto: 'Para Android e iPhone' },
];

export const MenuSistemas: React.FC<{ ativo: boolean; slugAberto?: string }> = ({ ativo, slugAberto }) => {
  const [aberto, setAberto] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const abriuEm = useRef(0);

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => !caixa.current?.contains(e.target as Node) && setAberto(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      botao.current?.focus();
    };
    document.addEventListener('pointerdown', fora);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('keydown', esc);
    };
  }, [aberto]);

  return (
    <div
      ref={caixa}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse' || aberto) return;
        abriuEm.current = Date.now();
        setAberto(true);
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setAberto(false)}
      onBlur={(e) => !caixa.current?.contains(e.relatedTarget as Node) && setAberto(false)}
    >
      <button
        ref={botao}
        type="button"
        aria-expanded={aberto}
        aria-controls="menu-sistemas"
        // O mouse já abriu ao passar por cima: o clique logo em seguida não pode fechar.
        onClick={() => setAberto((v) => (Date.now() - abriuEm.current < 500 ? true : !v))}
        className={`inline-flex items-center gap-1 whitespace-nowrap py-1 border-b-2 transition-colors cursor-pointer ${
          ativo
            ? 'border-[#1D4ED8] dark:border-blue-400 text-slate-950 dark:text-white'
            : 'border-transparent hover:text-slate-950 dark:hover:text-white'
        }`}
      >
        Sistemas
        <ChevronDown aria-hidden className={`w-4 h-4 transition-transform ${aberto ? 'rotate-180' : ''}`} />
      </button>

      {aberto && (
        <div id="menu-sistemas" className="absolute left-0 top-full -ml-4 pt-3 w-72">
          <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl">
            {ITENS_SISTEMAS.map((i) => (
              <LinkInterno
                key={i.slug}
                para={caminhoServico(i.slug)}
                onClick={() => setAberto(false)}
                aria-current={slugAberto === i.slug ? 'page' : undefined}
                className={`block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  slugAberto === i.slug ? 'bg-slate-100 dark:bg-slate-800' : ''
                }`}
              >
                <span className="block font-semibold text-slate-950 dark:text-white">{i.nome}</span>
                <span className="block mt-0.5 text-[13px] font-normal text-slate-600 dark:text-slate-300">{i.texto}</span>
              </LinkInterno>
            ))}
            <LinkInterno
              para={CAMINHOS.sistemas}
              onClick={() => setAberto(false)}
              className="mt-1 flex items-center gap-1.5 px-3 py-2.5 rounded-lg font-semibold text-[#1D4ED8] dark:text-blue-400 border-t border-slate-200 dark:border-slate-700 rounded-t-none hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Ver todos os sistemas <ArrowRight aria-hidden className="w-4 h-4" />
            </LinkInterno>
          </div>
        </div>
      )}
    </div>
  );
};
