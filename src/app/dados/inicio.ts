import { listaCidades } from '../config/site.config';
import type {
  AtalhoServico,
  CardServico,
  ItemBloco,
  Pergunta,
  Seo,
  Situacao,
} from '../nucleo/tipos';

export const SEO_INICIO: Seo = {
  titulo: `Monitora Solar | Suporte para energia solar em ${listaCidades()}`,
  descricao: `Conectamos seu inversor à internet, configuramos o aplicativo e fazemos visitas técnicas em ${listaCidades()}. Atendimento pelo WhatsApp.`,
  caminho: '',
  mensagem:
    'Olá! Preciso de ajuda com meu sistema solar. Minha cidade é [cidade] e a marca do inversor é [marca].',
};

export const SERVICOS: CardServico[] = [
  {
    slug: 'monitoramento-solar-cuiaba',
    titulo: 'Monitoramento solar',
    descricao: 'Configuração do aplicativo e acompanhamento da geração do seu sistema.',
    icone: 'activity',
  },
  {
    slug: 'inversor-solar-offline',
    titulo: 'Inversor offline',
    descricao: 'Reconexão do inversor ao Wi-Fi e suporte quando o aplicativo para de atualizar.',
    icone: 'wifi-off',
  },
  {
    slug: 'visita-tecnica',
    titulo: 'Visita técnica',
    descricao: 'Avaliação presencial do monitoramento e configuração no local.',
    icone: 'wrench',
  },
  {
    slug: 'garantia-inversor-solar',
    titulo: 'Garantia do inversor',
    descricao: 'Apoio para abrir e acompanhar o chamado com o fabricante.',
    icone: 'shield-check',
  },
];

export const ATALHOS: AtalhoServico[] = [
  { slug: 'inversor-solar-offline', titulo: 'Configuração Wi-Fi', icone: 'wifi' },
  { slug: 'monitoramento-solar-cuiaba', titulo: 'Monitoramento', icone: 'activity' },
  { slug: 'visita-tecnica', titulo: 'Visita técnica', icone: 'wrench' },
  { slug: 'garantia-inversor-solar', titulo: 'Garantia', icone: 'shield-check' },
];

export const SITUACOES: Situacao[] = [
  {
    titulo: 'Trocou a senha do Wi-Fi ou o roteador',
    texto: 'O inversor continua procurando a rede antiga e precisa ser conectado à nova.',
    slug: 'inversor-solar-offline',
  },
  {
    titulo: 'O aplicativo não atualiza',
    texto: 'Os dados pararam em uma data ou o sistema aparece como offline.',
    slug: 'inversor-solar-offline',
  },
  {
    titulo: 'Perdeu o acesso à conta',
    texto: 'Esqueceu a senha, ou o cadastro ficou no nome de quem instalou.',
    slug: 'monitoramento-solar-cuiaba',
  },
  {
    titulo: 'O inversor nunca foi configurado',
    texto: 'O sistema foi instalado, mas você não consegue ver a geração no celular.',
    slug: 'monitoramento-solar-cuiaba',
  },
  {
    titulo: 'Recebeu um alerta e não sabe o que significa',
    texto: 'Verificamos o registro e explicamos qual é o próximo passo.',
    slug: 'visita-tecnica',
  },
];

export const ETAPAS: Required<ItemBloco>[] = [
  {
    titulo: 'Conte o que está acontecendo',
    texto:
      'Envie pelo WhatsApp a marca do inversor e o problema. Se tiver, mande também uma captura de tela do aplicativo.',
  },
  {
    titulo: 'Receba orientação e orçamento',
    texto: 'Avaliamos as informações, indicamos o tipo de atendimento e informamos o valor.',
  },
  {
    titulo: 'Agende o atendimento',
    texto: 'Remoto ou presencial, conforme a necessidade do seu caso.',
  },
];

export const FAQ_INICIO: Pergunta[] = [
  {
    pergunta: 'Meu inversor offline parou de gerar energia?',
    resposta:
      'Não necessariamente. Offline quer dizer que o aplicativo não está recebendo dados. O sistema pode continuar gerando normalmente. Para confirmar, é preciso uma avaliação técnica, que nós fazemos.',
  },
  {
    pergunta: 'Vocês conseguem configurar o aplicativo?',
    resposta:
      'Sim, configuramos aplicativos de monitoramento de diferentes fabricantes. Informe a marca e o modelo do inversor para confirmarmos o atendimento ao seu equipamento.',
  },
  {
    pergunta: 'Preciso estar em casa durante a visita?',
    resposta:
      'É preciso que você ou alguém autorizado esteja no local para liberar o acesso ao inversor e informar a senha do Wi-Fi. A sua presença também ajuda na hora de aprender a usar o aplicativo.',
  },
  {
    pergunta: 'Atendem após troca de roteador?',
    resposta:
      'Sim. Depois da troca do roteador ou da senha, o inversor precisa ser conectado à nova rede. Nós fazemos essa reconexão. Conforme o modelo, o atendimento é remoto ou com visita.',
  },
  {
    pergunta: 'Vocês acionam a garantia?',
    resposta:
      'Com a sua autorização, abrimos o chamado e acompanhamos as respostas do fabricante. A análise, a aprovação e os prazos são definidos por ele.',
  },
  {
    pergunta: 'Como solicito um orçamento?',
    resposta:
      'Pelo WhatsApp, informando sua cidade, a marca do inversor e o que está acontecendo. O valor depende do serviço e do deslocamento, e é informado antes do agendamento.',
  },
];
