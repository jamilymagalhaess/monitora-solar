import { Routes } from '@angular/router';
import { marcasComPagina } from './config/site.config';
import { SEO_INICIO, SEO_SERVICOS } from './dados/inicio';
import { SEO_MARCAS, paginaDaMarca } from './dados/marcas';
import { PAGINAS_SERVICO } from './dados/servicos';
import type { Seo } from './nucleo/tipos';

const SEO_404: Seo = {
  titulo: 'Página não encontrada | Monitora Solar',
  descricao: 'A página que você procura não existe ou mudou de endereço.',
  caminho: '404',
  mensagem: SEO_INICIO.mensagem,
  naoIndexar: true,
};

const naoEncontrada = () =>
  import('./paginas/nao-encontrada').then((modulo) => modulo.NaoEncontrada);

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    data: { seo: SEO_INICIO },
    loadComponent: () => import('./paginas/inicio').then((modulo) => modulo.Inicio),
  },
  {
    path: 'servicos',
    data: { seo: SEO_SERVICOS },
    loadComponent: () => import('./paginas/servicos').then((modulo) => modulo.Servicos),
  },
  {
    path: 'marcas',
    data: { seo: SEO_MARCAS },
    loadComponent: () => import('./paginas/marcas').then((modulo) => modulo.Marcas),
  },
  // Marcas desabilitadas ou sem página própria não geram rota: o endereço cai na página 404.
  ...[...PAGINAS_SERVICO, ...marcasComPagina().map(paginaDaMarca)].map((pagina) => ({
    path: pagina.slug,
    data: { seo: pagina.seo, pagina },
    loadComponent: () => import('./paginas/servico').then((modulo) => modulo.Servico),
  })),
  // Prerenderizada para virar o 404.html da hospedagem.
  { path: '404', data: { seo: SEO_404 }, loadComponent: naoEncontrada },
  { path: '**', data: { seo: SEO_404 }, loadComponent: naoEncontrada },
];
