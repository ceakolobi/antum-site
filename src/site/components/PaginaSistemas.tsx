import React from 'react';
import {
  ArrowRight,
  Calculator,
  ClipboardList,
  FileDown,
  FileSpreadsheet,
  Landmark,
  MessageSquare,
  PackageCheck,
  type LucideIcon,
} from 'lucide-react';
import type { PortfolioProject } from '../types';
import { servicoPorSlug, type ServicoBanner } from '../data/servicos';
import { CAMINHOS, caminhoServico } from '../rotas';
import { ANTUM_DEFAULT_WHATSAPP, buildWhatsAppUrl } from '../utils/br';
import { ImageWithFallback } from './ImageWithFallback';
import { LinkInterno } from './LinkInterno';
import { ServiceBanner } from './ServiceBanner';
import { CartaoProjeto } from './Vitrine';

const AREA = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const TITULO = 'text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white';
const TEXTO = 'text-slate-600 dark:text-slate-300 leading-relaxed';
const PRIMARIO =
  'inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors';

/** Tarefas que costumam virar robô. São exemplos, não uma lista de promessas. */
export const TAREFAS_ROBO: Array<[LucideIcon, string, string]> = [
  [FileDown, 'Baixar documentos', 'Entra no portal, baixa o arquivo de cada empresa e guarda na pasta certa.'],
  [ClipboardList, 'Preencher cadastros', 'Lê a planilha e digita cada linha no sistema, sem pular nenhuma.'],
  [Calculator, 'Conferir valores', 'Compara o extrato com o lançamento e separa só o que não bateu.'],
  [FileSpreadsheet, 'Montar relatórios', 'Junta os números de vários lugares e entrega a planilha pronta.'],
  [Landmark, 'Consultar portais', 'Verifica prazos e situação de cada cadastro, e avisa quando algo muda.'],
  [PackageCheck, 'Atualizar estoque e pedidos', 'Passa o pedido de um sistema para o outro sem ninguém redigitar.'],
];

const HOJE_ROBO = [
  ['Uma pessoa repete os mesmos cliques todos os dias', 'O robô repete, no horário combinado'],
  ['O erro só aparece no fim do mês', 'O que sai do esperado vira aviso na hora'],
  ['Ninguém sabe o que já foi feito', 'Cada passo fica registrado'],
  ['A tarefa para quando alguém falta', 'A tarefa continua, e a equipe só confere'],
];

const CASOS: Array<[string, string, string]> = [
  ['Alguém passa horas copiando e colando entre telas', 'RPA', 'rpa-robos-de-software'],
  ['A empresa inteira depende de uma planilha', 'SaaS', 'saas-sob-medida'],
  ['Orçamentos ficam sem resposta e ninguém percebe', 'CRM', 'crms-saas'],
  ['A equipe trabalha na rua, com o celular na mão', 'Aplicativo', 'aplicativos-celular'],
];

const zap = (texto: string) => buildWhatsAppUrl(ANTUM_DEFAULT_WHATSAPP, texto);

const Parte: React.FC<{ servico: ServicoBanner; titulo: string; inverter?: boolean; projetos: PortfolioProject[] }> = ({
  servico,
  titulo,
  inverter,
  projetos,
}) => (
  <section
    id={servico.url}
    className={`scroll-mt-16 py-14 lg:py-20 border-b border-slate-200 dark:border-slate-800 ${inverter ? '' : 'bg-white dark:bg-slate-900'}`}
  >
    <div className={AREA}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">
        <div className={`aspect-[16/10] rounded-xl overflow-hidden ${inverter ? 'lg:order-2' : ''}`}>
          <ImageWithFallback src={servico.imagem} alt={servico.alt} fallbackTitle={servico.aba} className="w-full h-full object-cover object-[82%_center]" />
        </div>
        <div>
          <h2 className={TITULO} style={{ textWrap: 'balance' }}>{titulo}</h2>
          <p className={`mt-4 text-base sm:text-lg ${TEXTO}`}>{servico.oQueE}</p>
          <ol className="mt-6 space-y-3">
            {servico.passos.map((p, i) => (
              <li key={p} className="flex gap-3 text-slate-700 dark:text-slate-300">
                <span className="shrink-0 w-7 h-7 rounded-full bg-[#1D4ED8] text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <span className="pt-0.5">{p}</span>
              </li>
            ))}
          </ol>
          <LinkInterno para={caminhoServico(servico.productSlug)} className={`${PRIMARIO} mt-7`}>
            Ver tudo sobre {servico.aba} <ArrowRight className="w-4 h-4" />
          </LinkInterno>
        </div>
      </div>
      {projetos.length > 0 && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {projetos.map((p) => (
            <CartaoProjeto key={p.id} projeto={p} />
          ))}
        </div>
      )}
    </div>
  </section>
);

