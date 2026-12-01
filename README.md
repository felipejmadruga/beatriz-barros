# Portfólio — Beatriz Barros

Portfólio profissional desenvolvido com **Vite**, **React**, **TypeScript** e **CSS modular**.

## Estrutura do projeto

```text
├── public/
│   └── favicon.png           # Ícone da aba do navegador
├── src/
│   ├── assets/
│   │   └── apetite-cover.jpg # Capa do projeto Apetite
│   ├── components/           # Componentes da interface (Header, Hero, WorkSection, Modal, etc.)
│   ├── data/
│   │   └── projects.ts       # Lista de projetos e e-mail de contato
│   ├── styles/               # CSS modular separado por seção + responsivo
│   ├── types/
│   │   └── project.ts        # Tipagens TypeScript
│   ├── App.tsx               # Composição principal da página
│   └── main.tsx              # Ponto de entrada React
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Como rodar localmente

```bash
npm install
npm run dev
```

## Scripts disponíveis

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run typecheck`: valida os tipos TypeScript sem gerar arquivos
- `npm run build`: valida tipos e gera o build de produção em `dist/`
- `npm run preview`: visualiza localmente o build gerado em `dist/`

## Como publicar (Deploy)

Este projeto é compatível com **Vercel**, **Netlify** ou **Cloudflare Pages**:
- **Build command:** `npm run build`
- **Output directory:** `dist`

