import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ICONES, type NomeIcone } from './icones';

/** Ícone decorativo. O texto ao lado é que dá o nome acessível. */
@Component({
  selector: 'app-icone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 24 24" [class.preenchido]="nome() === 'whatsapp'" focusable="false">
      @for (traco of tracos(); track traco) {
        <path [attr.d]="traco" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
      width: 1.25em;
      height: 1.25em;
    }
    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .preenchido {
      fill: currentColor;
      stroke: none;
    }
  `,
})
export class Icone {
  readonly nome = input.required<NomeIcone>();
  protected readonly tracos = computed<readonly string[]>(() => ICONES[this.nome()]);
}