/** Página que reúne RPA (em destaque), SaaS, CRM e aplicativos. */
export const PaginaSistemas: React.FC<{ portfolio: PortfolioProject[] }> = ({ portfolio }) => {
  const rpa = servicoPorSlug('rpa-robos-de-software')!;
  const projetos = (ids: string[]) => ids.map((id) => portfolio.find((p) => p.id === id)).filter((p): p is PortfolioProject => Boolean(p));
  const nexus = projetos(['nexus-rpa']);

  return (
    <article>
      <div className="max-w-[1990px] mx-auto">
        <ServiceBanner
          servico={{
            ...rpa,
            aba: 'RPA, SaaS, CRM e aplicativos',
            gancho: 'Coloque um robô para fazer o que a sua equipe repete todo dia.',
            resumo:
              'Ele abre o sistema, digita, baixa e confere. Você ganha tempo sem trocar os programas que já usa.',
          }}
          titulo="h1"
          prioridade
        />
      </div>

      <nav aria-label="Nesta página" className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className={`${AREA} py-3 flex flex-wrap gap-2 text-sm font-semibold`}>
          {[['robos', 'RPA'], ['sistema-sob-medida', 'SaaS'], ['crm-de-vendas', 'CRM'], ['aplicativos-de-celular', 'Aplicativos'], ['meu-caso', 'Qual é o meu caso?']].map(([id, nome]) => (
            <a key={id} href={`#${id}`} className="px-3.5 py-2 rounded-lg text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700">
              {nome}
            </a>
          ))}
        </div>
      </nav>

      <section id="robos" className="scroll-mt-16 py-14 lg:py-20">
        <div className={AREA}>
          <div className="max-w-3xl">
            <h2 className={TITULO} style={{ textWrap: 'balance' }}>Se dá para explicar o passo a passo, quase sempre dá para o robô fazer</h2>
            <p className={`mt-4 text-base sm:text-lg ${TEXTO}`}>{rpa.oQueE}</p>
          </div>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {TAREFAS_ROBO.map(([Icone, nome, texto]) => (
              <li key={nome} className="flex gap-4">
                <Icone className="w-6 h-6 shrink-0 mt-0.5 text-[#1D4ED8] dark:text-blue-400" aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-slate-950 dark:text-white">{nome}</h3>
                  <p className={`mt-1 text-sm ${TEXTO}`}>{texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#0B1120] text-white">
        <div className={`${AREA} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center`}>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden">
              <ImageWithFallback
                src="/imagens/antum-rpa-contabilidade-documentos-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg"
                alt="Profissional somando documentos com calculadora ao lado do notebook"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">O que muda no dia a dia</h2>
            <table className="mt-6 w-full text-left text-sm sm:text-base">
              <thead>
                <tr className="border-b border-slate-600">
                  <th scope="col" className="py-3 pr-4 font-semibold text-slate-300 w-1/2">Hoje</th>
                  <th scope="col" className="py-3 pl-4 font-semibold text-blue-300">Com o robô</th>
                </tr>
              </thead>
              <tbody>
                {HOJE_ROBO.map(([hoje, robo]) => (
                  <tr key={hoje} className="border-b border-slate-800 align-top">
                    <td className="py-3.5 pr-4 text-slate-300">{hoje}</td>
                    <td className="py-3.5 pl-4 font-medium">{robo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={zap('Olá! Tenho uma tarefa repetitiva e quero saber se um robô (RPA) consegue fazer.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-lg transition-colors"
              >
                <MessageSquare className="w-4 h-4" /> Contar a minha tarefa
              </a>
              <LinkInterno
                para={caminhoServico(rpa.productSlug)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/40 rounded-lg transition-colors"
              >
                Ver tudo sobre RPA <ArrowRight className="w-4 h-4" />
              </LinkInterno>
            </div>
          </div>
        </div>
      </section>

      {nexus.length > 0 && (
        <section className="py-14 lg:py-20 border-b border-slate-200 dark:border-slate-800">
          <div className={AREA}>
            <h2 className={TITULO}>A nossa própria plataforma de robôs</h2>
            <p className={`mt-3 max-w-2xl ${TEXTO}`}>O NEXUS RPA é da Antum e já está em uso. Clique para conhecer.</p>
            <div className="mt-8">
              <CartaoProjeto projeto={nexus[0]} largo />
            </div>
          </div>
        </section>
      )}

      <Parte servico={servicoPorSlug('saas-sob-medida')!} titulo="SaaS: o sistema com o jeito da sua empresa" projetos={projetos(['drlhealth', 'drivo', 'yafit'])} />
      <Parte servico={servicoPorSlug('crms-saas')!} titulo="CRM: nenhum cliente esquecido" inverter projetos={projetos(['harmony', 'brasil-redutores', 'madcorte'])} />
      <Parte servico={servicoPorSlug('aplicativos-celular')!} titulo="Aplicativos: o sistema no bolso" projetos={[]} />

      <section id="meu-caso" className="scroll-mt-16 py-14 lg:py-20">
        <div className={AREA}>
          <h2 className={TITULO}>Qual é o meu caso?</h2>
          <div className="mt-8 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {CASOS.map(([caso, nome, slug]) => (
              <LinkInterno key={slug} para={caminhoServico(slug)} className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6">
                <span className="text-base sm:text-lg text-slate-800 dark:text-slate-200">{caso}</span>
                <span className="inline-flex items-center gap-2 font-bold text-[#1D4ED8] dark:text-blue-400 shrink-0 group-hover:underline">
                  {nome} <ArrowRight className="w-4 h-4" />
                </span>
              </LinkInterno>
            ))}
          </div>
          <p className={`mt-6 ${TEXTO}`}>
            Ficou em dúvida ou é um pouco de cada?{' '}
            <LinkInterno para={CAMINHOS.contato} className="font-semibold text-[#1D4ED8] dark:text-blue-400 hover:underline">
              Conte para a gente
            </LinkInterno>{' '}
            e dizemos por onde começar.
          </p>
        </div>
      </section>
    </article>
  );
};
