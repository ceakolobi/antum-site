/** Escolha de cookies do visitante. Nada opcional carrega sem um "sim" gravado aqui. */
export interface EscolhaCookies {
  estatistica: boolean;
  marketing: boolean;
  /** Quando a pessoa escolheu (ISO). */
  em: string;
  versao: number;
}

const CHAVE = 'antum_cookies';
const VERSAO = 1;
const UM_ANO = 365 * 24 * 60 * 60 * 1000;
export const ABRIR_COOKIES = 'antum:cookies';

export function lerEscolha(): EscolhaCookies | null {
  try {
    const e = JSON.parse(localStorage.getItem(CHAVE) || 'null') as EscolhaCookies | null;
    if (!e || e.versao !== VERSAO || Date.now() - Date.parse(e.em) > UM_ANO) return null;
    return e;
  } catch {
    return null;
  }
}

export function gravarEscolha(estatistica: boolean, marketing: boolean) {
  const e: EscolhaCookies = { estatistica, marketing, em: new Date().toISOString(), versao: VERSAO };
  try {
    localStorage.setItem(CHAVE, JSON.stringify(e));
  } catch {
    /* navegador sem armazenamento: vale só nesta visita */
  }
}

export const abrirCookies = () => window.dispatchEvent(new Event(ABRIR_COOKIES));
