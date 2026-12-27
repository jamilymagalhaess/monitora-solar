import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, listaCidades, marcasComPagina } from '../config/site.config';
import { SERVICOS } from '../dados/inicio';
import { caminhoDaMarca } from '../dados/marcas';
import { BotaoWhatsapp } from './botao-whatsapp';
import { Logo } from './logo';

@Component({
  selector: 'app-rodape',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Logo, BotaoWhatsapp],
  template: `
    <footer>
      <div class="container grade">
        <div>
          <app-logo />
          <p>Suporte a sistemas de energia solar já instalados.</p>
        </div>
        <nav aria-label="Rodapé">
          <h2>Serviços e páginas</h2>
          <ul>
            @for (servico of servicos; track servico.slug) {
              <li>
                <a [routerLink]="['/', servico.slug]">{{ servico.titulo }}</a>
              </li>
            }
            <li><a routerLink="/marcas">Marcas</a></li>
            @for (marca of marcas; track marca.slug) {
              <li>
                <a [routerLink]="['/', marca.caminho]">Suporte {{ marca.nome }}</a>
              </li>
            }
            <li><a routerLink="/" fragment="duvidas">Dúvidas</a></li>
          </ul>
        </nav>
        <div>
          <h2>Área de atendimento</h2>
          <p>{{ cidades }}, {{ site.uf }}.<br />Outras localidades sob consulta.</p>
        </div>
        <div>
          <h2>Contato</h2>
          <app-botao-whatsapp texto="Falar no WhatsApp" />
          @if (site.email) {
            <p>
              <a [href]="'mailto:' + site.email">{{ site.email }}</a>
            </p>
          }
          @if (site.redesSociais.length) {
            <ul class="redes">
              @for (rede of site.redesSociais; track rede.url) {
                <li>
                  <a [href]="rede.url" target="_blank" rel="noopener">{{ rede.nome }}</a>
                </li>
              }
            </ul>
          }
        </div>
      </div>
      <div class="container aviso">
        <p>
          A {{ site.nome }} presta suporte independente. Não é assistência autorizada nem
          representante de fabricantes. Marcas citadas pertencem aos seus titulares.
        </p>
      </div>
    </footer>
  `,
  styles: `
    footer {
      padding-block: 3.5rem 2rem;
      background: var(--marinho);
      color: var(--texto-claro);
      font-size: 0.95rem;
    }
    app-logo {
      color: var(--branco);
    }
    .grade {
      display: grid;
      gap: 2.25rem;
    }
    h2 {
      margin: 0 0 0.75rem;
      color: var(--branco);
      font-size: 1rem;
      letter-spacing: 0;
    }
    p {
      margin: 0.75rem 0 0;
    }
    h2 + p {
      margin-top: 0;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li a {
      display: inline-flex;
      align-items: center;
      min-width: 2.75rem;
      min-height: 2.75rem;
    }
    a:not(.botao) {
      color: inherit;
      text-underline-offset: 0.2em;
    }
    a:not(.botao):hover {
      color: var(--amarelo);
    }
    .redes {
      margin-top: 0.75rem;
    }
    .aviso {
      margin-top: 2.5rem;
    }
    .aviso p {
      padding-top: 1.5rem;
      border-top: 1px solid rgb(255 255 255 / 0.18);
      font-size: 0.875rem;
    }
    @media (min-width: 600px) {
      .grade {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (min-width: 1000px) {
      .grade {
        grid-template-columns: 1.4fr 1.1fr 1fr 1fr;
      }
      footer {
        padding-bottom: 5rem;
      }
    }
  `,
})
export class Rodape {
  protected readonly site = SITE;
  protected readonly cidades = listaCidades();
  protected readonly servicos = SERVICOS;
  protected readonly marcas = marcasComPagina().map((marca) => ({
    ...marca,
    caminho: caminhoDaMarca(marca),
  }));
}
