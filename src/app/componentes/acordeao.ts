import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Icone } from './icone';

/** Item de acordeão: um título clicável que mostra ou esconde o conteúdo projetado. */
@Component({
  selector: 'app-acordeao',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icone],
  template: `
    <h3>
      <button
        type="button"
        [attr.aria-expanded]="aberto()"
        [attr.aria-controls]="id()"
        (click)="aberto.set(!aberto())"
      >
        {{ titulo() }}
        <app-icone nome="chevron-down" />
      </button>
    </h3>
    <div class="painel" [id]="id()" [hidden]="!aberto()"><ng-content /></div>
  `,
  styles: `
    :host {
      display: block;
      border-bottom: 1px solid var(--borda);
    }
    h3 {
      margin: 0;
      font-size: 1.0625rem;
    }
    button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      width: 100%;
      min-height: 3.75rem;
      padding: 0.75rem 0.5rem;
      border: 0;
      border-radius: var(--raio-menor);
      background: none;
      color: inherit;
      font: inherit;
      line-height: 1.35;
      text-align: left;
      cursor: pointer;
      transition: background-color var(--duracao) var(--curva);
    }
    button:active {
      background: var(--pressionado);
    }
    @media (hover: hover) {
      button:hover:not(:active) {
        background: var(--realce);
      }
    }
    app-icone {
      padding: 0.35rem;
      border-radius: 50%;
      font-size: 1.5rem;
      transition:
        transform var(--duracao) var(--curva),
        background-color var(--duracao) var(--curva);
    }
    [aria-expanded='true'] app-icone {
      background: var(--marinho);
      color: var(--branco);
      transform: rotate(180deg);
    }
    .painel {
      padding: 0.25rem 0.5rem 1.4rem;
      animation: surgir var(--duracao) var(--curva);
    }
    @keyframes surgir {
      from {
        opacity: 0;
      }
    }
  `,
})
export class Acordeao {
  readonly titulo = input.required<string>();
  protected readonly aberto = signal(false);
  /** Derivado do título para ser igual no HTML prerenderizado e no navegador. */
  protected readonly id = computed(
    () =>
      'painel-' +
      this.titulo()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/-$/, ''),
  );
}
