import { traduzir } from './glossario';

export type Idioma = 'pt-BR' | 'pt-PT';
const CHAVE = 'antum_idioma';

/** Contratos, cadastro e área com login ficam sempre no texto original: valem como foram escritos. */
const SO_BRASIL = /^\/(admin|area-do-cliente|cadastro|termos|privacidade|planos)(\/|$)/;

function descobrir(): Idioma {
  if (typeof window === 'undefined') return 'pt-BR';
  const doLink = new URLSearchParams(window.location.search).get('idioma');
  if (doLink === 'pt' || doLink === 'br') {
    const novo: Idioma = doLink === 'pt' ? 'pt-PT' : 'pt-BR';
    guardar(novo);
    return novo;
  }
  try {
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === 'pt-PT' || salvo === 'pt-BR') return salvo;
  } catch {
    /* navegador sem armazenamento */
  }
  return navigator.language?.toLowerCase() === 'pt-pt' ? 'pt-PT' : 'pt-BR';
}

function guardar(i: Idioma) {
  try {
    localStorage.setItem(CHAVE, i);
  } catch {
    /* navegador sem armazenamento */
  }
}

export const idiomaEscolhido = descobrir();
if (typeof document !== 'undefined') document.documentElement.lang = idiomaEscolhido;

export const paginaTraduzivel = () => typeof window !== 'undefined' && !SO_BRASIL.test(window.location.pathname);

/** Troca o idioma e recarrega na mesma página (o link vale mesmo sem armazenamento). */
export function trocarIdioma(novo: Idioma) {
  guardar(novo);
  const url = new URL(window.location.href);
  url.searchParams.set('idioma', novo === 'pt-PT' ? 'pt' : 'br');
  window.location.assign(url.toString());
}

const prontos = new Map<string, string>();
export function t(texto: string): string {
  if (idiomaEscolhido !== 'pt-PT' || !paginaTraduzivel()) return texto;
  let r = prontos.get(texto);
  if (r === undefined) {
    r = traduzir(texto);
    if (prontos.size < 5000) prontos.set(texto, r);
  }
  return r;
}
