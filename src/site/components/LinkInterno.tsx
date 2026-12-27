import React from 'react';

export const EVENTO = 'antum:rota';

/** Troca de página sem recarregar. O botão "voltar" do navegador continua funcionando. */
export function navegar(para: string) {
  if (para !== window.location.pathname) window.history.pushState({}, '', para);
  window.dispatchEvent(new Event(EVENTO));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/** Link de verdade: dá para copiar, abrir em nova aba e o Google consegue seguir. */
export const LinkInterno: React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement> & { para: string }> = ({
  para,
  onClick,
  children,
  ...resto
}) => (
  <a
    {...resto}
    href={para}
    onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navegar(para);
    }}
  >
    {children}
  </a>
);
