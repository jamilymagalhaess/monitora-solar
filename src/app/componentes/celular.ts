import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Desenho de um aplicativo de monitoramento. Os números são apenas um exemplo. */
@Component({
  selector: 'app-celular',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure>
      <svg
        viewBox="0 0 340 540"
        role="img"
        aria-label="Exemplo de aplicativo de monitoramento, com a potência atual, a geração do dia e do mês e um gráfico de barras"
      >
        <circle class="mancha-azul" cx="105" cy="190" r="100" />
        <circle class="mancha-amarela" cx="225" cy="340" r="112" />
        <g transform="rotate(6 170 270)">
          <rect class="lateral" x="57" y="29" width="240" height="490" rx="36" />
          <rect class="corpo" x="48" y="24" width="240" height="490" rx="36" />
          <rect class="tela" x="56" y="32" width="224" height="474" rx="29" />
          <rect class="corpo" x="128" y="32" width="80" height="17" rx="8.5" />

          <text class="titulo" x="168" y="86">Geração de energia</text>

          <circle class="trilho" cx="168" cy="172" r="60" />
          <circle class="arco" cx="168" cy="172" r="60" pathLength="100" />
          <text class="potencia" x="168" y="175">4,8 kW</text>
          <text class="legenda" x="168" y="194">Potência atual</text>

          <rect class="caixa" x="72" y="256" width="91" height="56" rx="10" />
          <text class="legenda" x="117.500" y="277">Hoje</text>
          <text class="valor" x="117.500" y="298">27,4 kWh</text>
          <rect class="caixa" x="173" y="256" width="91" height="56" rx="10" />
          <text class="legenda" x="218.500" y="277">Mês</text>
          <text class="valor" x="218.500" y="298">612 kWh</text>

          <path class="grade" d="M72 350h192M72 385h192M72 420h192M72 455h192" />
          @for (altura of barras; track $index) {
            <rect
              class="barra"
              [attr.x]="76 + $index * 17.2"
              [attr.y]="455 - altura"
              width="11"
              [attr.height]="altura"
              rx="2.5"
            />
          }
          <rect class="inicio" x="133" y="488" width="70" height="4" rx="2" />
        </g>
      </svg>
      <figcaption>Tela ilustrativa</figcaption>
    </figure>
  `,
  styles: `
    :host {
      display: block;
    }
    figure {
      width: 16.5rem;
      max-width: 100%;
      margin: 0 auto;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
      filter: drop-shadow(0 14px 18px rgb(16 36 59 / 0.22));
    }
    figcaption {
      margin-top: 0.25rem;
      color: var(--texto-suave);
      font-size: 0.875rem;
      text-align: center;
    }
    text {
      fill: var(--branco);
      font-family: inherit;
      text-anchor: middle;
    }
    .mancha-azul {
      fill: #e3ebf7;
    }
    .mancha-amarela {
      fill: #fdf1d3;
    }
    .lateral {
      fill: #8b97a8;
    }
    .corpo {
      fill: #0a1524;
    }
    .tela {
      fill: var(--marinho);
    }
    .titulo {
      font-size: 15px;
      font-weight: 700;
    }
    .trilho,
    .arco {
      fill: none;
      stroke: #35a86b;
      stroke-width: 9;
    }
    .arco {
      stroke: var(--amarelo);
      stroke-dasharray: 62 38;
      stroke-dashoffset: -8;
      stroke-linecap: round;
    }
    .potencia {
      font-size: 25px;
      font-weight: 800;
    }
    .legenda {
      fill: var(--texto-claro);
      font-size: 11.5px;
    }
    .caixa {
      fill: var(--marinho-hover);
    }
    .valor {
      font-size: 15px;
      font-weight: 700;
    }
    .grade {
      stroke: rgb(255 255 255 / 0.14);
    }
    .barra {
      fill: var(--amarelo);
    }
    .inicio {
      fill: rgb(255 255 255 / 0.6);
    }
  `,
})
export class Celular {
  protected readonly barras = [22, 38, 54, 67, 49, 60, 74, 88, 70, 81, 96];
}
