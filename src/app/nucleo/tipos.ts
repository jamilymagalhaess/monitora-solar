import type { ChaveImagem } from '../config/site.config';
import type { NomeIcone } from '../componentes/icones';

export interface Seo {
  titulo: string;
  descricao: string;
  /** Caminho da rota sem barra inicial. Vazio para a página inicial. */
  caminho: string;
  /** Mensagem usada pelos botões de WhatsApp desta página. */
  mensagem: string;
  /** Nome curto usado no breadcrumb. Ausente na página inicial. */
  trilha?: string;
  naoIndexar?: boolean;
}

export interface Pergunta {
  pergunta: string;
  resposta: string;
}

export interface ItemBloco {
  titulo?: string;
  texto: string;
}

export interface Bloco {
  titulo: string;
  paragrafos?: string[];
  itens?: ItemBloco[];
  /** lista: marcadores; passos: numerado; colunas: comparação lado a lado. */
  formato?: 'lista' | 'passos' | 'colunas';
  /** Observação destacada no fim do bloco. */
  aviso?: string;
}

export interface PaginaServico {
  slug: string;
  h1: string;
  introducao: string[];
  cta: string;
  seo: Seo;
  blocos: Bloco[];
  faq: Pergunta[];
  /** Slugs das páginas de serviço relacionadas. */
  relacionados: string[];
  imagem?: ChaveImagem;
}

export interface CardServico {
  slug: string;
  titulo: string;
  descricao: string;
  icone: NomeIcone;
}

export type AtalhoServico = Pick<CardServico, 'slug' | 'titulo' | 'icone'>;

export interface Situacao {
  titulo: string;
  texto: string;
  slug: string;
}
