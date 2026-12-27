import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SITE } from '../config/site.config';
import { BotaoWhatsapp } from './botao-whatsapp';

/** Chamada no fim das páginas, com um recorte da foto da página inicial. */
@Component({
  selector: 'app-cta-final',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BotaoWhatsapp],
  template: `
    <section class="container" aria-labelledby="titulo-cta">
      <div class="cartao" [class.com-foto]="foto">
        @if (foto) {
          <div class="foto">
            <img
              [src]="foto.src"
              alt=""
              [width]="foto.largura"
              [height]="foto.altura"
              loading="lazy"
            />
          </div>
        }
        <div class="texto">
          <h2 id="titulo-cta">Precisa de <span>ajuda com</span> seu <span>sistema solar?</span></h2>
          <p>
            Conte o que está acontecendo e informe a marca do inversor. O orçamento vem antes do
            agendamento.
          </p>
        </div>
        <app-botao-whatsapp [texto]="botao()" />
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
      padding-bottom: 3.5rem;
      background: var(--gelo);
      --foco: var(--amarelo);
    }
    .cartao {
      display: grid;
      gap: 1.5rem;
      overflow: hidden;
      padding: 1.75rem 1.5rem;
      border-radius: 1rem;
      background: var(--marinho);
      color: var(--branco);
      box-shadow: var(--sombra-card);
    }
    .foto {
      position: relative;
      height: 9rem;
      margin: -1.75rem -1.5rem 0;
    }
    .foto::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(transparent 45%, var(--marinho));
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 70% 45%;
    }
    h2 {
      max-width: 19ch;
      margin: 0 0 0.5rem;
    }
    span {
      color: var(--amarelo);
    }
    p {
      max-width: 50ch;
      margin: 0;
      color: var(--texto-claro);
    }
    @media (min-width: 800px) {
      .cartao {
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: 2rem;
        padding: 2.25rem 2.5rem;
      }
      .com-foto {
        grid-template-columns: minmax(10rem, 1fr) 1.7fr auto;
      }
      .foto {
        align-self: stretch;
        height: auto;
        min-height: 100%;
        margin: -2.25rem 0 -2.25rem -2.5rem;
      }
      .foto::after {
        background: linear-gradient(90deg, transparent 45%, var(--marinho));
      }
      img {
        position: absolute;
        inset: 0;
      }
    }
  `,
})
export class CtaFinal {
  readonly botao = input('Falar no WhatsApp');
  protected readonly foto = SITE.imagens.destaque;
}
