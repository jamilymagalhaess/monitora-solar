import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from './icone';

@Component({
  selector: 'app-trilha',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icone],
  template: `
    <nav aria-label="Você está em">
      <ol>
        <li><a routerLink="/">Início</a></li>
        <li>
          <app-icone nome="chevron-right" /><span aria-current="page">{{ atual() }}</span>
        </li>
      </ol>
    </nav>
  `,
  styles: `
    ol {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin: 0 0 0.75rem;
      padding: 0;
      list-style: none;
      font-size: 0.925rem;
    }
    a {
      display: inline-flex;
      align-items: center;
      min-width: 2.75rem;
      min-height: 2.75rem;
    }
    li {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }
  `,
})
export class Trilha {
  readonly atual = input.required<string>();
}
