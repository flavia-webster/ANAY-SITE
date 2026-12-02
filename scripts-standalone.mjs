// Gera um único HTML autocontido (CSS, JS e fontes embutidos) para revisão.
import fs from 'node:fs';
import path from 'node:path';
const dist = 'dist';
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
html = html.replace(/url\((\/_astro\/[^)]+\.woff2?)\)/g, (_, f) => {
  const b = fs.readFileSync(path.join(dist, f)).toString('base64');
  return `url(data:font/woff2;base64,${b})`;
});
html = html.replace(/<script type="module" src="(\/_astro\/[^"]+\.js)"><\/script>/g, (_, f) =>
  `<script type="module">${fs.readFileSync(path.join(dist, f), 'utf8')}</script>`);
// Imagens: no arquivo único, sem srcset e com a imagem embutida
html = html.replace(/\s(srcset|sizes)="[^"]*"/g, '');
html = html.replace(/src="(\/img\/[^"]+)"/g, (_, f) => {
  const ext = path.extname(f).slice(1);
  const mime = ext === 'png' ? 'image/png' : 'image/webp';
  return `src="data:${mime};base64,${fs.readFileSync(path.join(dist, f)).toString('base64')}"`;
});
fs.mkdirSync('entrega', { recursive: true });
fs.writeFileSync('entrega/anay-home.html', html);
console.log('ok', (html.length / 1024).toFixed(0) + ' KB', /(\/_astro\/|"\/img\/)/.test(html) ? 'AINDA TEM REF EXTERNA' : 'autocontido');
