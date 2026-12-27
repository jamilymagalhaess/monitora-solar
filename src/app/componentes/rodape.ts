import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, listaCidades, marcasComPagina } from '../config/site.config';
import { SERVICOS } from '../dados/inicio';
import { caminhoDaMarca } from '../dados/marcas';
import { BotaoWhatsapp } from './botao-whatsapp';
import { Icone } from './icone';
import { Logo } from './logo';
import { Telefone } from './telefone';

@Component({
  selector: 'app-rodape',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Logo, Icone, BotaoWhatsapp, Telefone],
  template: `
    <footer>
      <div class="container grade">
        <div>
          <app-logo />
          <p>Suporte a sistemas de energia solar fotovoltaica já instalados.</p>
        </div>
        <nav aria-label="Rodapé">
          <h2>Serviços e páginas</h2>
          <ul class="paginas">
            @for (servico of servicos; track servico.slug) {
              <li>
                <a [routerLink]="['/', servico.slug]">{{ servico.titulo }}</a>
              </li>
            }
            <li><a routerLink="/servicos">Todos os serviços</a></li>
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
        <div id="contato">
          <h2>Contato</h2>
          <app-telefone class="telefone" />
          <app-botao-whatsapp texto="Falar no WhatsApp" />
          @if (site.email) {
            <p>
              <a [href]="'mailto:' + site.email">{{ site.email }}</a>
            </p>
          }
        </div>
      </div>
      <div class="container aviso">
        <div class="faixa">
          <p>
            A {{ site.nome }} presta suporte independente. Não é assistência autorizada nem
            representante de fabricantes. Marcas citadas pertencem aos seus titulares.
          </p>
          @if (site.redesSociais.length) {
            <ul class="redes" aria-label="Redes sociais">
              @for (rede of site.redesSociais; track rede.url) {
                <li>
                  <a [href]="rede.url" target="_blank" rel="noopener">
                    <app-icone [nome]="rede.icone" />
                    <span class="so-leitor">{{ rede.nome }} (abre em nova aba)</span>
                  </a>
                </li>
              }
            </ul>
          }
        </div>
      </div>
    </footer>
  `,
  styles: `
    footer {
      padding-block: 3.5rem 1.5rem;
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
      font-size: 1.05rem;
      letter-spacing: 0;
    }
    p {
      max-width: 34ch;
      margin: 0.9rem 0 0;
    }
    h2 + p {
      margin-top: 0;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .paginas {
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 1.5rem;
    }
    li a {
      display: inline-flex;
      align-items: center;
      min-width: 2.75rem;
      min-height: 2.75rem;
    }
    a {
      color: inherit;
      text-decoration-color: rgb(255 255 255 / 0.35);
      text-underline-offset: 0.3em;
      transition: color var(--duracao) var(--curva);
    }
    @media (hover: hover) {
      a:hover {
        color: var(--amarelo);
        text-decoration-color: currentColor;
      }
    }
    .telefone {
      display: block;
      margin: -0.5rem 0 0.5rem;
      font-size: 1.15rem;
    }
    .aviso {
      margin-top: 2.5rem;
    }
    .faixa {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem 2rem;
      padding-top: 1.25rem;
      border-top: 1px solid rgb(255 255 255 / 0.18);
    }
    .faixa p {
      flex: 1 1 18rem;
      max-width: none;
      margin: 0;
      font-size: 0.875rem;
    }
    .redes {
      display: flex;
      gap: 0.25rem;
    }
    .redes a {
      justify-content: center;
      font-size: 1.15rem;
    }
    @media (min-width: 700px) {
      .grade {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (min-width: 1200px) {
      .grade {
        grid-template-columns: 1.2fr 1.6fr 1fr auto;
        gap: 3rem;
      }
    }
    /* Espaço para o botão flutuante não encostar na última linha. */
    @media (min-width: 1360px) {
      footer {
        padding-bottom: 2.5rem;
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
