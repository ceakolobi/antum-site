# Site da Antum (antum.com.br)

Site público, planos, cadastro com contrato, cobrança pelo Asaas, área do cliente e painel da Antum.
React + Vite + Tailwind no navegador, Express no servidor e Postgres no banco.

## Rodar no computador

1. `npm install`
2. `npm run dev`

Chaves e senhas ficam só nas variáveis do servidor (EasyPanel, app `siteantum`), nunca no código.

## Site novo (27/12/2026)

O visual público foi trocado; o motor (cadastro, planos, Asaas, contrato, briefing, área do cliente e painel) continua o mesmo, em `server/`.

| Onde | O que é |
|---|---|
| `src/site/` | Site público: páginas, textos, portfólio e modelos |
| `src/site/rotas.ts` | Endereços, títulos, foto da prévia no WhatsApp, sitemap e redirecionamentos dos links antigos |
| `src/site/data/servicos.ts` | Serviços: gancho, explicação, dúvidas. O campo `url` não deve mudar depois de divulgado |
| `src/site/data/portfolio.ts` | Projetos. `publicar: false` guarda sem mostrar |
| `src/site/data/modelos.ts` | Modelos de site da página `/modelos` |
| `src/pages/` | Páginas do sistema: planos, cadastro, área do cliente, painel, artigos, termos |

- Página `/rpa-saas-crm` (`PaginaSistemas.tsx`): RPA em destaque, SaaS, CRM e aplicativos. `/rpa`, `/saas` e `/crm` levam a ela.
- A ordem da lista em `servicos.ts` e `produtos.ts` é a ordem do carrossel e dos cartões; o primeiro (RPA) aparece maior.
- Sistemas próprios: `src/site/data/sistemas.ts` alimenta o carrossel da home (um banner com logo por sistema) e as páginas `/sistemas/<nome>`. Só entra função que existe; o que está em teste é dito na página. A Marina usa a página dela, `/marina-sdr`.
- Modelos: base Projetos PRIME (Metamove). A licença permite personalizar, publicar e prestar serviço, e proíbe vender o modelo em si.
- Formulário de contato: grava em `site_leads` no Supabase. Se não gravar, o site avisa e indica o WhatsApp.
- `SITE_URL` (opcional): endereço público usado nas prévias e no sitemap. Padrão `https://antum.com.br`.
- Voltar para o site antigo: tag `site-antigo-2026-12-27`.
- Depois do push, clicar em **Implantar** no app `siteantum` do EasyPanel.

## Idioma (Brasil e Portugal)

- As bandeiras no topo trocam o texto. Link direto: `?idioma=pt` ou `?idioma=br`.
- Escreva sempre em português do Brasil. `src/idioma/glossario.ts` troca as palavras e `src/idioma/frases.ts` guarda as frases com versão própria.
- Contrato, cadastro, planos, área do cliente e painel ficam só no original.
- Bandeiras: flag-icons (licença MIT).

## Cookies e privacidade

- `AvisoCookies.tsx` mostra o aviso; a escolha fica em `antum_cookies` por um ano e muda no rodapé.
- Pixel ou Analytics só podem carregar depois de conferir essa escolha (veja `public/marina-sdr/app.js`).
- Ao incluir um cookie novo, atualize a Política de Privacidade.
- As fontes vêm do próprio site (Fontsource), sem chamar o Google.
