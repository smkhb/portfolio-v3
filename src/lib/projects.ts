import type { CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'projects'>;

/** Ordem manual definida em `order`; sem `order`, vai para o fim. */
export const byOrder = (a: Project, b: Project) =>
  (a.data.order ?? Number.MAX_SAFE_INTEGER) - (b.data.order ?? Number.MAX_SAFE_INTEGER);
