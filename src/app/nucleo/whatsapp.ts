import { Injectable, isDevMode, signal } from '@angular/core';
import { SITE, whatsappConfigurado } from '../config/site.config';

/**
 * Troca [campo] pelo valor informado. Campos vazios continuam entre colchetes, para o cliente
 * completar no WhatsApp. Um trecho entre chaves é opcional e some se o campo dele ficar vazio:
 * "A marca é [marca]{ e o aplicativo é [aplicativo]}."
 */
export function preencherMensagem(modelo: string, valores: Record<string, string> = {}): string {
  const valorDe = (campo: string) => valores[campo]?.trim();
  return modelo
    .replace(/\{([^}]*)\}/g, (_, trecho: string) =>
      camposDaMensagem(trecho).every(valorDe) ? trecho : '',
    )
    .replace(/\[([^\]]+)\]/g, (original, campo: string) => valorDe(campo) || original);
}

/** Indica se o campo está em um trecho opcional da mensagem. */
export function campoOpcional(modelo: string, campo: string): boolean {
  return [...modelo.matchAll(/\{([^}]*)\}/g)].some(([, trecho]) => trecho.includes(`[${campo}]`));
}

/** Lista os campos de uma mensagem: "Moro em [cidade]" => ["cidade"]. */
export function camposDaMensagem(modelo: string): string[] {
  return [...new Set([...modelo.matchAll(/\[([^\]]+)\]/g)].map((achado) => achado[1]))];
}

/** Gera o link wa.me, ou null enquanto o número não for válido. */
export function criarLinkWhatsapp(mensagem: string, site = SITE): string | null {
  return whatsappConfigurado(site)
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
    : null;
}

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  /** Mensagem da página atual, atualizada a cada navegação pelo SeoStrategy. */
  readonly mensagemPagina = signal('');
  readonly aviso = signal<string | null>(null);

  avisarNaoConfigurado(mensagem: string): void {
    this.aviso.set(
      isDevMode()
        ? `WhatsApp não configurado. Preencha "whatsapp" em src/app/config/site.config.ts. Mensagem que seria enviada: ${mensagem}`
        : 'O contato por WhatsApp deste site ainda está em configuração.',
    );
  }

  fecharAviso(): void {
    this.aviso.set(null);
  }
}
