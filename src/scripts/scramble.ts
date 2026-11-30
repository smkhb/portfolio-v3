/**
 * Embaralha o texto de um elemento e resolve as letras da esquerda para a direita.
 * O texto final já está no HTML; a animação só troca o que aparece na tela.
 * Com prefers-reduced-motion: reduce, o texto final entra de uma vez.
 */

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789#$%&*+=<>/';

const FRAME_MS = 40;

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function scramble(el: HTMLElement, text: string, duration = 300, force = false): Promise<void> {
  const from = el.textContent ?? '';

  if (reducedMotion() || (!force && from === text)) {
    el.textContent = text;
    return Promise.resolve();
  }

  const frames = Math.max(1, Math.round(duration / FRAME_MS));
  const length = Math.max(from.length, text.length);
  let frame = 0;

  return new Promise((resolve) => {
    const tick = () => {
      frame += 1;
      const resolved = Math.ceil((length * frame) / frames);
      let out = '';

      for (let i = 0; i < length; i += 1) {
        const target = text[i] ?? '';
        if (i < resolved) out += target;
        else if (target === ' ') out += ' ';
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }

      el.textContent = out;

      if (frame >= frames) {
        el.textContent = text;
        resolve();
        return;
      }

      window.setTimeout(tick, FRAME_MS);
    };

    window.setTimeout(tick, FRAME_MS);
  });
}

/** Embaralha o próprio texto e termina nele: efeito de "sacudir" o nome do item. */
export function shuffle(el: HTMLElement, text: string, duration = 240): Promise<void> {
  return scramble(el, text, duration, true);
}

/** Embaralha para uma prévia e volta ao texto original quando o ponteiro ou o foco sai. */
export function scramblePreview(el: HTMLElement, preview: string, original: string) {
  let running = false;

  const run = async (text: string) => {
    if (running) return;
    running = true;
    await scramble(el, text, 240);
    running = false;
  };

  return {
    enter: () => void run(preview),
    leave: () => void run(original),
  };
}
