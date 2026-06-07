import type { LucideIcon } from "lucide-react";
import {
  Coffee,
  Globe,
  Smartphone,
  Database,
  Cpu,
  Boxes,
  GitBranch,
  Layers,
  Cloud,
  ShieldCheck,
  Braces,
  MessageSquare,
  Wallet,
  GraduationCap,
  Bot,
  Terminal,
  Palette,
  ShoppingBag,
  FileCode2,
  Target,
  BarChart3,
} from "lucide-react";

export type Category = {
  slug: string;
  name: string;
  description: string;
  topics: number;
  posts: number;
  icon: LucideIcon;
  /** Tailwind gradient classes for the icon badge */
  gradient: string;
};

export type Topic = {
  id: number;
  title: string;
  category: string;
  categoryColor: string;
  author: string;
  avatarColor: string;
  replies: number;
  views: number;
  likes: number;
  /** Human readable relative time */
  lastActivity: string;
  solved?: boolean;
  hot?: boolean;
  tags: string[];
};

export type Contributor = {
  name: string;
  handle: string;
  points: number;
  answers: number;
  avatarColor: string;
};

export type Tag = {
  name: string;
  count: number;
};

export const categories: Category[] = [
  {
    slug: "java",
    name: "Java",
    description: "Linguagem, JVM, frameworks e o coração da comunidade.",
    topics: 153487,
    posts: 612940,
    icon: Coffee,
    gradient: "from-coffee-500 to-coffee-600",
  },
  {
    slug: "front-end",
    name: "Front-end",
    description: "HTML, CSS, React, Angular, Vue e tudo do navegador.",
    topics: 64900,
    posts: 248110,
    icon: Globe,
    gradient: "from-sky-500 to-blue-600",
  },
  {
    slug: "geral",
    name: "Assuntos Gerais",
    description: "Carreira, bate-papo, off-topic e a vida de dev.",
    topics: 81390,
    posts: 301220,
    icon: MessageSquare,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    slug: "mobile",
    name: "Mobile",
    description: "Android, iOS, Flutter, React Native e apps em geral.",
    topics: 10272,
    posts: 39880,
    icon: Smartphone,
    gradient: "from-emerald-500 to-green-600",
  },
  {
    slug: "banco-de-dados",
    name: "Banco de Dados",
    description: "SQL, NoSQL, modelagem, performance e JPA/Hibernate.",
    topics: 22140,
    posts: 88410,
    icon: Database,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    slug: "programacao",
    name: "Programação",
    description: "Algoritmos, lógica, boas práticas e outras linguagens.",
    topics: 17462,
    posts: 72030,
    icon: Braces,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    slug: "arquitetura",
    name: "Arquitetura",
    description: "Microsserviços, DDD, padrões e design de sistemas.",
    topics: 9120,
    posts: 41260,
    icon: Layers,
    gradient: "from-indigo-500 to-brand-600",
  },
  {
    slug: "devops",
    name: "DevOps & Cloud",
    description: "Docker, Kubernetes, CI/CD, AWS, Azure e GCP.",
    topics: 7340,
    posts: 28990,
    icon: Cloud,
    gradient: "from-cyan-500 to-teal-600",
  },
];

export const latestTopics: Topic[] = [
  {
    id: 1,
    title: "Como injetar dependências com Spring Boot 3 sem usar @Autowired no campo?",
    category: "Java",
    categoryColor: "bg-coffee-500",
    author: "marina.dev",
    avatarColor: "from-coffee-400 to-coffee-600",
    replies: 12,
    views: 482,
    likes: 24,
    lastActivity: "há 4 min",
    hot: true,
    tags: ["spring-boot", "injeção-de-dependência"],
  },
  {
    id: 2,
    title: "Erro de hidratação no Next.js 15 com componentes de data — alguém já resolveu?",
    category: "Front-end",
    categoryColor: "bg-sky-500",
    author: "lucas_front",
    avatarColor: "from-sky-400 to-blue-600",
    replies: 8,
    views: 310,
    likes: 15,
    lastActivity: "há 11 min",
    tags: ["next.js", "react", "hidratação"],
  },
  {
    id: 3,
    title: "Qual a melhor estratégia de índices para uma tabela com 50 milhões de linhas?",
    category: "Banco de Dados",
    categoryColor: "bg-amber-500",
    author: "dba_carla",
    avatarColor: "from-amber-400 to-orange-600",
    replies: 21,
    views: 1290,
    likes: 47,
    lastActivity: "há 23 min",
    solved: true,
    tags: ["postgresql", "performance", "índices"],
  },
  {
    id: 4,
    title: "Migrar monolito Java para microsserviços: por onde começar em 2026?",
    category: "Arquitetura",
    categoryColor: "bg-indigo-500",
    author: "rafa.arq",
    avatarColor: "from-indigo-400 to-brand-600",
    replies: 34,
    views: 2105,
    likes: 88,
    lastActivity: "há 38 min",
    hot: true,
    tags: ["microsserviços", "ddd", "java"],
  },
  {
    id: 5,
    title: "Flutter vs React Native para um app de delivery — prós e contras?",
    category: "Mobile",
    categoryColor: "bg-emerald-500",
    author: "ju.mobile",
    avatarColor: "from-emerald-400 to-green-600",
    replies: 17,
    views: 760,
    likes: 31,
    lastActivity: "há 52 min",
    tags: ["flutter", "react-native"],
  },
  {
    id: 6,
    title: "Como configurar pipeline de CI/CD com GitHub Actions e deploy na AWS ECS?",
    category: "DevOps & Cloud",
    categoryColor: "bg-cyan-500",
    author: "ops.bruno",
    avatarColor: "from-cyan-400 to-teal-600",
    replies: 6,
    views: 421,
    likes: 19,
    lastActivity: "há 1 h",
    tags: ["github-actions", "aws", "ci-cd"],
  },
];

