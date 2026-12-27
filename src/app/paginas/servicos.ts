import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BotaoWhatsapp } from '../componentes/botao-whatsapp';
import { CtaFinal } from '../componentes/cta-final';
import { Icone } from '../componentes/icone';
import { Trilha } from '../componentes/trilha';
import { ENTREGAS } from '../dados/inicio';

@Component({
  selector: 'app-servicos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Trilha, BotaoWhatsapp, CtaFinal, Icone],
  template: `
    <div class="topo">
      <div class="container">
        <app-trilha atual="Serviços" />
        <h1>O que você recebe em cada atendimento</h1>
        <p>
          Todos os serviços para o seu sistema fotovoltaico, a distância ou no local. O orçamento é
          informado antes do agendamento.
        </p>
        <app-botao-whatsapp />
      </div>
    </div>

    <section class="secao" aria-label="Lista de serviços">
      <ul class="container entregas">
        @for (entrega of entregas; track entrega.titulo) {
          <li>
            <h2>{{ entrega.titulo }}</h2>
            <p>{{ entrega.texto }}</p>
            <a class="link-toque" [routerLink]="['/', entrega.slug]"
              >Saber mais<span class="so-leitor"> sobre {{ entrega.titulo }}</span>
              <app-icone class="seta" nome="arrow-right"
            /></a>
          </li>
        }
      </ul>
    </section>

    <app-cta-final />
  `,
  styles: `
    app-cta-final {
      padding-top: 3.5rem;
    }
    .entregas {
      display: grid;
      column-gap: 4rem;
      margin-block: 0;
      list-style: none;
    }
    li {
      padding-block: 1.25rem 0.75rem;
      border-top: 1px solid var(--borda);
    }
    h2 {
      margin: 0 0 0.3rem;
      font-size: 1.2rem;
      letter-spacing: 0;
    }
    p {
      margin: 0 0 0.25rem;
      color: var(--texto-suave);
    }
    .topo p {
      color: inherit;
    }
    .link-toque {
      gap: 0.5rem;
      font-weight: 700;
    }
    @media (min-width: 800px) {
      .entregas {
        grid-template-columns: 1fr 1fr;
      }
    }
  `,
})
export class Servicos {
  protected readonly entregas = ENTREGAS;
}
