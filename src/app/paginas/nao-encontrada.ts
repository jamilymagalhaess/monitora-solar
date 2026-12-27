import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICOS } from '../dados/inicio';

@Component({
  selector: 'app-nao-encontrada',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="container secao">
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado ou sido digitado errado. Veja se um destes links ajuda:</p>
      <ul>
        @for (servico of servicos; track servico.slug) {
          <li>
            <a [routerLink]="['/', servico.slug]">{{ servico.titulo }}</a>
          </li>
        }
      </ul>
      <a class="botao botao-marinho" routerLink="/">Voltar ao início</a>
    </div>
  `,
  styles: `
    ul {
      margin: 0 0 2rem;
      padding-left: 1.2rem;
    }
    li a {
      display: inline-flex;
      align-items: center;
      min-height: 2.75rem;
    }
  `,
})
export class NaoEncontrada {
  protected readonly servicos = SERVICOS;
}
