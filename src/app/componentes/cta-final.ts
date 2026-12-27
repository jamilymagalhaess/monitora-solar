import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BotaoWhatsapp } from './botao-whatsapp';

@Component({
  selector: 'app-cta-final',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BotaoWhatsapp],
  template: `
    <section class="container" aria-labelledby="titulo-cta">
      <div>
        <h2 id="titulo-cta">{{ titulo() }}</h2>
        <p>{{ texto() }}</p>
      </div>
      <app-botao-whatsapp [texto]="botao()" />
    </section>
  `,
  styles: `
    :host {
      display: block;
      padding-block: 3rem;
      background: var(--amarelo);
      --foco: var(--marinho);
      color: var(--marinho);
    }
    section {
      display: grid;
      gap: 1.5rem;
    }
    h2 {
      margin: 0 0 0.4rem;
    }
    p {
      max-width: 55ch;
      margin: 0;
    }
    @media (min-width: 800px) {
      section {
        grid-template-columns: 1fr auto;
        align-items: center;
      }
    }
  `,
})
export class CtaFinal {
  readonly titulo = input('Precisa de ajuda com seu sistema solar?');
  readonly texto = input(
    'Conte o que está acontecendo e informe a marca do inversor. O orçamento vem antes do agendamento.',
  );
  readonly botao = input('Falar no WhatsApp');
}
