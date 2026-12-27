/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 *
 * Este é o único arquivo que precisa ser editado para trocar dados do negócio.
 * Ele também é lido por scripts/pos-build.mjs, por isso não deve importar outros arquivos.
 */

export interface Cidade {
  nome: string;
}

export interface RedeSocial {
  nome: string;
  icone: 'instagram' | 'youtube' | 'facebook';
  url: string;
}

export interface Marca {
  nome: string;
  /** Usado na URL: "growatt" gera /suporte-growatt. */
  slug: string;
  /** Só marcas habilitadas aparecem no site. */
  habilitada: boolean;
  /**
   * Publica também a página /suporte-<slug>, que entra no sitemap.
   * Use para poucas marcas e com serviços específicos: páginas quase iguais prejudicam o SEO.
   */
  paginaPropria: boolean;
  /** Liste apenas o que é realmente oferecido para esta marca. */
  servicos: string[];
}

export interface Imagem {
  /** Caminho a partir de /public, por exemplo "/imagens/hero.webp". */
  src: string;
  alt: string;
  largura: number;
  altura: number;
}

export type ChaveImagem = 'destaque' | 'monitoramento' | 'offline' | 'visita' | 'garantia';

export interface ConfiguracaoSite {
  nome: string;
  assinatura: string;
  descricao: string;
  dominio: string;
  whatsapp: string;
  email: string;
  estado: string;
  uf: string;
  cidades: Cidade[];
  redesSociais: RedeSocial[];
  marcas: Marca[];
  recursos: { acompanhamentoRecorrente: boolean };
  imagens: Record<ChaveImagem, Imagem | null>;
}

/** Serviços comuns a todas as marcas. Para uma exceção, escreva a lista direto na marca. */
const SERVICOS_PADRAO = [
  'Conexão e reconexão do inversor à internet',
  'Configuração do aplicativo de monitoramento',
  'Criação de conta para o proprietário do sistema',
  'Verificação de alertas e de dados de geração',
  'Abertura e acompanhamento de chamado de garantia, com sua autorização',
];

export const SITE: ConfiguracaoSite = {
  nome: 'Monitora Solar',
  assinatura: 'Monitoramento e visitas técnicas',
  descricao:
    'Suporte independente a sistemas de energia solar fotovoltaica já instalados: monitoramento, reconexão de inversores, visitas técnicas e apoio em garantia.',

  /** PREENCHER: domínio final, com https:// e sem barra no fim. Ex.: "https://www.meudominio.com.br" */
  dominio: 'https://monitora-solar.mato-grosso.workers.dev',

  /** Número internacional, só dígitos: 55 + DDD + número. */
  whatsapp: '5565993304610',

  /** Opcional. Vazio = não aparece no site. */
  email: '',

  estado: 'Mato Grosso',
  uf: 'MT',
  cidades: [{ nome: 'Cuiabá' }, { nome: 'Várzea Grande' }],

  /** Opcional. Ex.: { nome: 'Instagram', icone: 'instagram', url: 'https://www.instagram.com/...' } */
  redesSociais: [],

  /** Habilite uma marca somente depois de confirmar o atendimento e revisar os serviços. */
  marcas: [
    {
      nome: 'Deye',
      slug: 'deye',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'Solis',
      slug: 'solis',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'Growatt',
      slug: 'growatt',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'GoodWe',
      slug: 'goodwe',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'SAJ',
      slug: 'saj',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'AUXSOL',
      slug: 'auxsol',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'Canadian Solar',
      slug: 'canadian-solar',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'Sungrow',
      slug: 'sungrow',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
    {
      nome: 'Hoymiles',
      slug: 'hoymiles',
      habilitada: true,
      paginaPropria: false,
      servicos: SERVICOS_PADRAO,
    },
  ],

  recursos: {
    /** true somente se o acompanhamento mensal/recorrente já for um serviço contratável. */
    acompanhamentoRecorrente: true,
  },

  /**
   * Fotos: salve em public/imagens e informe caminho, descrição e dimensões reais.
   * Com null, o topo da página inicial fica em azul-marinho e as páginas internas ficam sem foto.
   */
  imagens: {
    /** Foto de fundo do topo da página inicial, com o assunto à direita. Ideal: 1920 x 1080. */
    destaque: {
      src: '/imagens/destaque.jpg',
      alt: 'Painéis solares no telhado de telhas de barro de uma casa, em dia de sol',
      largura: 1529,
      altura: 860,
    },
    monitoramento: null,
    offline: null,
    visita: null,
    garantia: null,
  },
};

export function whatsappConfigurado(site: ConfiguracaoSite = SITE): boolean {
  return /^[1-9]\d{9,14}$/.test(site.whatsapp);
}

/** "5565912345678" => "(65) 91234-5678". Números de fora do Brasil saem como +dígitos. */
export function telefoneFormatado(site: ConfiguracaoSite = SITE): string {
  const partes = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(site.whatsapp);
  return partes ? `(${partes[1]}) ${partes[2]}-${partes[3]}` : `+${site.whatsapp}`;
}

export function dominioConfigurado(site: ConfiguracaoSite = SITE): boolean {
  return /^https:\/\/[^/\s]+\.[^/\s]+$/.test(site.dominio);
}

export function marcasHabilitadas(site: ConfiguracaoSite = SITE): Marca[] {
  return site.marcas.filter((marca) => marca.habilitada);
}

export function marcasComPagina(site: ConfiguracaoSite = SITE): Marca[] {
  return marcasHabilitadas(site).filter((marca) => marca.paginaPropria);
}

/** "Cuiabá e Várzea Grande" */
export function listaCidades(site: ConfiguracaoSite = SITE): string {
  const nomes = site.cidades.map((cidade) => cidade.nome);
  return nomes.length < 2
    ? nomes.join('')
    : `${nomes.slice(0, -1).join(', ')} e ${nomes[nomes.length - 1]}`;
}
