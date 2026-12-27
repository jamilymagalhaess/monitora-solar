import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE, listaCidades } from '../config/site.config';
import { ATALHOS } from '../dados/inicio';
import { BotaoWhatsapp } from './botao-whatsapp';
import { Icone } from './icone';
import { Telefone } from './telefone';

/**
 * Abertura da página inicial, com a foto ao fundo passando por trás do cabeçalho transparente.
 * A foto é trocada em `imagens.destaque`, no site.config.ts. Sem ela, fica o fundo marinho.
 */
@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BotaoWhatsapp, Icone, Telefone],
  template: `
    @if (imagem; as foto) {
      <div class="fundo">
        <img
          [src]="foto.src"
          [alt]="foto.alt"
          [width]="foto.largura"
          [height]="foto.altura"
          fetchpriority="high"
        />
      </div>
    }
    <section class="container" aria-labelledby="titulo-hero">
      <div class="local">
        <span class="area">Atendimento em {{ cidades }}</span>
        <app-telefone />
      </div>
      <h1 id="titulo-hero">
        Seu sistema <span class="realce">solar</span> está funcionando como deveria?
      </h1>
      <p>
        Conectamos seu inversor à internet, configuramos o aplicativo e ajudamos a acompanhar a
        geração de energia em {{ cidades }}.
      </p>
      <div class="acoes">
        <app-botao-whatsapp texto="Agendar atendimento pelo WhatsApp" />
        <a class="botao botao-contorno" routerLink="/" fragment="servicos">Conhecer os serviços</a>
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
      <a class="descer" routerLink="/" fragment="monitoramento">
        <span class="so-leitor">Ir para o conteúdo da página</span>
        <span class="indicador"><app-icone nome="arrow-down" /></span>
      </a>
    </section>
    <svg class="curva" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0Q50 20 100 0V10H0z" />
    </svg>
  `,
  styles: `
    :host {
      --altura-curva: clamp(1.25rem, 3vw, 3.25rem);
      position: relative;
      display: block;
      overflow: hidden;
      margin-top: calc(-1 * var(--altura-cabecalho));
      padding-bottom: var(--altura-curva);
      background: var(--marinho);
      color: var(--branco);
    }
    .fundo {
      position: absolute;
      inset: 0;
    }
    /* Base em arco, abaixo da primeira tela: só aparece quando a pessoa rola a página. */
    .curva {
      position: absolute;
      inset: auto 0 -1px;
      width: 100%;
      height: var(--altura-curva);
      fill: var(--branco);
    }
    /* Escurece a foto para o texto e o menu continuarem legíveis sobre ela. */
    .fundo::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(rgb(16 36 59 / 0.86), rgb(16 36 59 / 0.8) 60%, var(--marinho));
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 62% 50%;
    }
    section {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: 100svh;
      padding-block: calc(var(--altura-cabecalho) + 1.5rem) 5.25rem;
    }
    .local {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      column-gap: 1.5rem;
      margin-bottom: 0.75rem;
    }
    .area {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
    }
    .area::before {
      content: '';
      width: 2rem;
      height: 3px;
      background: var(--amarelo);
    }
    h1 {
      max-width: 13ch;
      margin: 0 0 1.25rem;
      font-size: clamp(2.35rem, 1.5rem + 3.4vw, 4.1rem);
      line-height: 1.08;
    }
    .realce {
      color: var(--amarelo);
    }
    p {
      max-width: 46ch;
      margin: 0 0 1.75rem;
      font-size: 1.125rem;
    }
    .acoes {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    ul {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin: 2.25rem 0 0;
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
      border: 1px solid rgb(255 255 255 / 0.55);
      border-radius: var(--raio);
      background: rgb(16 36 59 / 0.6);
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
        background: rgb(16 36 59 / 0.8);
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
      font-size: 1.6rem;
    }
    .descer {
      position: absolute;
      bottom: 1rem;
      left: 50%;
      margin-left: -1.5rem;
      color: inherit;
    }
    .indicador {
      display: grid;
      place-items: center;
      width: 3rem;
      height: 3rem;
      border: 2px solid rgb(255 255 255 / 0.8);
      border-radius: 50%;
      transition: background-color var(--duracao) var(--curva);
    }
    @media (hover: hover) {
      .descer:hover .indicador {
        background: rgb(255 255 255 / 0.16);
      }
    }
    @media (max-width: 599px) {
      .area {
        gap: 0.6rem;
        font-size: 0.9rem;
      }
      .area::before {
        width: 1.25rem;
      }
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
        padding: 1.2rem 1.35rem;
      }
    }
    @media (min-width: 1000px) {
      /* A foto ocupa o lado direito e se dissolve no marinho atrás do texto. */
      .fundo {
        left: 18%;
      }
      .fundo::after {
        background:
          linear-gradient(rgb(16 36 59 / 0.75), transparent 9rem),
          linear-gradient(transparent 60%, rgb(16 36 59 / 0.92)),
          linear-gradient(
            90deg,
            var(--marinho),
            rgb(16 36 59 / 0.92) 28%,
            rgb(16 36 59 / 0.7) 50%,
            rgb(16 36 59 / 0.12) 75%
          );
      }
      img {
        object-position: 75% 50%;
      }
    }
    /* Notebooks com tela baixa: compacta para a seta caber na primeira tela. */
    @media (min-width: 1000px) and (max-height: 779px) {
      section {
        padding-block: calc(var(--altura-cabecalho) + 0.5rem) 4.5rem;
      }
      .local {
        margin-bottom: 0.25rem;
      }
      h1 {
        margin-bottom: 0.75rem;
        font-size: clamp(2.35rem, 7.2vh, 3.4rem);
      }
      p {
        max-width: 60ch;
        margin-bottom: 1.1rem;
        font-size: 1.05rem;
      }
      ul {
        margin-top: 1.25rem;
      }
      .atalho {
        flex-direction: row;
        align-items: center;
        padding-block: 0.9rem;
      }
      .descer {
        bottom: 0.75rem;
      }
    }
  `,
})
export class Hero {
  protected readonly cidades = listaCidades();
  protected readonly atalhos = ATALHOS;
  protected readonly imagem = SITE.imagens.destaque;
}
