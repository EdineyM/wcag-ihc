# WCAG na prática — Protótipo interativo

Protótipo interativo de acessibilidade web (WCAG) para o seminário de **Interação Humano-Computador (IHC0002 — UDESC)**. O próprio site é um exemplo de acessibilidade: HTML semântico, navegação por teclado, foco visível e alto contraste.

## ✨ O que tem aqui

**Demonstrações interativas** (seção "Exemplos"):
- **Verificador de contraste** — calcula a razão pela fórmula oficial da WCAG e mostra os vereditos AA/AAA.
- **Texto alternativo** — simula como um leitor de tela anunciaria a imagem em cada caso.
- **Semântica e teclado** — sinta a diferença entre um `<div>` clicável e um `<button>`.
- **Não dependa só da cor** — com simulador de daltonismo (deuteranopia).
- **Foco visível** — liga/desliga o anti-padrão `outline: none`.
- **Rótulo vs. placeholder**.

**Conteúdo do seminário:** Definição, História, Princípios (POUR), Aplicabilidade, Vantagens/Desvantagens, Conclusão e Referências (ABNT).

## 🛠 Stack

- [Next.js 14](https://nextjs.org) (App Router) + React 18
- TypeScript
- Tailwind CSS v3
- Sem bibliotecas de UI externas — tudo é HTML semântico + Tailwind

## ▶️ Rodar localmente

Pré-requisito: Node.js 18.18 ou superior.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Build de produção:

```bash
npm run build
npm start
```

## 🚀 Deploy na Vercel

### Opção A — GitHub + Vercel (recomendado)

1. Suba o projeto para um repositório no GitHub:
   ```bash
   git init
   git add .
   git commit -m "Protótipo WCAG — seminário IHC"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/wcag-ihc.git
   git push -u origin main
   ```
2. Acesse [vercel.com](https://vercel.com) → **Add New… → Project** → importe o repositório.
3. A Vercel detecta o Next.js automaticamente — clique em **Deploy**. Pronto.

### Opção B — Vercel CLI

```bash
npm i -g vercel
vercel          # primeira vez: faz login e cria o projeto (gera URL de preview)
vercel --prod   # publica em produção
```

## 📁 Estrutura

```
app/
  layout.tsx      # <html lang="pt-BR">, skip link, metadata
  page.tsx        # todas as seções do seminário
  globals.css     # tema, foco visível, prefers-reduced-motion
components/
  ui.tsx          # Section, DemoCard, CodeBlock, Verdict, Kbd
  ContrastChecker.tsx
  AltTextDemo.tsx
  KeyboardButtons.tsx
  ColorDemo.tsx
  FocusToggle.tsx
lib/
  contrast.ts     # cálculo de contraste (fórmula oficial da WCAG)
tailwind.config.ts
```

## ♿ Acessibilidade aplicada (útil para a arguição)

Este site pratica o que apresenta:

| Recurso | Critério WCAG |
|---|---|
| `lang="pt-BR"` declarado | 3.1.1 |
| Skip link "Pular para o conteúdo" | 2.4.1 |
| Foco visível forte em `:focus-visible` | 2.4.7 |
| Estrutura semântica (`header`, `nav`, `main`, `section`, `h1–h3`, listas) | 1.3.1 |
| Contraste alto (preto/branco/amarelo) | 1.4.3 |
| Status nunca só por cor (cor + ícone + texto) | 1.4.1 |
| Campos com `<label>` associado | 3.3.2 |
| `prefers-reduced-motion` respeitado | 2.3.3 |
| Regiões `aria-live` nas demos dinâmicas | 4.1.3 |

## 🔒 Segurança e versões

Fixado em **Next.js 14.2.35** (linha 14.2 com correções aplicadas). O `npm audit` ainda pode acusar avisos do Next relativos a recursos **não usados neste projeto** (Image Optimizer/`next/image`, middleware, i18n, CSP nonces) — em deploy na Vercel, o impacto prático é mínimo. Para usar a versão mais recente (muda para Next 16 / React 19, *breaking*), rode:

```bash
npm i next@latest react@latest react-dom@latest
npm i -D @types/react@latest @types/react-dom@latest
npm run build   # revalide após atualizar
```

## 📌 Nota

Material de estudo do seminário. Revise, entenda e adapte — você precisa conseguir explicar cada parte na arguição (itens 7 e 8 do enunciado).
