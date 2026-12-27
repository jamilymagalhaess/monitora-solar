import { ViewportScroller } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';
import { AvisoConfiguracao } from './componentes/aviso-configuracao';
import { Cabecalho } from './componentes/cabecalho';
import { Rodape } from './componentes/rodape';
import { WhatsappFlutuante } from './componentes/whatsapp-flutuante';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Cabecalho, Rodape, WhatsappFlutuante, AvisoConfiguracao],
  template: `
    <a class="pular" href="#conteudo" (click)="pularParaConteudo($event)">Pular para o conteúdo</a>
    <app-cabecalho #cabecalho />
    <main #conteudo id="conteudo" tabindex="-1"><router-outlet /></main>
    <app-rodape />
    <app-whatsapp-flutuante />
    <app-aviso-configuracao />
  `,
})
export class App {
  private readonly conteudo = viewChild.required<ElementRef<HTMLElement>>('conteudo');

  private readonly cabecalho = viewChild.required('cabecalho', { read: ElementRef<HTMLElement> });

  constructor() {
    // Desconta o cabeçalho fixo, para ele não cobrir os títulos ao navegar por âncoras.
    inject(ViewportScroller).setOffset(() => [0, this.cabecalho().nativeElement.offsetHeight]);

    // Depois de trocar de página, leva o foco ao conteúdo novo, como em um carregamento comum.
    inject(Router)
      .events.pipe(
        filter((evento) => evento instanceof NavigationEnd),
        skip(1),
        filter((evento) => !evento.urlAfterRedirects.includes('#')),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe(() => this.conteudo().nativeElement.focus({ preventScroll: true }));
  }

  protected pularParaConteudo(evento: Event): void {
    evento.preventDefault();
    this.conteudo().nativeElement.focus();
  }
}
