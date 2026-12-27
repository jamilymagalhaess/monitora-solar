import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WhatsappService } from '../nucleo/whatsapp';
import { Icone } from './icone';

/** A região role="status" existe sempre, para que leitores de tela anunciem a mudança. */
@Component({
  selector: 'app-aviso-configuracao',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icone],
  template: `
    <div role="status">
      @if (whatsapp.aviso(); as aviso) {
        <div class="aviso">
          <app-icone nome="info" />
          <p>{{ aviso }}</p>
          <button type="button" aria-label="Fechar aviso" (click)="whatsapp.fecharAviso()">
            <app-icone nome="x" />
          </button>
        </div>
      }
    </div>
  `,
  styles: `
    .aviso {
      position: fixed;
      inset: auto 1rem 5.5rem;
      z-index: 40;
      display: flex;
      gap: 0.75rem;
      align-items: flex-start;
      max-width: 34rem;
      margin-inline: auto;
      padding: 1rem;
      border-radius: var(--raio);
      background: var(--amarelo);
      color: var(--marinho);
      box-shadow: var(--sombra-flutuante);
    }
    p {
      flex: 1;
      min-width: 0;
      margin: 0;
      font-size: 0.95rem;
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    button {
      display: grid;
      flex: none;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      margin: -0.6rem;
      border: 0;
      background: none;
      color: inherit;
      cursor: pointer;
    }
  `,
})
export class AvisoConfiguracao {
  protected readonly whatsapp = inject(WhatsappService);
}
