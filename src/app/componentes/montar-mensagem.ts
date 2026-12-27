import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { SITE } from '../config/site.config';
import { campoOpcional, camposDaMensagem, preencherMensagem } from '../nucleo/whatsapp';
import { BotaoWhatsapp } from './botao-whatsapp';

const ROTULOS: Record<string, string> = {
  cidade: 'Sua cidade',
  marca: 'Marca do inversor',
  modelo: 'Modelo do inversor',
  aplicativo: 'Aplicativo que você usa',
  descrição: 'O que está acontecendo',
};

/** Campos opcionais que só completam o texto do WhatsApp. Nada é enviado ou guardado pelo site. */
@Component({
  selector: 'app-montar-mensagem',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BotaoWhatsapp],
  template: `
    <h2>Monte sua mensagem</h2>
    <p>Preencha o que souber. Você revisa o texto no WhatsApp antes de enviar.</p>
    @for (campo of campos(); track campo; let i = $index) {
      <label [for]="'campo-' + i"
        >{{ rotulo(campo) }}
        @if (opcional(campo)) {
          <span class="opcional">(opcional)</span>
        }
      </label>
      <input
        type="text"
        autocomplete="off"
        maxlength="200"
        [id]="'campo-' + i"
        [attr.list]="campo === 'cidade' ? 'lista-cidades' : null"
        [value]="valores()[campo] ?? ''"
        (input)="alterar(campo, $event)"
      />
    }
    <datalist id="lista-cidades">
      @for (cidade of cidades; track cidade.nome) {
        <option [value]="cidade.nome"></option>
      }
    </datalist>
    <app-botao-whatsapp [texto]="cta()" [mensagem]="mensagem()" />
  `,
  styles: `
    :host {
      display: block;
      padding: 1.5rem;
      background: var(--gelo);
      border: 1px solid var(--borda);
      border-radius: var(--raio);
    }
    h2 {
      margin: 0 0 0.4rem;
      font-size: 1.25rem;
    }
    p {
      margin: 0 0 1rem;
      color: var(--texto-suave);
      font-size: 0.95rem;
    }
    label {
      display: block;
      margin-bottom: 0.35rem;
      font-weight: 600;
      font-size: 0.95rem;
    }
    .opcional {
      color: var(--texto-suave);
      font-weight: 500;
    }
    input {
      width: 100%;
      min-height: 2.9rem;
      margin-bottom: 1rem;
      padding: 0 0.8rem;
      border: 1px solid var(--borda-forte);
      border-radius: var(--raio-menor);
      background: var(--branco);
      color: inherit;
      font: inherit;
    }
    app-botao-whatsapp {
      display: flex;
    }
  `,
})
export class MontarMensagem {
  readonly modelo = input.required<string>();
  readonly cta = input.required<string>();

  protected readonly cidades = SITE.cidades;
  protected readonly valores = signal<Record<string, string>>({});
  protected readonly campos = computed(() => camposDaMensagem(this.modelo()));
  protected readonly mensagem = computed(() => preencherMensagem(this.modelo(), this.valores()));

  protected rotulo(campo: string): string {
    return ROTULOS[campo] ?? campo;
  }

  protected opcional(campo: string): boolean {
    return campoOpcional(this.modelo(), campo);
  }

  protected alterar(campo: string, evento: Event): void {
    const valor = (evento.target as HTMLInputElement).value;
    this.valores.update((atuais) => ({ ...atuais, [campo]: valor }));
  }
}
