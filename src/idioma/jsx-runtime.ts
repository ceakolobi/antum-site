import * as R from 'react/jsx-runtime';
import { idiomaEscolhido, t } from './idioma';

const ATRIBUTOS = ['alt', 'title', 'placeholder', 'aria-label'];
type Props = Record<string, unknown>;

/** Traduz só o texto que vai para a tela. `data-original` deixa como está (nomes, conversas). */
function preparar(tipo: unknown, props: Props): Props {
  if (idiomaEscolhido !== 'pt-PT' || (typeof tipo !== 'string' && tipo !== R.Fragment) || 'data-original' in props) return props;
  if (tipo === 'style' || tipo === 'script') return props;
  let novo = props;
  const c = props.children;
  if (typeof c === 'string') novo = { ...novo, children: t(c) };
  else if (Array.isArray(c) && c.some((x) => typeof x === 'string'))
    novo = { ...novo, children: c.map((x) => (typeof x === 'string' ? t(x) : x)) };
  for (const a of ATRIBUTOS) if (typeof props[a] === 'string') novo = { ...novo, [a]: t(props[a] as string) };
  return novo;
}

export const Fragment = R.Fragment;
export const jsx = (tipo: never, props: Props, key?: string) => R.jsx(tipo, preparar(tipo, props), key);
export const jsxs = (tipo: never, props: Props, key?: string) => R.jsxs(tipo, preparar(tipo, props), key);
export const jsxDEV = (tipo: never, props: Props, key?: string) =>
  (Array.isArray(props.children) ? R.jsxs : R.jsx)(tipo, preparar(tipo, props), key);
