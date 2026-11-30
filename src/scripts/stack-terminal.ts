/**
 * Anima a janela de terminal: digita o comando e revela as linhas uma a uma.
 * O texto final já está no HTML; sem JS ou com prefers-reduced-motion tudo
 * aparece pronto. Roda uma vez por carregamento.
 *
 * A lista é fixa. O script só mexe no texto do próprio item ativo e no `.tip`.
 */

import { reducedMotion, shuffle } from './scramble';

const MAX_MS = 1500;
const TYPE_MS = 300;

export function initStackTerminal(root: HTMLElement) {
  const lines = Array.from(root.querySelectorAll<HTMLElement>('.line'));
  const cmd = root.querySelector<HTMLElement>('[data-cmd]');
  const cursor = root.querySelector<HTMLElement>('[data-cursor]');
  const tip = root.querySelector<HTMLElement>('.tip');
  let played = false;

  const typeCommand = () => {
    if (!cmd) return Promise.resolve();
    const text = cmd.textContent ?? '';
    if (reducedMotion()) return Promise.resolve();

    return new Promise<void>((resolve) => {
      const frames = Math.max(1, Math.round(TYPE_MS / 40));
      let frame = 0;
      cmd.textContent = '';
      const tick = () => {
        frame += 1;
        cmd.textContent = text.slice(0, Math.ceil((text.length * frame) / frames));
        if (frame >= frames) {
          cmd.textContent = text;
          resolve();
          return;
        }
        window.setTimeout(tick, 40);
      };
      window.setTimeout(tick, 40);
    });
  };

  const play = async () => {
    if (played) return;
    played = true;

    if (reducedMotion()) {
      cursor?.remove();
      return;
    }

    root.dataset.animate = 'on';
    await typeCommand();

    const step = Math.max(20, (MAX_MS - TYPE_MS) / Math.max(1, lines.length));
    lines.forEach((line, i) => {
      window.setTimeout(() => line.classList.add('is-on'), i * step);
    });

    window.setTimeout(
      () => {
        lines.forEach((line) => line.classList.add('is-on'));
        cursor?.remove();
      },
      lines.length * step + 200,
    );
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          void play();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.15 },
  );

  observer.observe(root);

  if (!tip) return;

  const hint = tip.textContent ?? '';
  let active: HTMLElement | null = null;

  const show = (item: HTMLElement) => {
    if (active === item) return;
    active = item;

    const name = item.querySelector<HTMLElement>('[data-name]');
    if (name) void shuffle(name, name.textContent ?? '', 240);

    item.classList.add('is-active');
    tip.textContent = `→ ${item.dataset.desc ?? ''}`;
  };

  const clear = (item: HTMLElement) => {
    if (active !== item) return;
    active = null;
    item.classList.remove('is-active');
    tip.textContent = hint;
  };

  root.querySelectorAll<HTMLElement>('.item').forEach((item) => {
    item.addEventListener('mouseenter', () => show(item));
    item.addEventListener('focus', () => show(item));
    item.addEventListener('mouseleave', () => clear(item));
    item.addEventListener('blur', () => clear(item));
    item.addEventListener('click', () => show(item));
  });
}
