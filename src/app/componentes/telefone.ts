import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { telefoneFormatado } from '../config/site.config';
import { WhatsappService, criarLinkWhatsapp } from '../nucleo/whatsapp';
import { Icone } from './icone';

/** Número escrito por extenso, com link para o WhatsApp. Não aparece sem um número válido. */
@Component({
  selector: 'app-telefone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icone],
  template: `
    @if (link(); as url) {
      <a [href]="url" target="_blank" rel="noopener">
        <app-icone nome="whatsapp" />
        <span
          ><span class="so-leitor">WhatsApp </span>{{ numero
          }}<span class="so-leitor"> (abre em nova aba)</span></span
        >
      </a>
    }
  `,
  styles: `
    a {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      min-height: 2.75rem;
      color: var(--branco);
      font-weight: 700;
      white-space: nowrap;
      text-underline-offset: 0.2em;
    }
    @media (hover: hover) {
      a:hover {
        color: var(--amarelo);
      }
    }
  `,
})
export class Telefone {
  private readonly whatsapp = inject(WhatsappService);
  protected readonly numero = telefoneFormatado();
  protected readonly link = computed(() => criarLinkWhatsapp(this.whatsapp.mensagemPagina()));
}
