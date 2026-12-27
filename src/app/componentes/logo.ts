import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../config/site.config';

/** Sol com raios de um lado e ondas de sinal do outro. */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="17" cy="23" r="6.5" class="sol" />
      <path class="raio" d="M17 33v4M9.9 30.1l-2.8 2.8M7 23H3M9.9 15.9l-2.8-2.8" />
      <path class="onda" d="M17 11.5a11.5 11.5 0 0 1 11.5 11.5M17 5a18 18 0 0 1 18 18" />
    </svg>
    <span class="texto">
      <span class="nome">{{ site.nome }}</span>
      <span class="assinatura">{{ site.assinatura }}</span>
    </span>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      color: inherit;
    }
    svg {
      flex: none;
      width: 2.5rem;
      height: 2.5rem;
      fill: none;
      stroke-width: 3;
      stroke-linecap: round;
    }
    .sol {
      fill: var(--amarelo);
    }
    .raio {
      stroke: var(--amarelo);
    }
    .onda {
      stroke: currentColor;
    }
    .texto {
      display: grid;
      line-height: 1.15;
    }
    .nome {
      font-size: 1.2rem;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .assinatura {
      font-size: 0.75rem;
      font-weight: 500;
      opacity: 0.8;
    }
  `,
})
export class Logo {
  protected readonly site = SITE;
}
