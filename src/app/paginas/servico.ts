import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SITE } from '../config/site.config';
import { BotaoWhatsapp } from '../componentes/botao-whatsapp';
import { CardServico } from '../componentes/card-servico';
import { CtaFinal } from '../componentes/cta-final';
import { Faq } from '../componentes/faq';
import { Icone } from '../componentes/icone';
import { MontarMensagem } from '../componentes/montar-mensagem';
import { Trilha } from '../componentes/trilha';
import { SERVICOS } from '../dados/inicio';
import type { PaginaServico } from '../nucleo/tipos';

/** Modelo único das páginas de serviço e de marca. O conteúdo vem de `data.pagina` da rota. */
@Component({
  selector: 'app-servico',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Trilha, BotaoWhatsapp, MontarMensagem, Faq, CardServico, CtaFinal, Icone],
  templateUrl: './servico.html',
  styleUrl: './servico.scss',
})
export class Servico {
  readonly pagina = input.required<PaginaServico>();

  protected readonly relacionados = computed(() =>
    SERVICOS.filter((servico) => this.pagina().relacionados.includes(servico.slug)),
  );
  protected readonly foto = computed(() => {
    const chave = this.pagina().imagem;
    return chave ? SITE.imagens[chave] : null;
  });
}
