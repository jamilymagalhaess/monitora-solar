import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { SITE, dominioConfigurado, whatsappConfigurado } from '../config/site.config';
import type { Seo } from './tipos';
import { WhatsappService, preencherMensagem } from './whatsapp';

/** Aplica título, metadados e dados estruturados a partir de `data.seo` de cada rota. */
@Injectable({ providedIn: 'root' })
export class SeoStrategy extends TitleStrategy {
  private readonly documento = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly whatsapp = inject(WhatsappService);

  override updateTitle(estado: RouterStateSnapshot): void {
    let rota: ActivatedRouteSnapshot = estado.root;
    while (rota.firstChild) rota = rota.firstChild;

    const seo = rota.data['seo'] as Seo | undefined;
    if (!seo) return;

    this.whatsapp.mensagemPagina.set(preencherMensagem(seo.mensagem));
    this.whatsapp.fecharAviso();

    this.documento.title = seo.titulo;
    this.meta.updateTag({ name: 'description', content: seo.descricao });
    this.meta.updateTag({ property: 'og:title', content: seo.titulo });
    this.meta.updateTag({ property: 'og:description', content: seo.descricao });
    this.definirRobots(!!seo.naoIndexar);

    // Sem domínio real, canonical e og:url ficam de fora para não apontar para o lugar errado.
    const url = dominioConfigurado() && !seo.naoIndexar ? `${SITE.dominio}/${seo.caminho}` : null;
    this.definirCanonical(url);
    this.definirOuRemover('og:url', url);
    this.definirOuRemover('og:image', dominioConfigurado() ? `${SITE.dominio}/og.png` : null);
    this.definirDadosEstruturados(seo, url);
  }

  private definirRobots(naoIndexar: boolean): void {
    if (naoIndexar) this.meta.updateTag({ name: 'robots', content: 'noindex' });
    else this.meta.removeTag('name="robots"');
  }

  private definirOuRemover(propriedade: string, conteudo: string | null): void {
    if (conteudo) this.meta.updateTag({ property: propriedade, content: conteudo });
    else this.meta.removeTag(`property="${propriedade}"`);
  }

  private definirCanonical(url: string | null): void {
    let link = this.documento.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.documento.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.documento.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private definirDadosEstruturados(seo: Seo, url: string | null): void {
    const grafo: object[] = [organizacao()];
    if (url && seo.trilha) {
      grafo.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.dominio}/` },
          { '@type': 'ListItem', position: 2, name: seo.trilha, item: url },
        ],
      });
    }

    let script = this.documento.getElementById('dados-estruturados');
    if (!script) {
      script = this.documento.createElement('script');
      script.id = 'dados-estruturados';
      script.setAttribute('type', 'application/ld+json');
      this.documento.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': grafo,
    }).replace(/</g, '\\u003c');
  }
}

/**
 * Organization, e não LocalBusiness: o negócio atende em domicílio e não tem endereço
 * público, que é um campo obrigatório para LocalBusiness no Google.
 */
function organizacao(): object {
  return {
    '@type': 'Organization',
    name: SITE.nome,
    description: SITE.descricao,
    areaServed: SITE.cidades.map((cidade) => ({
      '@type': 'City',
      name: cidade.nome,
      containedInPlace: { '@type': 'State', name: SITE.estado },
    })),
    ...(dominioConfigurado() && { url: `${SITE.dominio}/`, logo: `${SITE.dominio}/logo.png` }),
    ...(whatsappConfigurado() && { telephone: `+${SITE.whatsapp}` }),
    ...(SITE.email && { email: SITE.email }),
    ...(SITE.redesSociais.length && { sameAs: SITE.redesSociais.map((rede) => rede.url) }),
  };
}
