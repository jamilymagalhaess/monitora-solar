/** Serve o build localmente como uma hospedagem estática: /rota abre rota.html e o resto recebe 404.html. */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const pasta = join(import.meta.dirname, '../dist/monitora-solar/browser');
const porta = Number(process.env.PORT ?? 4300);
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};
const arquivo = (caminho) => existsSync(caminho) && statSync(caminho).isFile();

createServer((req, res) => {
  let rota;
  try {
    rota = normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
  } catch {
    rota = '/404';
  }
  const base = join(pasta, rota === '/' ? 'index.html' : rota);
  const alvo = [base, `${base}.html`].find(arquivo);
  const final = alvo ?? join(pasta, '404.html');
  res.writeHead(alvo ? 200 : 404, {
    'Content-Type': tipos[extname(final)] ?? 'application/octet-stream',
  });
  createReadStream(final).pipe(res);
}).listen(porta, '127.0.0.1', () => console.log(`http://localhost:${porta}`));
