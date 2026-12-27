import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { CardServico as DadosCard } from '../nucleo/tipos';
import { Icone } from './icone';

/** Card inteiro clicável, com um único link para teclado e leitor de tela. */
@Component({
  selector: 'app-card-servico',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icone],
  template: `
    <app-icone class="simbolo" [nome]="servico().icone" />
    <h3>
      <a [routerLink]="['/', servico().slug]">{{ servico().titulo }}</a>
    </h3>
    <p>{{ servico().descricao }}</p>
    <span class="ver" aria-hidden="true"
      >Ver serviço <app-icone class="seta" nome="arrow-right"
    /></span>
  `,
  styles: `
    :host {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      height: 100%;
      padding: 1.5rem;
      background: var(--branco);
      border: 1px solid var(--borda);
      border-radius: var(--raio);
      transition:
        transform var(--duracao) var(--curva),
        box-shadow var(--duracao) var(--curva),
        border-color var(--duracao) var(--curva);
    }
    @media (hover: hover) {
      :host(:hover) {
        border-color: var(--amarelo);
        box-shadow: var(--sombra-card);
        transform: translateY(-4px);
      }
      /* Cobre o vão deixado pela subida, para o card não tremer com o mouse na borda de baixo. */
      :host(:hover) h3 a::after {
        bottom: -6px;
      }
    }
    :host(:active) {
      border-color: var(--amarelo);
      background: var(--realce);
      box-shadow: none;
      transform: none;
    }
    :host(:has(a:focus-visible)) {
      outline: 3px solid var(--foco);
      outline-offset: 3px;
    }
    .simbolo {
      padding: 0.6rem;
      border-radius: var(--raio-menor);
      background: var(--amarelo);
      color: var(--marinho);
      font-size: 2.1rem;
    }
    h3 {
      margin: 1.1rem 0 0.4rem;
    }
    h3 a {
      color: inherit;
      text-decoration: none;
      outline: 0;
    }
    h3 a::after {
      content: '';
      position: absolute;
      inset: -1px;
    }
    p {
      margin: 0 0 1.25rem;
      color: var(--texto-suave);
    }
    .ver {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      margin-top: auto;
      font-weight: 700;
    }
  `,
})
export class CardServico {
  readonly servico = input.required<DadosCard>();
}
