# Portfolio

Portfolio pessoal: uma página com apresentação curta, links e lista de projetos, mais uma página por projeto. PT-BR e EN. Next.js com export estático, publicado no GitHub Pages (deploy automático a cada push na `main`).

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run test
npm run build   # gera out/
```

## Estrutura

- `src/components/HomePageView.tsx`: a home (foto, nome, bio, links e lista de projetos).
- `src/components/pages/ProjectDetailPage.tsx`: página de um projeto.
- `src/components/Header.tsx`: nome e seletor PT/EN (mantém a página equivalente ao trocar de idioma).
- `src/lib/site-content.ts`: textos PT/EN, links e rotas.
- `src/lib/detail-routes.tsx`: gera as rotas de projeto por idioma; cada `page.tsx` só reexporta.
- `content/projects/<pt|en>/`: um `.md` por projeto e idioma, ordenados pelo nome do arquivo.
- `public/`: currículo PT-BR e resume EN.

Rotas: PT usa `/` e `/projetos/<slug>`; EN usa `/en` e `/en/projects/<slug>`.

## Novo projeto

Crie `content/projects/pt/NN-project-<slug>.md` e o equivalente em `content/projects/en/`, com o mesmo `slug`:

```yaml
---
slug: "meu-projeto"
title: "Nome do projeto"
summary: "Uma ou duas frases; aparece na home."
context: "Contexto"
challenge: "Problema"
role: "O que você fez"
outcome: "Resultado"
stack: ["NestJS", "TypeScript"]
links:
  - kind: repository   # repository | demo | article | external
    label: "Repositório do projeto"
    href: "https://github.com/..."
---

Texto do projeto em Markdown.
```
