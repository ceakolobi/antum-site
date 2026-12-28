import React from 'react';
import { idiomaEscolhido, paginaTraduzivel, trocarIdioma, type Idioma } from '../../idioma/idioma';

const OPCOES: Array<{ id: Idioma; bandeira: string; nome: string }> = [
  { id: 'pt-BR', bandeira: '/imagens/bandeiras/brasil.svg', nome: 'Português do Brasil' },
  { id: 'pt-PT', bandeira: '/imagens/bandeiras/portugal.svg', nome: 'Português de Portugal' },
];

/** Bandeiras em imagem: o Windows não mostra as bandeiras em emoji. */
export const SeletorIdioma: React.FC = () => {
  if (!paginaTraduzivel()) return null;
  return (
    <div role="group" aria-label="Idioma do site" className="inline-flex items-center gap-0.5 shrink-0">
      {OPCOES.map((o) => {
        const ativo = o.id === idiomaEscolhido;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => !ativo && trocarIdioma(o.id)}
            aria-pressed={ativo}
            aria-label={o.nome}
            title={o.nome}
            className={`p-2 rounded-lg transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1D4ED8] ${
              ativo ? '' : 'opacity-45 hover:opacity-100'
            }`}
          >
            <img src={o.bandeira} alt="" width={24} height={18} className="w-6 h-[18px] rounded-[3px] block" />
            <span className={`block h-0.5 mt-1 rounded-full ${ativo ? 'bg-[#1D4ED8] dark:bg-blue-400' : 'bg-transparent'}`} />
          </button>
        );
      })}
    </div>
  );
};
