import React from 'react';
import { ExternalLink, MessageSquare } from 'lucide-react';
import { MODELOS } from '../data/modelos';
import { ANTUM_DEFAULT_WHATSAPP, buildWhatsAppUrl } from '../utils/br';
import { ImageWithFallback } from './ImageWithFallback';
import { LinkInterno } from './LinkInterno';

const PASSOS = [
  ['Escolha', 'Abra os modelos e veja qual combina com a sua empresa.'],
  ['Mande o seu material', 'Logo, fotos, serviços e contatos. Se faltar texto, a Antum escreve.'],
  ['Aprove e publique', 'Você confere tudo antes de o site ir para o ar no seu endereço.'],
];

export const PaginaModelos: React.FC = () => (
  <>
    <section className="pt-14 lg:pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="max-w-3xl text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-white" style={{ textWrap: 'balance' }}>
          Escolha o modelo. A Antum deixa com a cara da sua empresa.
        </h1>
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          São sites com movimento, que contam uma história enquanto a pessoa rola a página. Abra um, sinta como é e diga qual gostou.
        </p>
      </div>
    </section>

    <section className="pb-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {MODELOS.map((m, i) => (
          <article
            key={m.id}
            id={m.id}
            className="scroll-mt-24 flex flex-col rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <a
              href={m.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver ao vivo o modelo para ${m.ramo}`}
              className="block aspect-[1351/633] overflow-hidden bg-slate-100 dark:bg-slate-800"
            >
              <ImageWithFallback
                src={m.imagem}
                alt={`Modelo de site para ${m.ramo.toLowerCase()}, personalizado pela Antum`}
                fallbackTitle={m.ramo}
                prioridade={i < 2}
                className="w-full h-full object-cover object-top"
              />
            </a>
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-sm text-slate-600 dark:text-slate-400">{m.ramo}</p>
              <h2 className="mt-1 text-xl font-bold text-slate-950 dark:text-white">{m.titulo}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{m.descricao}</p>
              <p className="mt-2 mb-5 text-sm text-slate-600 dark:text-slate-400">Serve também para: {m.serveTambem}.</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(ANTUM_DEFAULT_WHATSAPP, `Olá! Vi os modelos no site da Antum e quero o de ${m.ramo}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> Quero este modelo
                </a>
                <a
                  href={m.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Ver ao vivo <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="py-14 lg:py-20 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">Do modelo ao seu site</h2>
        <ol className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PASSOS.map(([titulo, texto], i) => (
            <li key={titulo} className="flex gap-4">
              <span className="shrink-0 w-8 h-8 rounded-full bg-[#1D4ED8] text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="font-bold text-slate-950 dark:text-white">{titulo}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Os nomes, marcas, preços e fotos dos modelos são de demonstração. No seu site entram a sua logo, as suas cores e as suas fotos. Não achou o seu ramo?{' '}
          <LinkInterno para="/contato" className="font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline">
            Conte para a gente
          </LinkInterno>{' '}
          que criamos do zero.
        </p>
      </div>
    </section>
  </>
);
