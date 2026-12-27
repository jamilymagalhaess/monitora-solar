import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { observarPagina } from '../nucleo/observar';
import { BotaoWhatsapp } from './botao-whatsapp';

/**
 * Aparece quando o CTA principal da página sai da tela, para não haver dois botões iguais juntos.
 *
 * Até 1360px é uma barra presa ao rodapé da tela que ocupa espaço próprio no fim da página,
 * então nunca esconde o fim do conteúdo. Acima disso há margem livre ao lado do conteúdo,
 * e ela vira um botão flutuante só com o ícone (ver .rotulo em styles.scss).
 */
@Component({
  selector: 'app-whatsapp-flutuante',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BotaoWhatsapp],
  host: {
    role: 'complementary',
    'aria-label': 'Contato rápido',
    '[class.visivel]': 'visivel()',
  },
  template: `<app-botao-whatsapp texto="Falar no WhatsApp" />`,
  styles: `
    :host {
      position: sticky;
      bottom: 0;
      z-index: 20;
      display: block;
      visibility: hidden;
      padding: 0.5rem 1.25rem calc(0.5rem + env(safe-area-inset-bottom));
      background: var(--branco);
      border-top: 1px solid var(--borda);
      opacity: 0;
      transform: translateY(8px);
      transition:
        opacity var(--duracao) var(--curva),
        transform var(--duracao) var(--curva),
        visibility var(--duracao);
    }
    :host(.visivel) {
      visibility: visible;
      opacity: 1;
      transform: none;
    }
    app-botao-whatsapp {
      display: flex;
      max-width: 28rem;
      margin-inline: auto;
    }
    @media (min-width: 1360px) {
      :host {
        position: fixed;
        right: 0.75rem;
        bottom: 1.5rem;
        padding: 0;
        background: none;
        border: 0;
        border-radius: var(--raio);
        box-shadow: var(--sombra-flutuante);
      }
    }
  `,
})
export class WhatsappFlutuante {
  protected readonly visivel = signal(false);

  constructor() {
    const documento = inject(DOCUMENT);
    observarPagina(() => {
      const principal = documento.querySelector('main app-botao-whatsapp');
      if (!principal) {
        this.visivel.set(true);
        return undefined;
      }
      const observador = new IntersectionObserver(([entrada]) =>
        this.visivel.set(!entrada.isIntersecting),
      );
      observador.observe(principal);
      return observador;
    });
  }
}
