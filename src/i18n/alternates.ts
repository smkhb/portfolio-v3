/** Páginas equivalentes entre PT e EN. A home e /servicos não têm par. */
export const alternatePairs = [
  { pt: '/portfolio/', en: '/en/' },
  { pt: '/stack/', en: '/en/stack/' },
  { pt: '/contato/', en: '/en/contact/' },
] as const;

export function alternatesFor(pathname: string) {
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const pair = alternatePairs.find((p) => p.pt === normalized || p.en === normalized);
  if (!pair) return [];
  return [
    { hreflang: 'pt-BR', path: pair.pt },
    { hreflang: 'en', path: pair.en },
    { hreflang: 'x-default', path: pair.pt },
  ];
}
