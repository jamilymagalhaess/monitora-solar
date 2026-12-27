import { DestroyRef, Injector, afterNextRender, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/**
 * A cada página exibida, cria um IntersectionObserver e descarta o anterior.
 * Só roda no navegador. Chame em um contexto de injeção, como o construtor.
 */
export function observarPagina(criar: () => IntersectionObserver | undefined): void {
  const injector = inject(Injector);
  const destruir = inject(DestroyRef);
  let observador: IntersectionObserver | undefined;

  inject(Router)
    .events.pipe(
      filter((evento) => evento instanceof NavigationEnd),
      takeUntilDestroyed(destruir),
    )
    .subscribe(() =>
      afterNextRender(
        () => {
          observador?.disconnect();
          observador = 'IntersectionObserver' in globalThis ? criar() : undefined;
        },
        { injector },
      ),
    );
  destruir.onDestroy(() => observador?.disconnect());
}
