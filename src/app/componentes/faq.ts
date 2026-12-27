import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Pergunta } from '../nucleo/tipos';
import { Acordeao } from './acordeao';

@Component({
  selector: 'app-faq',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Acordeao],
  template: `
    @for (item of perguntas(); track item.pergunta) {
      <app-acordeao [titulo]="item.pergunta">
        <p>{{ item.resposta }}</p>
      </app-acordeao>
    }
  `,
  styles: `
    :host {
      display: block;
      border-top: 1px solid var(--borda);
    }
    p {
      max-width: 65ch;
      margin: 0;
      color: var(--texto-suave);
    }
  `,
})
export class Faq {
  readonly perguntas = input.required<Pergunta[]>();
}
