import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { marcasHabilitadas } from '../config/site.config';
import { Acordeao } from '../componentes/acordeao';
import { CardServico } from '../componentes/card-servico';
import { CtaFinal } from '../componentes/cta-final';
import { Faq } from '../componentes/faq';
import { BotaoWhatsapp } from '../componentes/botao-whatsapp';
import { MontarMensagem } from '../componentes/montar-mensagem';
import { Trilha } from '../componentes/trilha';
import { SERVICOS } from '../dados/inicio';
import { FAQ_MARCAS, SEO_MARCAS, paginaDaMarca } from '../dados/marcas';

@Component({
  selector: 'app-marcas',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    Trilha,
    MontarMensagem,
    Faq,
    CardServico,
    CtaFinal,
    BotaoWhatsapp,
    Acordeao,
  ],
  template: `
    <div class="topo">
      <div class="container">
        <app-trilha atual="Marcas" />
        <h1>Marcas de inversores atendidas</h1>
        <p>
          Cada fabricante tem seu próprio aplicativo e sua forma de conectar o inversor à internet.
          Por isso, confirmamos a marca e o modelo antes de agendar.
        </p>
        <app-botao-whatsapp texto="Consultar minha marca" />
      </div>
    </div>

    <div class="container corpo">
      <div class="blocos">
        <section>
          @if (marcas.length) {
            <h2>Escolha a marca do seu inversor</h2>
            <div class="marcas">
              @for (marca of marcas; track marca.nome) {
                <app-acordeao [titulo]="marca.nome">
                  <ul class="lista">
                    @for (servico of marca.servicos; track servico) {
                      <li>{{ servico }}</li>
                    }
                  </ul>
                  <div class="acoes">
                    <app-botao-whatsapp
                      [texto]="marca.pagina.cta"
                      [mensagem]="marca.pagina.seo.mensagem"
                    />
                    @if (marca.paginaPropria) {
                      <a class="link-toque" [routerLink]="['/', marca.pagina.slug]"
                        >Ver suporte {{ marca.nome }}</a
                      >
                    }
                  </div>
                </app-acordeao>
              }
            </div>
          } @else {
            <h2>Consulte o suporte para o seu inversor</h2>
            <p>
              Envie a marca e o modelo do inversor. Avaliamos o caso e respondemos se podemos
              atender, antes de qualquer compromisso.
            </p>
          }
        </section>
        <section>
          <h2>Dúvidas comuns</h2>
          <app-faq [perguntas]="faq" />
        </section>
      </div>
      <aside aria-label="Contato">
        <app-montar-mensagem [modelo]="mensagem" cta="Consultar minha marca" />
      </aside>
    </div>

    <section class="secao secao-gelo" aria-labelledby="titulo-relacionados">
      <div class="container">
        <h2 id="titulo-relacionados">Serviços relacionados</h2>
        <ul class="cards">
          @for (servico of servicos; track servico.slug) {
            <li><app-card-servico [servico]="servico" /></li>
          }
        </ul>
      </div>
    </section>

    <app-cta-final botao="Consultar minha marca" />
  `,
  styleUrl: './servico.scss',
  styles: `
    .marcas {
      border-top: 1px solid var(--borda);
    }
    .acoes {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1rem 1.5rem;
      margin-top: 1.5rem;
    }
  `,
})
export class Marcas {
  protected readonly faq = FAQ_MARCAS;
  protected readonly mensagem = SEO_MARCAS.mensagem;
  protected readonly servicos = SERVICOS;
  protected readonly marcas = marcasHabilitadas().map((marca) => ({
    ...marca,
    pagina: paginaDaMarca(marca),
  }));
}
