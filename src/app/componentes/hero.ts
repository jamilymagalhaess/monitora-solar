import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, listaCidades } from '../config/site.config';
import { ATALHOS } from '../dados/inicio';
import { BotaoWhatsapp } from './botao-whatsapp';
import { Icone } from './icone';
import { IlustracaoTelhado } from './ilustracao-telhado';

/** Abertura da página inicial. A foto é trocada em `imagens.destaque`, no site.config.ts. */
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BotaoWhatsapp, Icone, IlustracaoTelhado],
  template: `
    <section class="container" aria-labelledby="titulo-hero">
      <div class="abertura">
        <div>
          <h1 id="titulo-hero">Seu sistema solar está funcionando como deveria?</h1>
          <p>
            Conectamos seu inversor à internet, configuramos o aplicativo e ajudamos a acompanhar a
            geração de energia em {{ cidades }}.
          </p>
          <div class="acoes">
            <app-botao-whatsapp texto="Agendar atendimento pelo WhatsApp" />
            <a class="botao botao-contorno" routerLink="/" fragment="servicos"
              >Conhecer os serviços</a
            >
          </div>
        </div>
        <div class="foto">
          @if (imagem; as foto) {
            <img
              [src]="foto.src"
              [alt]="foto.alt"
              [width]="foto.largura"
              [height]="foto.altura"
              fetchpriority="high"
            />
          } @else {
            <app-ilustracao-telhado />
          }
        </div>
      </div>
      <nav aria-label="Atalhos para os serviços">
        <ul>
          @for (atalho of atalhos; track atalho.slug) {
            <li>
              <a class="atalho" [routerLink]="['/', atalho.slug]">
                <app-icone [nome]="atalho.icone" />
                <span>{{ atalho.titulo }}</span>
              </a>
            </li>
          }
        </ul>
      </nav>
    </section>
  `,
  styles: `
    :host {
      display: block;
      background: var(--marinho);
      color: var(--branco);
    }
    section {
      padding-block: var(--espaco-lg);
    }
    .abertura {
      display: grid;
      gap: var(--espaco-md);
    }
    h1 {
      margin: 0 0 1rem;
    }
    p {
      max-width: 48ch;
      margin: 0 0 1.75rem;
      color: var(--texto-claro);
      font-size: 1.125rem;
    }
    .acoes {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .foto {
      aspect-ratio: 16 / 9;
      overflow: hidden;
      border-radius: var(--raio);
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* Atalhos: só contorno, ícone e nome, para não competir com os cards de Serviços. */
    ul {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin: var(--espaco-md) 0 0;
      padding: 0;
      list-style: none;
    }
    .atalho {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      height: 100%;
      padding: 1rem;
      border: 1px solid var(--borda-forte);
      border-radius: var(--raio);
      color: inherit;
      font-weight: 700;
      line-height: 1.3;
      text-decoration: none;
      transition:
        transform var(--duracao) var(--curva),
        box-shadow var(--duracao) var(--curva),
        border-color var(--duracao) var(--curva),
        background-color var(--duracao) var(--curva);
    }
    @media (hover: hover) {
      .atalho:hover {
        border-color: var(--amarelo);
        box-shadow: 0 8px 20px rgb(0 0 0 / 0.3);
        transform: translateY(-4px);
      }
      /* Cobre o vão deixado pela subida, para o card não tremer com o mouse na borda de baixo. */
      .atalho:hover::after {
        content: '';
        position: absolute;
        inset: 100% 0 -6px;
      }
    }
    .atalho:active {
      border-color: var(--amarelo);
      background: var(--marinho-claro);
      box-shadow: none;
      transform: none;
    }
    .atalho app-icone {
      color: var(--amarelo);
      font-size: 1.35rem;
    }
    @media (max-width: 599px) {
      .acoes > * {
        width: 100%;
      }
    }
    @media (min-width: 900px) {
      ul {
        grid-template-columns: repeat(4, 1fr);
        gap: var(--espaco-sm);
      }
      .atalho {
        padding: 1.35rem;
      }
    }
    @media (min-width: 1000px) {
      .abertura {
        grid-template-columns: 1fr 1fr;
        align-items: center;
        gap: 4rem;
      }
      .foto {
        aspect-ratio: 4 / 3;
      }
    }
  `,
})
export class Hero {
  protected readonly cidades = listaCidades();
  protected readonly atalhos = ATALHOS;
  protected readonly imagem = SITE.imagens.destaque;
}
