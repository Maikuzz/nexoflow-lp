# NexoFlow — Landing Page

Landing page conceitual do **NexoFlow**, uma plataforma de gestão de tarefas, prazos e responsáveis voltada para pequenas empresas. O projeto foi construído a partir de um wireframe no Figma e publicado na Vercel com foco em clareza visual, responsividade e interatividade.

**Demo ao vivo:** [nexoflow-lp.vercel.app](https://nexoflow-lp.vercel.app)

---

## Principais funcionalidades

- **Navegação responsiva**: barra fixa com âncoras suaves para as seções e menu adaptável para dispositivos móveis.
- **Hero com prévia do produto**: proposta de valor acompanhada de um painel ilustrativo de tarefas e indicadores.
- **Apresentação estruturada**: seções dedicadas a *Problema*, *Solução* em 3 passos e *Funcionalidades*.
- **Dashboard interativo (Demonstração)**: quadro Kanban funcional com filtros por projeto/área e prioridade, criação rápida de novas tarefas e atualização de status ao clicar nos cards.
- **Tabela comparativa de planos**: planos *Essencial*, *Equipe* (em destaque) e *Negócios*, com seleção automática da faixa de equipe no formulário ao clicar em *Tenho interesse*.
- **FAQ e formulário de demonstração**: validação client-side e estado de confirmação imediata.

---

## Stack utilizada

- **Framework:** Next.js 16 (App Router) + React 19
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4
- **Tipografia:** `Space Grotesk` (display) e `Inter` (corpo) via `next/font/google`
- **Deploy:** Vercel

---

## Identidade visual

| Token | Hex | Uso |
| :--- | :--- | :--- |
| Forest | `#102821` | Fundo principal escuro e textos principais |
| Forest Soft | `#1c3b30` | Superfícies secundárias em fundo escuro |
| Lime Accent | `#d9fa79` | CTAs principais e destaques |
| Mint Surface | `#e3f2e9` | Cards de destaque e coluna recomendada |
| Off-white | `#f4f7f1` | Seções alternadas e campos de formulário |
| Emerald Brand | `#1b654e` | Rótulos de seção e tags |

---

## Estrutura do projeto

```text
src/
├── app/
│   ├── globals.css          # Tokens de tema e configuração Tailwind v4
│   ├── layout.tsx           # Fontes (Space Grotesk / Inter) e metadata
│   └── page.tsx             # Composição das seções da landing page
├── components/
│   └── landing/
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── ProblemSection.tsx
│       ├── SolutionSection.tsx
│       ├── FeaturesSection.tsx
│       ├── DashboardDemoSection.tsx
│       ├── PricingSection.tsx
│       ├── TestimonialsSection.tsx
│       ├── FaqSection.tsx
│       ├── ContactSection.tsx
│       └── Footer.tsx
└── data/
    └── landing-data.ts      # Conteúdo estruturado e dados iniciais do quadro
```

---

## Como executar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

### Scripts disponíveis

- `npm run dev` — inicia o ambiente de desenvolvimento
- `npm run build` — gera o build de produção
- `npm run start` — executa o build de produção
- `npm run lint` — executa a verificação com ESLint
