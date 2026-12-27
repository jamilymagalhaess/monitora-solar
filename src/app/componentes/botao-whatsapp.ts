import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsappService, criarLinkWhatsapp } from '../nucleo/whatsapp';
import { Icone } from './icone';

/**
 * CTA de WhatsApp. Sem `mensagem`, usa a mensagem da página atual.
 * Enquanto o número não estiver configurado, mostra um aviso em vez de abrir um contato.
 */
@Component({
  selector: 'app-botao-whatsapp',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icone],
  template: `
    @if (link(); as url) {
      <a class="botao botao-whatsapp" [href]="url" target="_blank" rel="noopener">
        <app-icone nome="whatsapp" />
        <span class="rotulo">{{ texto() }}<span class="so-leitor"> (abre em nova aba)</span></span>
      </a>
    } @else {
      <button
        class="botao botao-whatsapp"
        type="button"
        (click)="whatsapp.avisarNaoConfigurado(mensagemFinal())"
      >
        <app-icone nome="whatsapp" />
        <span class="rotulo">{{ texto() }}</span>
      </button>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
    }
    .botao {
      width: 100%;
    }
  `,
})
export class BotaoWhatsapp {
  protected readonly whatsapp = inject(WhatsappService);
  readonly texto = input('Falar no WhatsApp');
  readonly mensagem = input<string>();
  protected readonly mensagemFinal = computed(
    () => this.mensagem() ?? this.whatsapp.mensagemPagina(),
  );
  protected readonly link = computed(() => criarLinkWhatsapp(this.mensagemFinal()));
}
