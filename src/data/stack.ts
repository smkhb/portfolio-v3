/**
 * Fonte única da stack. /stack, /en/stack e o portfólio leem daqui para não
 * divergirem. `slug` é o nome da pasta mostrado no terminal.
 */

export type StackItem = {
  name: string;
  pt: string;
  en: string;
};

export type StackGroup = {
  slug: string;
  label: { pt: string; en: string };
  items: StackItem[];
};

export const stack: StackGroup[] = [
  {
    slug: 'backend',
    label: { pt: 'backend', en: 'backend' },
    items: [
      {
        name: 'TypeScript',
        pt: 'Linguagem de programação principal. JavaScript com tipagem estática',
        en: 'Main programming language. JavaScript with static typing',
      },
      {
        name: 'Node.js',
        pt: 'Runtime de JavaScript no servidor',
        en: 'Server-side JavaScript runtime',
      },
      {
        name: 'Bun',
        pt: 'Runtime e gerenciador de pacotes para JavaScript e TypeScript',
        en: 'Runtime and package manager for JavaScript and TypeScript',
      },
      {
        name: 'NestJS',
        pt: 'Framework para construir aplicações escaláveis no servidor',
        en: 'Framework for building scalable server-side applications',
      },
      {
        name: 'Fastify',
        pt: 'Framework web rápido e leve',
        en: 'Fast, lightweight web framework',
      },
      {
        name: 'Express',
        pt: 'Framework web minimalista para Node.js',
        en: 'Minimalist web framework for Node.js',
      },
      {
        name: 'Hono',
        pt: 'Framework web leve para qualquer runtime',
        en: 'Lightweight web framework for any runtime',
      },
      {
        name: 'PostgreSQL',
        pt: 'Sistema de gerenciamento de banco de dados relacional',
        en: 'Relational database management system',
      },
      {
        name: 'Prisma',
        pt: 'ORM com schema tipado e migrations',
        en: 'ORM with a typed schema and migrations',
      },
      {
        name: 'Drizzle',
        pt: 'ORM em TypeScript com queries SQL tipadas',
        en: 'TypeScript ORM with typed SQL queries',
      },
      {
        name: 'Zod',
        pt: 'Validação e parsing com segurança de tipos',
        en: 'Type-safe validation and parsing',
      },
      {
        name: 'JWT',
        pt: 'Autenticação stateless com tokens assinados',
        en: 'Stateless authentication with signed tokens',
      },
    ],
  },
  {
    slug: 'frontend',
    label: { pt: 'frontend', en: 'frontend' },
    items: [
      {
        name: 'React',
        pt: 'Biblioteca JavaScript para construir interfaces de usuário',
        en: 'JavaScript library for building user interfaces',
      },
      {
        name: 'Next.js',
        pt: 'Framework React para renderização no servidor e geração de sites estáticos',
        en: 'React framework for server rendering and static site generation',
      },
      {
        name: 'Astro',
        pt: 'Sites estáticos e rápidos',
        en: 'Fast static sites',
      },
      {
        name: 'Tailwind CSS',
        pt: 'Framework CSS utility-first',
        en: 'Utility-first CSS framework',
      },
    ],
  },
  {
    slug: 'testes-e-devops',
    label: { pt: 'testes e devops', en: 'testing and devops' },
    items: [
      {
        name: 'Vitest',
        pt: 'Testes unitários e de integração em TypeScript',
        en: 'Unit and integration tests in TypeScript',
      },
      {
        name: 'Docker',
        pt: 'Plataforma de conteinerização',
        en: 'Containerization platform',
      },
      {
        name: 'Docker Compose',
        pt: 'Orquestração de containers em ambiente local',
        en: 'Container orchestration for local environments',
      },
      {
        name: 'GitHub Actions',
        pt: 'Automação de CI/CD',
        en: 'CI/CD automation',
      },
      {
        name: 'Cloudflare',
        pt: 'Hospedagem e DNS',
        en: 'Hosting and DNS',
      },
    ],
  },
  {
    slug: 'ferramentas',
    label: { pt: 'ferramentas', en: 'tools' },
    items: [
      {
        name: 'GitHub',
        pt: 'Código e controle de versão',
        en: 'Code and version control',
      },
      {
        name: 'Figma',
        pt: 'Design e protótipos',
        en: 'Design and prototypes',
      },
    ],
  },
];

/** Descrição do item no idioma pedido. */
export const describe = (item: StackItem, lang: 'pt' | 'en') => item[lang];
