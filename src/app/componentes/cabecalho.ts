import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { SERVICOS } from '../dados/inicio';
import { observarPagina } from '../nucleo/observar';
import { BotaoWhatsapp } from './botao-whatsapp';
import { Icone } from './icone';
import { Logo } from './logo';

@Component({
  selector: 'app-cabecalho',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, BotaoWhatsapp, Icone, Logo],
  templateUrl: './cabecalho.html',
  styleUrl: './cabecalho.scss',
  host: {
    '[class.transparente]': 'transparente()',
    '(window:scroll)': 'aoRolar()',
    '(document:click)': 'aoClicarFora($event)',
    '(keydown.escape)': 'aoPressionarEsc()',
    '(focusout)': 'aoPerderFoco($event)',
  },
})
export class Cabecalho {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly botaoMenu = viewChild.required<ElementRef<HTMLButtonElement>>('botaoMenu');
  private readonly botaoServicos =
    viewChild.required<ElementRef<HTMLButtonElement>>('botaoServicos');

  protected readonly servicos = SERVICOS;
  protected readonly menuAberto = signal(false);
  protected readonly servicosAberto = signal(false);

  protected readonly caminho = signal('/');
  private readonly rolou = signal(false);
  /** No topo da página inicial, o cabeçalho fica transparente sobre a foto. */
  protected readonly transparente = computed(
    () => this.caminho() === '/' && !this.rolou() && !this.menuAberto(),
  );
  /** Seção da página inicial que está no meio da tela, se for uma das que constam no menu. */
  private readonly secaoVisivel = signal<string | null>(null);
  /** Item destacado no menu. Marcas usa routerLinkActive. */
  protected readonly secao = computed(() => {
    if (this.caminho() === '/') return this.secaoVisivel() ?? 'inicio';
    if (this.caminho() === '/servicos') return 'servicos';
    return SERVICOS.some((servico) => `/${servico.slug}` === this.caminho()) ? 'servicos' : null;
  });

  constructor() {
    inject(Router)
      .events.pipe(
        filter((evento) => evento instanceof NavigationEnd),
        takeUntilDestroyed(inject(DestroyRef)),
      )
      .subscribe((evento) => {
        this.fechar();
        this.caminho.set(evento.urlAfterRedirects.split(/[?#]/)[0]);
        this.secaoVisivel.set(null);
      });

    afterNextRender(() => this.aoRolar());

    const documento = inject(DOCUMENT);
    observarPagina(() => {
      const secoes = documento.querySelectorAll('#servicos, #duvidas');
      if (!secoes.length) return undefined;
      const observador = new IntersectionObserver(
        (entradas) => {
          for (const { isIntersecting, target } of entradas) {
            if (isIntersecting) this.secaoVisivel.set(target.id);
            else if (this.secaoVisivel() === target.id) this.secaoVisivel.set(null);
          }
        },
        // Reduz a área observada a uma linha a 40% da altura da tela.
        { rootMargin: '-40% 0px -60% 0px' },
      );
      secoes.forEach((secao) => observador.observe(secao));
      return observador;
    });
  }

  protected aoRolar(): void {
    this.rolou.set(scrollY > 8);
  }

  protected fechar(): void {
    this.menuAberto.set(false);
    this.servicosAberto.set(false);
  }

  protected aoClicarFora(evento: Event): void {
    if (!this.elemento.nativeElement.contains(evento.target as Node)) this.fechar();
  }

  /** Fecha o submenu primeiro e, em seguida, o menu, devolvendo o foco ao botão. */
  protected aoPressionarEsc(): void {
    if (this.servicosAberto()) {
      this.servicosAberto.set(false);
      this.botaoServicos().nativeElement.focus();
    } else if (this.menuAberto()) {
      this.menuAberto.set(false);
      this.botaoMenu().nativeElement.focus();
    }
  }

  protected aoPerderFoco(evento: FocusEvent): void {
    const destino = evento.relatedTarget as Node | null;
    if (destino && !this.elemento.nativeElement.contains(destino)) this.fechar();
  }
}
