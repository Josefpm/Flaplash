// Regenera los estilos de Tailwind y los mete dentro de index.html.
// Uso (necesita Node.js): node actualizar-estilos.mjs
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'flaplash-'));
const input = join(dir, 'in.css');
const output = join(dir, 'out.css');
writeFileSync(input, '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n');
execSync(`npx --yes tailwindcss@3.4 -c "${join(here, 'tailwind.config.js')}" -i "${input}" -o "${output}" --minify`, { stdio: 'inherit' });

const file = join(here, 'index.html');
const html = readFileSync(file, 'utf8');
const css = readFileSync(output, 'utf8').trim();
const block = /\/\* tailwind:inicio \*\/[\s\S]*?\/\* tailwind:fin \*\//;
if (!block.test(html)) throw new Error('No encuentro el bloque /* tailwind:inicio */ en index.html');
writeFileSync(file, html.replace(block, () => `/* tailwind:inicio */${css}/* tailwind:fin */`));
console.log(`Estilos actualizados (${(css.length / 1024).toFixed(1)} KB)`);
