import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { listaCidades, marcasHabilitadas } from '../config/site.config';
import { BotaoWhatsapp } from '../componentes/botao-whatsapp';
import { CardServico } from '../componentes/card-servico';
import { Celular } from '../componentes/celular';
import { CtaFinal } from '../componentes/cta-final';
import { Faq } from '../componentes/faq';
import { Hero } from '../componentes/hero';
import { Icone } from '../componentes/icone';
import { ETAPAS, FAQ_INICIO, MONITORAMENTO, SERVICOS, SITUACOES } from '../dados/inicio';
import { SEO_MARCAS, caminhoDaMarca } from '../dados/marcas';

@Component({
  selector: 'app-inicio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Hero, CardServico, Celular, Faq, CtaFinal, BotaoWhatsapp, Icone],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  protected readonly servicos = SERVICOS;
  protected readonly monitoramento = MONITORAMENTO;
  protected readonly situacoes = SITUACOES;
  protected readonly etapas = ETAPAS;
  protected readonly faq = FAQ_INICIO;
  protected readonly cidades = listaCidades();
  protected readonly mensagemMarcas = SEO_MARCAS.mensagem;
  protected readonly marcas = marcasHabilitadas().map((marca) => ({
    nome: marca.nome,
    caminho: marca.paginaPropria ? caminhoDaMarca(marca) : 'marcas',
  }));
}
