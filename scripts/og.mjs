#!/usr/bin/env node
/**
 * Gera as imagens de compartilhamento (Open Graph) do site.
 *
 *   pnpm og
 *
 * Saída:
 *   public/og.png     → PT, cargo "desenvolvedor backend / full-stack"
 *   public/og-en.png  → EN, cargo "backend / full-stack developer"
 *
 * A arte é desenhada em SVG e rasterizada com sharp. O texto é convertido em
 * contornos com fontkit a partir da iA Writer Mono instalada em
 * node_modules/@fontsource/ia-writer-mono, então a imagem não depende de fonte
 * no sistema nem de rede.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import * as fontkit from 'fontkit';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fontDir = join(root, 'node_modules/@fontsource/ia-writer-mono/files');
const fontFile = (weight) => join(fontDir, `ia-writer-mono-latin-${weight}-normal.woff2`);

const bold = fontkit.openSync(fontFile(700));
const regular = fontkit.openSync(fontFile(400));

const W = 1200;
const H = 630;
const M = 80;

const color = {
  paper: '#141414',
  ink: '#ececec',
  soft: '#a8a8a8',
  line: '#2c2c2c',
  accent: '#67caff',
};

/** Converte um texto em um único path SVG, posicionado em (x, baseline). */
function textPath(font, text, { x, y, size, tracking = 0 }) {
  const scale = size / font.unitsPerEm;
  const run = font.layout(text);
  let pen = 0;
  const parts = [];
  run.glyphs.forEach((glyph, i) => {
    const d = glyph.path.toSVG();
    if (d) {
      const gx = x + (pen + run.positions[i].xOffset) * scale;
      const gy = y - run.positions[i].yOffset * scale;
      parts.push(`<path d="${d}" transform="translate(${gx.toFixed(2)} ${gy.toFixed(2)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})"/>`);
    }
    pen += run.positions[i].xAdvance + tracking;
  });
  return { svg: parts.join(''), width: pen * scale };
}

function build({ role }) {
  const name = textPath(bold, 'Samuel Bernardo', { x: M, y: 300, size: 76 });
  const dot = `<circle cx="${M + 5}" cy="${372}" r="5" fill="${color.accent}"/>`;
  const roleText = textPath(regular, role, { x: M + 22, y: 381, size: 26 });
  const url = textPath(regular, 'samb.fyi', { x: W - M - 118, y: H - M + 6, size: 22 });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${color.paper}"/>
  <rect x="${M}" y="330" width="${W - M * 2}" height="1" fill="${color.line}"/>
  <g fill="${color.ink}">${name.svg}</g>
  ${dot}
  <g fill="${color.soft}">${roleText.svg}</g>
  <g fill="${color.soft}">${url.svg}</g>
</svg>`;
}

const targets = [
  { file: 'public/og.png', role: 'desenvolvedor backend / full-stack' },
  { file: 'public/og-en.png', role: 'backend / full-stack developer' },
];

for (const { file, role } of targets) {
  const svg = build({ role });
  const out = join(root, file);
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  writeFileSync(out, png);
  const { width, height } = await sharp(png).metadata();
  console.log(`${file}  ${width}x${height}  ${(png.length / 1024).toFixed(1)} kB`);
}
