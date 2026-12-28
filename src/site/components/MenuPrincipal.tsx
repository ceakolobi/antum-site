import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SISTEMAS, caminhoSistema } from '../data/sistemas';
import { CAMINHOS, CAMINHO_CLIENTE, CAMINHO_PLANOS, caminhoServico, lerRota } from '../rotas';
import { LinkInterno } from './LinkInterno';

interface Item { nome: string; para: string; texto?: string; /** Página fora do aplicativo: carrega de novo. */ externa?: boolean }
interface Coluna { titulo: string; itens: Item[]; larga?: boolean }
interface Grupo { id: string; nome: string; largura: string; grade: string; colunas: Coluna[]; foto?: Item & { imagem: string; alt: string } }
type Entrada = Item | Grupo;

const S = 'automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg';
const ehGrupo = (e: Entrada): e is Grupo => 'colunas' in e;

/** Menu do computador e do celular saem daqui. */
const MENU: Entrada[] = [
  { nome: 'Home', para: CAMINHOS.home },
  {
    id: 'sistemas',
    nome: 'Sistemas',
    largura: 'w-[60rem]',
    grade: 'grid-cols-[14rem_1fr_15rem]',
    colunas: [
      {
        titulo: 'O que criamos',
        itens: [
          { nome: 'RPA', texto: 'Robôs para tarefas repetidas', para: caminhoServico('rpa-robos-de-software') },
          { nome: 'SaaS', texto: 'Sistema só da sua empresa', para: caminhoServico('saas-sob-medida') },
          { nome: 'CRM', texto: 'Clientes e vendas organizados', para: caminhoServico('crms-saas') },
          { nome: 'Aplicativos', texto: 'Para Android e iPhone', para: caminhoServico('aplicativos-celular') },
        ],
      },
      {
        titulo: 'Sistemas da Antum',
        larga: true,
        itens: SISTEMAS.map((s) => ({ nome: s.nome, texto: s.tipo, para: caminhoSistema(s), externa: !!s.paginaPropria })),
      },
    ],
    foto: {
      nome: 'Ver todos os sistemas',
      para: CAMINHOS.sistemas,
      imagem: `/imagens/antum-loja-atendimento-tablet-${S}`,
      alt: 'Lojista conferindo o atendimento no tablet dentro da loja',
    },
  },
  {
    id: 'servicos',
    nome: 'Serviços',
    largura: 'w-[44rem]',
    grade: 'grid-cols-[1fr_15rem]',
    colunas: [
      {
        titulo: 'Para vender e atender melhor',
        itens: [
          { nome: 'Sites e landing pages', texto: 'Rápidos no celular e prontos para receber contatos', para: caminhoServico('sites-landing-pages') },
          { nome: 'Modelos de sites', texto: 'Escolha um pronto e deixamos com a sua cara', para: CAMINHOS.modelos },
          { nome: 'Automações com IA', texto: 'Seus programas trabalhando juntos', para: caminhoServico('automacoes-ia-n8n') },
          { nome: 'Marina SDR', texto: 'Atendente de IA no WhatsApp', para: caminhoServico('marina-sdr') },
        ],
      },
    ],
    foto: {
      nome: 'Ver todos os serviços',
      para: CAMINHOS.produtos,
      imagem: `/imagens/antum-consultoria-reuniao-projeto-${S}`,
      alt: 'Consultor conversando com dois clientes em um escritório',
    },
  },
  { nome: 'Planos', para: CAMINHO_PLANOS },
  {
    id: 'empresa',
    nome: 'Empresa',
    largura: 'w-80',
    grade: 'grid-cols-1',
    colunas: [
      {
        titulo: 'Antum Tecnologia',
        itens: [
          { nome: 'Sobre', texto: 'Quem somos e como trabalhamos', para: CAMINHOS.sobre },
          { nome: 'Portfólio', texto: 'Projetos que já entregamos', para: CAMINHOS.portfolio },
          { nome: 'Artigos', texto: 'IA e tecnologia sem complicar', para: '/conteudo' },
        ],
      },
    ],
  },
  { nome: 'Contato', para: CAMINHOS.contato },
  { nome: 'Área do cliente', para: CAMINHO_CLIENTE },
];