export const popularTopics: Topic[] = [
  {
    id: 101,
    title: "Qual a diferença entre var, let e const no JavaScript?",
    category: "Front-end",
    categoryColor: "bg-sky-500",
    author: "lucas_front",
    avatarColor: "from-sky-400 to-blue-600",
    replies: 148,
    views: 1284300,
    likes: 920,
    lastActivity: "clássico",
    solved: true,
    tags: ["javascript", "es6"],
  },
  {
    id: 102,
    title: "Como ler um arquivo linha a linha em Python?",
    category: "Programação",
    categoryColor: "bg-rose-500",
    author: "ana.dev",
    avatarColor: "from-amber-400 to-orange-600",
    replies: 96,
    views: 842100,
    likes: 610,
    lastActivity: "clássico",
    solved: true,
    tags: ["python", "arquivos"],
  },
  {
    id: 103,
    title: "Como desfazer o último commit no Git sem perder o código?",
    category: "Programação",
    categoryColor: "bg-rose-500",
    author: "diego.code",
    avatarColor: "from-violet-400 to-purple-600",
    replies: 73,
    views: 503400,
    likes: 488,
    lastActivity: "clássico",
    solved: true,
    tags: ["git", "versionamento"],
  },
  {
    id: 104,
    title: "Como centralizar uma div na vertical e horizontal com Flexbox?",
    category: "Front-end",
    categoryColor: "bg-sky-500",
    author: "helena.j",
    avatarColor: "from-rose-400 to-pink-600",
    replies: 64,
    views: 389200,
    likes: 402,
    lastActivity: "clássico",
    solved: true,
    tags: ["css", "flexbox"],
  },
  {
    id: 105,
    title: "Como converter um inteiro para String em Java?",
    category: "Java",
    categoryColor: "bg-coffee-500",
    author: "doc.classico",
    avatarColor: "from-coffee-400 to-coffee-600",
    replies: 51,
    views: 274900,
    likes: 318,
    lastActivity: "clássico",
    solved: true,
    tags: ["java", "string"],
  },
];

export const topContributors: Contributor[] = [
  { name: "Marina Souza", handle: "marina.dev", points: 48210, answers: 1320, avatarColor: "from-coffee-400 to-coffee-600" },
  { name: "Diego Lima", handle: "diego.code", points: 39870, answers: 1104, avatarColor: "from-violet-400 to-purple-600" },
  { name: "Carla Nunes", handle: "dba_carla", points: 33150, answers: 902, avatarColor: "from-amber-400 to-orange-600" },
  { name: "Rafael Arruda", handle: "rafa.arq", points: 28640, answers: 781, avatarColor: "from-indigo-400 to-brand-600" },
  { name: "Helena Reis", handle: "helena.j", points: 21030, answers: 655, avatarColor: "from-rose-400 to-pink-600" },
];

export const trendingTags: Tag[] = [
  { name: "javascript", count: 8421 },
  { name: "react", count: 6390 },
  { name: "python", count: 5980 },
  { name: "typescript", count: 4120 },
  { name: "docker", count: 3870 },
  { name: "css", count: 3540 },
  { name: "git", count: 3110 },
  { name: "node.js", count: 2980 },
  { name: "spring-boot", count: 2440 },
  { name: "postgresql", count: 2210 },
  { name: "go", count: 1870 },
  { name: "aws", count: 1650 },
];

export const communityStats = {
  members: 412000,
  topics: 489540,
  posts: 1840220,
  online: 1284,
};

export type ProjectMockup = "browser" | "mobile" | "terminal" | "editor";

export type Project = {
  id: number;
  name: string;
  description: string;
  author: string;
  avatarColor: string;
  /** Rótulo do tipo de projeto: "Web App", "Open source", "Mobile"… */
  type: string;
  stack: string[];
  stars: number;
  forks: number;
  icon: LucideIcon;
  /** Gradiente da capa do card */
  gradient: string;
  /** Estilo do "screenshot" gerado na capa */
  mockup: ProjectMockup;
  /** Tempo relativo de publicação (exibição) */
  postedAt: string;
  featured?: boolean;
};

