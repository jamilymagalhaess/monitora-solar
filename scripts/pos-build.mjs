/**
 * Roda depois do `ng build` e finaliza a pasta de publicação:
 *  1. transforma rota/index.html em rota.html, para a URL sem barra final responder sem redirecionar;
 *  2. confere se todo link interno aponta para uma página que existe;
 *  3. gera sitemap.xml e robots.txt a partir das páginas realmente publicadas.
 *
 * Com --publicar, interrompe se WhatsApp ou domínio ainda não foram preenchidos.
 */
import {
  existsSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  rmdirSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { SITE, dominioConfigurado, whatsappConfigurado } from '../src/app/config/site.config.ts';

const pasta = join(import.meta.dirname, '../dist/monitora-solar/browser');
const erros = [];
const pendencias = [];

// Página vazia que o Angular gera para renderizar no navegador; aqui tudo já é prerenderizado.
rmSync(join(pasta, 'index.csr.html'), { force: true });

for (const item of readdirSync(pasta, { withFileTypes: true })) {
  const indice = join(pasta, item.name, 'index.html');
  if (item.isDirectory() && existsSync(indice)) {
    renameSync(indice, join(pasta, `${item.name}.html`));
    rmdirSync(join(pasta, item.name));
  }
}

const paginas = new Map(
  readdirSync(pasta)
    // O arquivo de verificação do Google Search Console não é uma página do site.
    .filter((arquivo) => arquivo.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(arquivo))
    .map((arquivo) => [
      arquivo === 'index.html' ? '/' : `/${arquivo.slice(0, -5)}`,
      readFileSync(join(pasta, arquivo), 'utf8'),
    ]),
);

if (!paginas.has('/') || !paginas.has('/404'))
  erros.push('Faltam index.html ou 404.html no build.');

for (const [caminho, html] of paginas) {
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"/g)) {
    const [destino, ancora] = href.split('#');
    const alvo = paginas.get(destino);
    if (!alvo) erros.push(`Link quebrado em ${caminho}: ${href}`);
    else if (ancora && !alvo.includes(`id="${ancora}"`))
      erros.push(`Âncora inexistente em ${caminho}: ${href}`);
  }
}

const indexaveis = [...paginas]
  .filter(([, html]) => !/<meta name="robots" content="noindex/.test(html))
  .map(([caminho]) => caminho)
  .sort();

let robots = 'User-agent: *\nAllow: /\n';
if (dominioConfigurado()) {
  const urls = indexaveis.map((caminho) => `  <url><loc>${SITE.dominio}${caminho}</loc></url>`);
  writeFileSync(
    join(pasta, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
  );
  robots += `\nSitemap: ${SITE.dominio}/sitemap.xml\n`;
} else {
  pendencias.push(
    '"dominio": sem ele não há sitemap.xml, canonical nem imagem de compartilhamento.',
  );
}
writeFileSync(join(pasta, 'robots.txt'), robots);

if (!whatsappConfigurado()) {
  pendencias.push('"whatsapp": os botões mostram um aviso em vez de abrir a conversa.');
}

console.log(`\nPáginas publicadas: ${indexaveis.join(', ')}`);
if (pendencias.length) {
  console.warn('\nPreencha em src/app/config/site.config.ts:');
  for (const pendencia of pendencias) console.warn(`  - ${pendencia}`);
}
if (process.argv.includes('--publicar') && pendencias.length) {
  erros.push('Build interrompido: há dados obrigatórios a preencher.');
}
if (erros.length) {
  console.error(`\n${erros.join('\n')}`);
  process.exit(1);
}
