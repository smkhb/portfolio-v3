// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = 'https://samb.fyi';

/** Páginas equivalentes entre PT e EN. A home e /servicos não têm par. */
const pairs = [
  { pt: '/portfolio/', en: '/en/' },
  { pt: '/stack/', en: '/en/stack/' },
  { pt: '/contato/', en: '/en/contact/' },
];

/** @param {string} pathname */
const alternatesFor = (pathname) => {
  const pair = pairs.find((p) => p.pt === pathname || p.en === pathname);
  if (!pair) return [];
  return [
    { lang: 'pt-BR', url: new URL(pair.pt, site).href },
    { lang: 'en', url: new URL(pair.en, site).href },
    { lang: 'x-default', url: new URL(pair.pt, site).href },
  ];
};

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    sitemap({
      serialize(item) {
        const links = alternatesFor(new URL(item.url).pathname);
        return links.length ? { ...item, links } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