export const projectTypes = [
  "Web App",
  "Mobile",
  "Open source",
  "Automação",
  "Template",
  "Desktop",
] as const;

export const projects: Project[] = [
  {
    id: 1,
    name: "DevMenu",
    description:
      "Cardápio digital com QR Code e pedidos em tempo real para pequenos restaurantes e cafeterias.",
    author: "marina.dev",
    avatarColor: "from-coffee-400 to-coffee-600",
    type: "Web App",
    stack: ["Next.js", "Prisma", "PostgreSQL"],
    stars: 1240,
    forks: 184,
    icon: ShoppingBag,
    gradient: "from-orange-500 to-rose-600",
    mockup: "browser",
    postedAt: "há 2 dias",
    featured: true,
  },
  {
    id: 2,
    name: "FinTrack",
    description:
      "App open-source de finanças pessoais com metas, gráficos e leitura de comprovantes Pix.",
    author: "lucas_front",
    avatarColor: "from-sky-400 to-blue-600",
    type: "Mobile",
    stack: ["React Native", "Expo", "TypeScript"],
    stars: 2870,
    forks: 410,
    icon: Wallet,
    gradient: "from-emerald-500 to-teal-600",
    mockup: "mobile",
    postedAt: "há 5 dias",
  },
  {
    id: 3,
    name: "Codeflix",
    description:
      "Plataforma de cursos em vídeo criada para estudar arquitetura de microsserviços na prática.",
    author: "rafa.arq",
    avatarColor: "from-indigo-400 to-brand-600",
    type: "Open source",
    stack: ["Java", "Spring", "React"],
    stars: 3520,
    forks: 690,
    icon: GraduationCap,
    gradient: "from-violet-500 to-purple-600",
    mockup: "browser",
    postedAt: "há 1 semana",
  },
  {
    id: 4,
    name: "ZapBot Pix",
    description:
      "Bot que envia cobranças e confirma pagamentos Pix automaticamente direto no WhatsApp.",
    author: "ana.dev",
    avatarColor: "from-amber-400 to-orange-600",
    type: "Automação",
    stack: ["Python", "FastAPI", "Docker"],
    stars: 980,
    forks: 142,
    icon: Bot,
    gradient: "from-green-500 to-emerald-600",
    mockup: "terminal",
    postedAt: "há 1 dia",
  },
  {
    id: 5,
    name: "Lousa.dev",
    description:
      "Quadro branco colaborativo em tempo real para entrevistas técnicas e aulas de código.",
    author: "helena.j",
    avatarColor: "from-rose-400 to-pink-600",
    type: "Web App",
    stack: ["Vue", "WebSocket", "Canvas"],
    stars: 1610,
    forks: 233,
    icon: Palette,
    gradient: "from-pink-500 to-fuchsia-600",
    mockup: "browser",
    postedAt: "há 3 dias",
  },
  {
    id: 6,
    name: "Terminal Portfolio",
    description:
      "Template de portfólio com a cara de um terminal, totalmente navegável por comandos.",
    author: "diego.code",
    avatarColor: "from-violet-400 to-purple-600",
    type: "Template",
    stack: ["Astro", "TypeScript", "Tailwind"],
    stars: 2240,
    forks: 520,
    icon: Terminal,
    gradient: "from-slate-700 to-slate-900",
    mockup: "terminal",
    postedAt: "há 2 semanas",
  },
  {
    id: 7,
    name: "Snippets",
    description:
      "Gerenciador de snippets de código offline-first, com busca instantânea e atalhos globais.",
    author: "bruno.dev",
    avatarColor: "from-cyan-400 to-teal-600",
    type: "Desktop",
    stack: ["Electron", "TypeScript", "SQLite"],
    stars: 1880,
    forks: 197,
    icon: FileCode2,
    gradient: "from-cyan-500 to-blue-600",
    mockup: "editor",
    postedAt: "há 4 dias",
  },
  {
    id: 8,
    name: "Hábitos+",
    description:
      "App de rastreamento de hábitos com streaks, lembretes e gamificação para manter a constância.",
    author: "ju.mobile",
    avatarColor: "from-emerald-400 to-green-600",
    type: "Mobile",
    stack: ["Flutter", "Dart", "Firebase"],
    stars: 1320,
    forks: 158,
    icon: Target,
    gradient: "from-indigo-500 to-violet-600",
    mockup: "mobile",
    postedAt: "há 6 dias",
  },
  {
    id: 9,
    name: "PainelSUS",
    description:
      "Dashboard open data com indicadores públicos de saúde, filtros por município e exportação.",
    author: "carla.data",
    avatarColor: "from-amber-400 to-orange-600",
    type: "Web App",
    stack: ["React", "D3.js", "Node.js"],
    stars: 2050,
    forks: 312,
    icon: BarChart3,
    gradient: "from-blue-500 to-indigo-600",
    mockup: "browser",
    postedAt: "há 1 semana",
  },
];

export const otherIcons = { Cpu, Boxes, GitBranch, ShieldCheck };
