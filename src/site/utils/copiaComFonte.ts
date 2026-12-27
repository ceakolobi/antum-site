/**
 * Qualquer trecho copiado do site público leva junto o endereço da Antum.
 * Fica de fora o que precisa ser copiado limpo: campos de formulário e blocos
 * .select-all (Pix, linha digitável) ou [data-copia-limpa].
 */
export function ativarCopiaComFonte(): () => void {
  const aoCopiar = (e: ClipboardEvent) => {
    const alvo = e.target instanceof Element ? e.target : null;
    if (alvo?.closest('input, textarea, select, [contenteditable="true"]')) return;

    const selecao = window.getSelection();
    const texto = selecao?.toString() ?? '';
    if (!selecao || !texto.trim() || !e.clipboardData) return;

    const no = selecao.anchorNode;
    const pai = no instanceof Element ? no : no?.parentElement;
    if (pai?.closest('.select-all, [data-copia-limpa]')) return;

    const link = window.location.origin + window.location.pathname;
    e.clipboardData.setData(
      'text/plain',
      `${texto}\n\nVeja mais em: ${link}\n© Antum. Sites, sistemas e automação com IA em Jaraguá do Sul/SC.`,
    );
    e.preventDefault();
  };
  document.addEventListener('copy', aoCopiar);
  return () => document.removeEventListener('copy', aoCopiar);
}
