import { listaCidades, marcasHabilitadas, type Marca } from '../config/site.config';
import type { PaginaServico, Pergunta, Seo } from '../nucleo/tipos';

const MARCAS = marcasHabilitadas()
  .map((marca) => marca.nome)
  .join(', ');

export const SEO_MARCAS: Seo = {
  titulo: 'Marcas de inversores atendidas | Monitora Solar',
  descricao: MARCAS
    ? `Suporte independente para inversores ${MARCAS} em ${listaCidades()}.`
    : `Consulte o suporte para a marca e o modelo do seu inversor solar em ${listaCidades()}.`,
  caminho: 'marcas',
  trilha: 'Marcas',
  mensagem:
    'Olá! Gostaria de saber se vocês atendem meu inversor. A marca é [marca] e o modelo é [modelo].',
};

export const FAQ_MARCAS: Pergunta[] = [
  {
    pergunta: 'Onde encontro a marca e o modelo do inversor?',
    resposta:
      'Na nota fiscal, no contrato da instalação ou no aplicativo de monitoramento. Se não encontrar, tudo bem: identificamos o equipamento durante o atendimento.',
  },
  {
    pergunta: 'Minha marca não aparece aqui. E agora?',
    resposta:
      'Envie a marca e o modelo pelo WhatsApp. Respondemos se conseguimos atender antes de qualquer agendamento.',
  },
  {
    pergunta: 'Vocês são assistência autorizada?',
    resposta:
      'Não. Somos um suporte independente, sem vínculo com fabricantes. Reparos em garantia são feitos pelos canais que cada fabricante define.',
  },
];

export function caminhoDaMarca(marca: Marca): string {
  return `suporte-${marca.slug}`;
}

/** Monta a página de suporte de uma marca no mesmo formato das páginas de serviço. */
export function paginaDaMarca(marca: Marca): PaginaServico {
  const { nome } = marca;
  return {
    slug: caminhoDaMarca(marca),
    h1: `Suporte para inversor ${nome} em ${listaCidades()}`,
    introducao: [
      `Seu inversor ${nome} está offline, sem aplicativo configurado ou mostrando um alerta? Ajudamos a restabelecer o monitoramento e a entender o que está acontecendo.`,
      `Este é um atendimento independente. Não somos representantes nem assistência autorizada da ${nome}.`,
    ],
    cta: `Falar sobre meu inversor ${nome}`,
    seo: {
      titulo: `Suporte para inversor ${nome} | Monitora Solar`,
      descricao: `Suporte independente para inversores ${nome} em ${listaCidades()}: conexão, aplicativo e alertas. Fale pelo WhatsApp.`,
      caminho: caminhoDaMarca(marca),
      trilha: `Suporte ${nome}`,
      mensagem: `Olá! Preciso de suporte para meu inversor ${nome}. Minha cidade é [cidade] e o problema é [descrição].`,
    },
    blocos: [
      {
        titulo: `O que fazemos em sistemas ${nome}`,
        formato: 'lista',
        itens: marca.servicos.map((texto) => ({ texto })),
      },
      {
        titulo: 'O que enviar no primeiro contato',
        formato: 'lista',
        itens: [
          { texto: 'Modelo do inversor, se constar na nota fiscal ou no aplicativo.' },
          { texto: 'Captura de tela do aplicativo, se você tiver acesso.' },
          { texto: 'Quando o problema começou e se houve troca de Wi-Fi ou de roteador.' },
        ],
        aviso: 'Não é preciso mexer no inversor. A avaliação do equipamento é feita por nós.',
      },
    ],
    faq: [
      {
        pergunta: `Vocês são autorizados da ${nome}?`,
        resposta: `Não. Prestamos suporte independente. Para reparos em garantia, seguimos o canal de atendimento da própria ${nome}.`,
      },
      {
        pergunta: `Atendem todos os modelos ${nome}?`,
        resposta:
          'Confirmamos depois de ver o modelo exato e o tipo de módulo de comunicação. Se você não souber o modelo, identificamos no atendimento.',
      },
    ],
    relacionados: ['inversor-solar-offline', 'garantia-inversor-solar', 'visita-tecnica'],
  };
}
