# React + Vite

## Conectar à API Ecoloop

O cliente usa `https://ecoloop-api-cknn.onrender.com` por padrão. Para desenvolvimento:

1. Copie `.env.example` para `.env`.
2. Preencha `VITE_API_KEY` com a chave `API_KEY` configurada no backend.
3. Execute `npm run dev`.

Para outra instância, defina `VITE_API_BASE_URL`. O backend exige o cabeçalho `x-api-key` nas rotas `/api`; as listagens usam `GET /api/ecopontos?cidade=...` e `GET /api/categorias`.

**Atenção:** variáveis `VITE_*` são incluídas no código enviado ao navegador e não são segredos. Não use uma chave privilegiada no frontend. Para produção, prefira um proxy/backend próprio ou ajuste o backend para permitir rotas públicas sem uma chave privada.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## API EcoLoop

The browser calls the same-origin `/api` route. In development, the Vite server proxies those calls; in production, `server.js` serves the built app and proxies API requests. The API key is read only by the server-side proxy and is never read through `import.meta.env` or sent to the browser. Use `API_KEY` for new deployments; `VITE_API_KEY` is accepted server-side for compatibility with existing Render settings.

For local development, copy `.env.example` to `.env.local` and set `API_KEY` there. `.env.local` is ignored by Git. For Render, deploy with `render.yaml` as a Web Service and set `API_KEY` in the service's Environment settings. Migrate away from the `VITE_API_KEY` name when convenient; never use `import.meta.env.VITE_API_KEY`.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
