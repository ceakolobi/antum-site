<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/baee40bf-d1cd-43ea-8b7e-21bad55fc684

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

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

- Modelos: base Projetos PRIME (Metamove). A licença permite personalizar, publicar e prestar serviço, e proíbe vender o modelo em si.
- Formulário de contato: grava em `site_leads` no Supabase. Se não gravar, o site avisa e indica o WhatsApp.
- `SITE_URL` (opcional): endereço público usado nas prévias e no sitemap. Padrão `https://antum.com.br`.
- Voltar para o site antigo: tag `site-antigo-2026-12-27`.
- Depois do push, clicar em **Implantar** no app `siteantum` do EasyPanel.
