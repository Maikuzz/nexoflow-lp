export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "Alta" | "Média" | "Baixa";

export interface DemoTask {
  id: string;
  area: "MÍDIA" | "OPERAÇÕES" | "COMERCIAL" | "MARKETING";
  title: string;
  assignee: string;
  date: string;
  status: TaskStatus;
  priority: TaskPriority;
}

export const NAV_LINKS = [
  { label: "Solução", href: "#solucao" },
  { label: "Recursos", href: "#recursos" },
  { label: "Planos", href: "#planos" },
  { label: "FAQ", href: "#faq" },
] as const;

export const HERO_PREVIEW_TASKS = [
  {
    title: "Revisar proposta comercial",
    statusLabel: "Em andamento",
    tone: "mint" as const,
  },
  {
    title: "Aprovar pauta de conteúdo",
    statusLabel: "A fazer",
    tone: "offwhite" as const,
  },
  {
    title: "Enviar relatório semanal",
    statusLabel: "Concluída",
    tone: "lime" as const,
  },
];

export const PROBLEM_CARDS = [
  {
    index: "01 /",
    title: "Tarefas espalhadas",
    description:
      "Pedidos ficam em conversas, e-mails e planilhas. A equipe perde tempo procurando a versão certa.",
  },
  {
    index: "02 /",
    title: "Prazos sem visibilidade",
    description:
      "O atraso só aparece quando alguém cobra. Sem uma visão comum, fica difícil reorganizar a semana.",
  },
  {
    index: "03 /",
    title: "Responsáveis indefinidos",
    description:
      "Quando ninguém sabe quem deve agir, o trabalho para ou duas pessoas fazem a mesma coisa.",
  },
] as const;

export const SOLUTION_STEPS = [
  {
    step: "01",
    title: "Registre a demanda",
    description: "Crie a tarefa com contexto e prazo.",
  },
  {
    step: "02",
    title: "Defina quem faz",
    description: "Atribua um responsável e organize a prioridade.",
  },
  {
    step: "03",
    title: "Acompanhe até a entrega",
    description: "Mude o status e veja o que ainda precisa de atenção.",
  },
] as const;

export const FEATURE_CARDS = [
  {
    tag: "01 / ORGANIZAÇÃO",
    title: "Quadro de tarefas",
    description:
      "Arraste tarefas entre etapas e veja onde o trabalho está parado.",
  },
  {
    tag: "02 / RESPONSABILIDADE",
    title: "Prazos e responsáveis",
    description:
      "Mostre quem cuida de cada tarefa e quando ela precisa ficar pronta.",
  },
  {
    tag: "03 / PRIORIDADE",
    title: "Filtros por prioridade",
    description: "Separe o que é urgente do que pode esperar.",
  },
  {
    tag: "04 / VISIBILIDADE",
    title: "Painel da equipe",
    description: "Acompanhe tarefas em aberto, em andamento e concluídas.",
  },
] as const;

export const INITIAL_DEMO_TASKS: DemoTask[] = [
  {
    id: "t-1",
    area: "MÍDIA",
    title: "Aprovar pauta de conteúdo",
    assignee: "Joana",
    date: "18 jun",
    status: "todo",
    priority: "Média",
  },
  {
    id: "t-2",
    area: "OPERAÇÕES",
    title: "Organizar pedidos do mês",
    assignee: "Caio",
    date: "21 jun",
    status: "todo",
    priority: "Baixa",
  },
  {
    id: "t-3",
    area: "COMERCIAL",
    title: "Revisar proposta comercial",
    assignee: "Lia",
    date: "17 jun",
    status: "in_progress",
    priority: "Alta",
  },
  {
    id: "t-4",
    area: "MARKETING",
    title: "Atualizar página de serviços",
    assignee: "Rafa",
    date: "20 jun",
    status: "in_progress",
    priority: "Média",
  },
  {
    id: "t-5",
    area: "OPERAÇÕES",
    title: "Enviar relatório semanal",
    assignee: "Bia",
    date: "14 jun",
    status: "done",
    priority: "Média",
  },
  {
    id: "t-6",
    area: "MARKETING",
    title: "Publicar catálogo de junho",
    assignee: "Joana",
    date: "13 jun",
    status: "done",
    priority: "Baixa",
  },
];

export const PRICING_PLANS = [
  {
    id: "essencial",
    name: "Essencial",
    price: "R$ 39",
    subtitle: "Para organizar a rotina",
    teamSizeOption: "Até 5 pessoas",
    highlighted: false,
  },
  {
    id: "equipe",
    name: "Equipe",
    price: "R$ 89",
    subtitle: "Para dividir o trabalho",
    teamSizeOption: "6 a 15 pessoas",
    highlighted: true,
  },
  {
    id: "negocios",
    name: "Negócios",
    price: "R$ 169",
    subtitle: "Para coordenar várias áreas",
    teamSizeOption: "16 a 40 pessoas",
    highlighted: false,
  },
] as const;

export const PRICING_ROWS = [
  {
    label: "Pessoas na equipe",
    values: ["Até 5", "Até 15", "Até 40"],
  },
  {
    label: "Projetos ativos",
    values: ["Até 3", "Até 15", "Sem limite"],
  },
  {
    label: "Quadro, prazos e responsáveis",
    values: ["Incluído", "Incluído", "Incluído"],
  },
  {
    label: "Filtros por prioridade",
    values: ["—", "Incluído", "Incluído"],
  },
  {
    label: "Painel com indicadores",
    values: ["—", "Incluído", "Incluído"],
  },
] as const;

export const TESTIMONIALS = [
  {
    badge: "DEMONSTRAÇÃO / NÃO É UM RELATO REAL",
    quote:
      "“A equipe deixou de procurar tarefas no chat e passou a revisar as prioridades no quadro antes de começar o dia.”",
    author: "Marina S.",
    role: "Coordenação de operações · Persona fictícia",
  },
  {
    badge: "DEMONSTRAÇÃO / NÃO É UM RELATO REAL",
    quote:
      "“Na reunião de segunda, seria mais fácil ver quem está com cada entrega e reorganizar os prazos com a equipe.”",
    author: "Rafael M.",
    role: "Sócio de agência · Persona fictícia",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Para quem é o NexoFlow?",
    answer:
      "Para pequenas empresas que precisam distribuir tarefas, acompanhar prazos e saber quem cuida de cada entrega.",
  },
  {
    question: "Posso organizar mais de um projeto?",
    answer:
      "Sim. Crie um quadro para cada projeto e consulte o limite de projetos ativos na tabela de planos.",
  },
  {
    question: "O preço é por pessoa?",
    answer:
      "Não. Na tabela ilustrativa, os valores são mensais por equipe, com limites de pessoas que variam por plano.",
  },
  {
    question: "O que acontece depois que eu enviar o formulário?",
    answer:
      "A solicitação serve para indicar seu interesse. Em um site publicado, o próximo passo seria um contato por e-mail para combinar a demonstração.",
  },
] as const;

export const TEAM_SIZE_OPTIONS = [
  "Até 5 pessoas",
  "6 a 15 pessoas",
  "16 a 40 pessoas",
  "Mais de 40 pessoas",
] as const;