const Ligacao: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { item: Item }> = ({ item, children, ...resto }) =>
  item.externa ? <a href={item.para} {...resto}>{children}</a> : <LinkInterno para={item.para} {...resto}>{children}</LinkInterno>;

const aqui = (para: string, caminho: string) => para === caminho || (para !== '/' && caminho.startsWith(`${para}/`));

/** Marca um só: o item exato ganha do grupo ("/servicos/crm-de-vendas" é Sistemas, não Serviços). */
function entradaAtiva(caminho: string): Entrada | undefined {
  const itens = (e: Entrada) => (ehGrupo(e) ? [...e.colunas.flatMap((c) => c.itens), ...(e.foto ? [e.foto] : [])] : [e]);
  const rota = lerRota(caminho).pagina;
  return (
    MENU.find((e) => itens(e).some((i) => i.para === caminho)) ??
    MENU.find((e) => itens(e).some((i) => aqui(i.para, caminho))) ??
    (rota === 'sistema' ? MENU.find((e) => ehGrupo(e) && e.id === 'sistemas') : undefined)
  );
}

const linhaMenu = (ativo: boolean) =>
  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
    ativo
      ? 'border-[#1D4ED8] dark:border-blue-400 text-slate-950 dark:text-white'
      : 'border-transparent hover:text-slate-950 dark:hover:text-white'
  }`;

const Submenu: React.FC<{ grupo: Grupo; caminho: string; ativo: boolean; aberto: boolean; mudar: (v: boolean) => void }> = ({
  grupo, caminho, ativo, aberto, mudar,
}) => {
  const caixa = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);
  const abriuEm = useRef(0);
  const espera = useRef(0);

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => !caixa.current?.contains(e.target as Node) && mudar(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      mudar(false);
      botao.current?.focus();
    };
    document.addEventListener('pointerdown', fora);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('keydown', esc);
    };
  }, [aberto]);
  useEffect(() => () => clearTimeout(espera.current), []);

  return (
    <div
      ref={caixa}
      className="relative"
      onPointerEnter={(e) => {
        clearTimeout(espera.current);
        if (e.pointerType !== 'mouse' || aberto) return;
        abriuEm.current = Date.now();
        mudar(true);
      }}
      // Uma folga para o mouse passar na diagonal sem o painel sumir.
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') espera.current = window.setTimeout(() => mudar(false), 180);
      }}
      onBlur={(e) => e.relatedTarget && !caixa.current?.contains(e.relatedTarget as Node) && mudar(false)}
    >
      <button
        ref={botao}
        type="button"
        aria-expanded={aberto}
        aria-controls={`menu-${grupo.id}`}
        // O mouse já abriu ao passar por cima: o clique logo em seguida não pode fechar.
        onClick={() => mudar(Date.now() - abriuEm.current < 500 ? true : !aberto)}
        className={`inline-flex items-center gap-1 ${linhaMenu(ativo)}`}
      >
        {grupo.nome}
        <ChevronDown aria-hidden className={`w-4 h-4 transition-transform ${aberto ? 'rotate-180' : ''}`} />
      </button>

      {aberto && (
        <div id={`menu-${grupo.id}`} className={`absolute left-0 top-full -ml-6 pt-4 ${grupo.largura}`}>
          <div className={`grid ${grupo.grade} gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl`}>
            {grupo.colunas.map((c) => (
              <div key={c.titulo}>
                <p className="px-3 pb-2 text-[13px] text-slate-500 dark:text-slate-400">{c.titulo}</p>
                <div className={c.larga ? 'grid grid-cols-2 gap-x-2' : ''}>
                  {c.itens.map((i) => (
                    <Ligacao
                      key={i.nome}
                      item={i}
                      onClick={() => mudar(false)}
                      aria-current={i.para === caminho ? 'page' : undefined}
                      className={`block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 ${
                        i.para === caminho ? 'bg-slate-100 dark:bg-slate-800' : ''
                      }`}
                    >
                      <span className="block font-semibold text-slate-950 dark:text-white">{i.nome}</span>
                      <span className="block mt-0.5 text-[13px] leading-snug font-normal text-slate-600 dark:text-slate-300">{i.texto}</span>
                    </Ligacao>
                  ))}
                </div>
              </div>
            ))}
            {grupo.foto && (
              <LinkInterno
                para={grupo.foto.para}
                onClick={() => mudar(false)}
                className="relative flex items-end rounded-lg overflow-hidden min-h-56 group"
              >
                <img src={grupo.foto.imagem} alt={grupo.foto.alt} className="absolute inset-0 w-full h-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent to-70%" />
                <span className="relative inline-flex items-center gap-1.5 p-4 font-semibold text-white">
                  {grupo.foto.nome} <ArrowRight aria-hidden className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </span>
              </LinkInterno>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const MenuComputador: React.FC<{ caminho: string }> = ({ caminho }) => {
  const [aberto, setAberto] = useState<string | null>(null);
  const ativa = entradaAtiva(caminho);
  return (
    <nav aria-label="Principal" className="hidden xl:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
      {MENU.map((e) =>
        ehGrupo(e) ? (
          <Submenu
            key={e.id}
            grupo={e}
            caminho={caminho}
            ativo={ativa === e}
            aberto={aberto === e.id}
            mudar={(v) => setAberto((atual) => (v ? e.id : atual === e.id ? null : atual))}
          />
        ) : (
          <LinkInterno key={e.nome} para={e.para} className={linhaMenu(ativa === e)}>{e.nome}</LinkInterno>
        ),
      )}
    </nav>
  );
};

/** No celular cada grupo é uma sanfona; o da página atual já vem aberto. */
export const MenuCelular: React.FC<{ caminho: string; fechar: () => void }> = ({ caminho, fechar }) => {
  const ativa = entradaAtiva(caminho);
  const linha = (ativo: boolean) =>
    `block w-full text-left px-3 py-3 text-base font-medium rounded-lg ${
      ativo ? 'text-[#1D4ED8] dark:text-blue-400' : 'text-slate-800 dark:text-slate-100'
    } hover:bg-slate-50 dark:hover:bg-slate-800`;
  return (
    <nav aria-label="Principal" className="divide-y divide-slate-200 dark:divide-slate-800">
      {MENU.map((e) =>
        ehGrupo(e) ? (
          <details key={e.id} name="menu-celular" open={ativa === e || undefined} className="group">
            <summary className={`${linha(ativa === e)} flex items-center justify-between cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
              {e.nome}
              <ChevronDown aria-hidden className="w-5 h-5 transition-transform group-open:rotate-180" />
            </summary>
            <div className="pb-3">
              {e.colunas.map((c) => (
                <div key={c.titulo} className="pt-1">
                  <p className="px-3 py-1.5 text-[13px] text-slate-500 dark:text-slate-400">{c.titulo}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-2">
                    {c.itens.map((i) => (
                      <Ligacao
                        key={i.nome}
                        item={i}
                        onClick={fechar}
                        className={`px-3 py-2.5 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 ${
                          i.para === caminho ? 'font-semibold text-[#1D4ED8] dark:text-blue-400' : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {i.nome}
                      </Ligacao>
                    ))}
                  </div>
                </div>
              ))}
              {e.foto && (
                <LinkInterno para={e.foto.para} onClick={fechar} className="flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#1D4ED8] dark:text-blue-400">
                  {e.foto.nome} <ArrowRight aria-hidden className="w-4 h-4" />
                </LinkInterno>
              )}
            </div>
          </details>
        ) : (
          <LinkInterno key={e.nome} para={e.para} onClick={fechar} className={linha(ativa === e)}>{e.nome}</LinkInterno>
        ),
      )}
    </nav>
  );
};
