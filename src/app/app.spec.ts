import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { App } from './app';
import { appConfig } from './app.config';
import { routes } from './app.routes';
import { SITE, marcasComPagina } from './config/site.config';
import { SERVICOS, SITUACOES } from './dados/inicio';
import { paginaDaMarca } from './dados/marcas';
import { PAGINAS_SERVICO } from './dados/servicos';
import type { Seo } from './nucleo/tipos';

const caminhos = routes.map((rota) => rota.path);

describe('rotas', () => {
  it('têm título e descrição próprios', () => {
    const seos = routes
      .filter((rota) => rota.path !== '**')
      .map((rota) => rota.data!['seo'] as Seo);
    expect(new Set(seos.map((seo) => seo.titulo)).size).toBe(seos.length);
    expect(new Set(seos.map((seo) => seo.descricao)).size).toBe(seos.length);
  });

  it('existem para todos os slugs usados no conteúdo', () => {
    const slugs = [
      ...SERVICOS.map((servico) => servico.slug),
      ...SITUACOES.map((situacao) => situacao.slug),
      ...PAGINAS_SERVICO.flatMap((pagina) => pagina.relacionados),
      ...SITE.marcas.flatMap((marca) => paginaDaMarca(marca).relacionados),
    ];
    for (const slug of slugs) expect(caminhos).toContain(slug);
  });

  it('de marca só existem para marcas habilitadas com página própria', () => {
    const deMarca = caminhos.filter((caminho) => caminho?.startsWith('suporte-'));
    expect(deMarca).toEqual(marcasComPagina().map((marca) => `suporte-${marca.slug}`));
  });
});

describe('App', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: appConfig.providers }));

  it('mostra a página 404 e pede para não indexar endereços desconhecidos', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/nao-existe');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('não encontrada');
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
  });
});
