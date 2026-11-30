export const routes = {
  pt: {
    home: '/',
    services: '/servicos',
    portfolio: '/portfolio',
    stack: '/stack',
    contact: '/contato',
  },
  en: {
    home: '/en',
    portfolio: '/en',
    stack: '/en/stack',
    contact: '/en/contact',
  },
} as const;

/** Same page in the other language, keyed by path without trailing slash. */
export const languageSwitch: Record<string, string> = {
  '/': '/en',
  '/servicos': '/en',
  '/portfolio': '/en',
  '/stack': '/en/stack',
  '/contato': '/en/contact',
  '/en': '/portfolio',
  '/en/stack': '/stack',
  '/en/contact': '/contato',
};

export const ui = {
  en: {
    skip: 'Skip to content',
    role: 'Software Developer',
    madeWith: 'Made with',
    switchTo: 'PT',
    nav: { portfolio: 'portfolio', stack: 'stack', contact: 'contact' },
  },
  pt: {
    skip: 'Ir para o conteúdo',
    role: 'Desenvolvedor',
    madeWith: 'Feito com',
    switchTo: 'EN',
    nav: { portfolio: 'portfólio', services: 'serviços', stack: 'stack', contact: 'contato' },
  },
};

export const isPt = (lang: string) => lang.startsWith('pt');
