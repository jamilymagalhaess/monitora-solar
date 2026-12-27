import { SITE, listaCidades } from '../config/site.config';
import type { PaginaServico } from '../nucleo/tipos';

const CIDADES = listaCidades();

export const PAGINAS_SERVICO: PaginaServico[] = [
  {
    slug: 'monitoramento-solar-cuiaba',
    h1: `Monitoramento solar em ${CIDADES}`,
    introducao: [
      'Com o monitoramento funcionando, você abre o celular e vê quanto o sistema gerou hoje, no mês e no ano. Quando algo foge do normal, percebe antes da conta de luz chegar.',
      `Configuramos o monitoramento de sistema de energia fotovoltaica em ${CIDADES}, mesmo que outra empresa tenha feito a instalação.`,
    ],
    cta: 'Solicitar configuração',
    imagem: 'monitoramento',
    seo: {
      titulo: `Monitoramento solar em ${CIDADES} | Monitora Solar`,
      descricao: `Monitoramento de sistema de energia fotovoltaica em ${CIDADES}: conexão do inversor ao Wi-Fi e aplicativo configurado no seu celular.`,
      caminho: 'monitoramento-solar-cuiaba',
      trilha: 'Monitoramento solar',
      mensagem:
        'Olá! Quero configurar o monitoramento do meu sistema solar. Minha cidade é [cidade] e a marca do inversor é [marca].',
    },
    blocos: [
      {
        titulo: 'Monitoramento de sistema de energia fotovoltaica: o que fazemos',
        formato: 'lista',
        itens: [
          {
            titulo: 'Conexão do inversor à internet',
            texto: 'Ligamos o equipamento ou o módulo de comunicação dele à rede Wi-Fi do imóvel.',
          },
          {
            titulo: 'Cadastro ou recuperação de acesso',
            texto:
              'Criamos a conta em seu nome. Se já existe um cadastro feito por terceiros, orientamos o caminho para você recuperar o acesso.',
          },
          {
            titulo: 'Conferência dos dados',
            texto:
              'Verificamos se as leituras chegam ao aplicativo e se correspondem ao que o inversor mostra.',
          },
          {
            titulo: 'Orientação de uso',
            texto:
              'Mostramos onde ver a geração diária, como comparar períodos e onde aparecem os alertas.',
          },
        ],
      },
      {
        titulo: 'O que você acompanha no aplicativo',
        paragrafos: [
          'As informações mudam conforme a marca e o modelo do inversor. Em geral, dá para ver:',
        ],
        formato: 'lista',
        itens: [
          {
            titulo: 'Geração do momento e acumulada',
            texto: 'Quanto o sistema está produzindo agora e o total do dia, do mês e do ano.',
          },
          {
            titulo: 'Histórico em gráficos',
            texto:
              'Ajuda a comparar meses e a notar uma queda fora do comum. Dias nublados e época do ano também mudam a geração.',
          },
          {
            titulo: 'Situação do inversor',
            texto: 'Mostra se ele está conectado, offline ou com algum alerta registrado.',
          },
        ],
      },
      {
        titulo: 'O que você precisa ter em mãos',
        formato: 'lista',
        itens: [
          {
            titulo: 'Acesso autorizado ao inversor',
            texto: 'Você precisa ser o responsável pelo sistema ou ter autorização de quem é.',
          },
          {
            titulo: 'Wi-Fi funcionando',
            texto:
              'Tenha o nome da rede e a senha. O sinal precisa chegar até o local do inversor.',
          },
          {
            titulo: 'Seu celular',
            texto: 'É nele que o aplicativo será instalado e a conta, confirmada.',
          },
        ],
      },
      {
        titulo: 'Configuração pontual ou acompanhamento recorrente?',
        formato: 'colunas',
        itens: [
          {
            titulo: 'Configuração pontual',
            texto:
              'Um atendimento para deixar o aplicativo funcionando em seu nome. Depois disso, você mesmo acompanha a geração pelo celular.',
          },
          {
            titulo: 'Acompanhamento recorrente',
            texto: SITE.recursos.acompanhamentoRecorrente
              ? 'Um serviço contínuo, em que verificamos os dados periodicamente e avisamos você quando algo pede atenção. Consulte as condições pelo WhatsApp.'
              : 'Seria um serviço contínuo, com verificação periódica dos dados por um técnico. No momento, trabalhamos com atendimentos pontuais.',
          },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Outra empresa instalou meu sistema. Vocês atendem mesmo assim?',
        resposta:
          'Sim. Nosso trabalho é justamente o suporte a sistemas já instalados. Basta que você tenha autorização para dar acesso ao equipamento.',
      },
      {
        pergunta: 'A conta fica no meu nome?',
        resposta:
          'Sim. A conta é criada com os seus dados, e a senha fica com você. Se o cadastro atual pertence ao instalador, a transferência pode depender dele ou do fabricante.',
      },
      {
        pergunta: 'Energia solar e energia fotovoltaica são a mesma coisa?',
        resposta:
          'Energia fotovoltaica é a eletricidade gerada pelas placas a partir da luz do sol. Energia solar é um termo mais amplo, que inclui também o aquecimento de água. Nosso atendimento é para sistemas fotovoltaicos.',
      },
      {
        pergunta: 'O monitoramento funciona sem internet?',
        resposta:
          'Para ver os dados pelo celular a distância, o inversor precisa estar conectado à internet. Sem ela, o aplicativo deixa de atualizar, mas isso não quer dizer que o sistema parou de gerar.',
      },
      {
        pergunta: 'O monitoramento aumenta a geração de energia?',
        resposta:
          'Não por si só. Ele mostra quando a geração foge do normal, para você perceber antes e buscar uma avaliação.',
      },
      {
        pergunta: 'Dá para ver a geração de cada placa?',
        resposta:
          'Depende do equipamento. Sistemas com microinversor costumam mostrar os dados por placa. Nos demais, o mais comum é ver a geração do sistema como um todo.',
      },
      {
        pergunta: 'Preciso comprar algum equipamento?',
        resposta:
          'Muitos inversores já têm o módulo de comunicação. Se o seu não tiver ou se ele estiver com defeito, avisamos antes de qualquer custo.',
      },
      {
        pergunta: 'O inversor fica longe do roteador. Tem solução?',
        resposta:
          'Muitas vezes sim, mas depende da distância e do equipamento. Avaliamos o sinal no local e indicamos as opções, como reposicionar o roteador ou usar um repetidor.',
      },
    ],
    relacionados: ['inversor-solar-offline', 'visita-tecnica'],
  },
  {
    slug: 'inversor-solar-offline',
    h1: 'Inversor solar offline no aplicativo: o que fazer?',
    introducao: [
      'A falta de dados no aplicativo não comprova que o sistema parou de gerar. Na maioria das vezes, a palavra “offline” fala da comunicação: o inversor não está conseguindo enviar as informações pela internet.',
      'Fale com a gente: identificamos a causa e cuidamos da reconexão.',
    ],
    cta: 'Solicitar reconexão',
    imagem: 'offline',
    seo: {
      titulo: 'Inversor solar offline: o que fazer? | Monitora Solar',
      descricao: `Inversor offline no aplicativo nem sempre parou de gerar. Identificamos a causa e fazemos a reconexão ao Wi-Fi em ${CIDADES}.`,
      caminho: 'inversor-solar-offline',
      trilha: 'Inversor offline',
      mensagem:
        'Olá! Meu inversor aparece offline. A marca é [marca]{ e o aplicativo é [aplicativo]}.',
    },
    blocos: [
      {
        titulo: 'Causas possíveis',
        formato: 'lista',
        itens: [
          {
            titulo: 'Senha do Wi-Fi alterada',
            texto: 'O inversor guarda a senha antiga e deixa de entrar na rede.',
          },
          {
            titulo: 'Roteador ou provedor novo',
            texto: 'Mesmo com a internet funcionando no celular, o nome da rede pode ter mudado.',
          },
          {
            titulo: 'Sinal fraco no local do inversor',
            texto: 'Distância, paredes e obstáculos podem derrubar a conexão várias vezes ao dia.',
          },
          {
            titulo: 'Falha de comunicação',
            texto:
              'O módulo Wi-Fi do inversor, o aplicativo ou o servidor do fabricante podem estar com problema.',
          },
        ],
      },
      {
        titulo: 'O que fazemos',
        formato: 'lista',
        itens: [
          {
            titulo: 'Identificamos a causa',
            texto: 'Avaliamos a rede, o módulo de comunicação e a conta no aplicativo.',
          },
          {
            titulo: 'Reconectamos o inversor',
            texto: 'Configuramos o equipamento na rede Wi-Fi atual do imóvel.',
          },
          {
            titulo: 'Conferimos os dados',
            texto: 'Verificamos se as leituras voltaram a chegar ao aplicativo.',
          },
          {
            titulo: 'Indicamos o próximo passo',
            texto:
              'Se a causa não for a conexão, explicamos o que foi encontrado e, quando for o caso, apoiamos o chamado de garantia.',
          },
        ],
        aviso:
          'Por segurança, não abra nem mexa no inversor ou nos cabos: há risco de choque elétrico. Deixe a avaliação com a equipe técnica.',
      },
      {
        titulo: 'Atendimento remoto ou presencial',
        paragrafos: [
          'O atendimento remoto é feito por ligação e resolve, quando possível, o aplicativo, o acesso à conta e a conexão. Em alguns modelos, o técnico precisa estar ao lado do equipamento. Com a marca do inversor e o nome do aplicativo, avaliamos qual é o seu caso e informamos o orçamento antes de agendar.',
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Perco o histórico de geração enquanto o inversor está offline?',
        resposta:
          'Depende do modelo. Alguns guardam os dados e enviam quando a conexão volta; outros deixam uma lacuna no aplicativo. A energia gerada nesse período não é perdida por causa disso.',
      },
      {
        pergunta: 'Posso reconectar o inversor sozinho?',
        resposta:
          'Não recomendamos. O inversor é um equipamento elétrico e deve ser avaliado por um técnico. Fazemos a reconexão e testamos o aplicativo com você.',
      },
      {
        pergunta: 'A reconexão pode ser feita a distância?',
        resposta:
          'Às vezes, por ligação. Depende da marca, do tipo de módulo de comunicação e do acesso à conta. Informamos isso na conversa inicial, antes de agendar.',
      },
    ],
    relacionados: ['monitoramento-solar-cuiaba', 'visita-tecnica', 'garantia-inversor-solar'],
  },
  {
    slug: 'visita-tecnica',
    h1: 'Visita técnica para sistemas solares',
    introducao: [
      `Quando não dá para resolver a distância, vamos até o local avaliar o monitoramento do seu sistema fotovoltaico. Atendemos ${CIDADES}; outras localidades, sob consulta.`,
    ],
    cta: 'Solicitar visita técnica',
    imagem: 'visita',
    seo: {
      titulo: `Visita técnica para energia solar em ${CIDADES}`,
      descricao: `Visita técnica para avaliar monitoramento, conexão e alertas do seu sistema solar em ${CIDADES}. Veja como funciona e solicite um orçamento.`,
      caminho: 'visita-tecnica',
      trilha: 'Visita técnica',
      mensagem:
        'Olá! Gostaria de agendar uma visita técnica para meu sistema solar. Minha cidade é [cidade] e o problema é [descrição].',
    },
    blocos: [
      {
        titulo: 'Quando vale pedir uma visita',
        formato: 'lista',
        itens: [
          { texto: 'O inversor aparece offline no aplicativo.' },
          { texto: 'O modelo só permite configuração ao lado do equipamento.' },
          { texto: 'O sinal de Wi-Fi não chega bem ao inversor.' },
          { texto: 'A geração parece mais baixa que o normal.' },
          { texto: 'O aplicativo mostra um alerta que você não entende.' },
          { texto: 'Você prefere que alguém configure tudo e explique pessoalmente.' },
        ],
      },
      {
        titulo: 'O que pode ser verificado',
        formato: 'lista',
        itens: [
          { texto: 'Conexão do inversor e qualidade do sinal de internet no local.' },
          { texto: 'Configuração do aplicativo e acesso à sua conta.' },
          { texto: 'Alertas e códigos de erro registrados pelo equipamento.' },
          { texto: 'Dados de geração e possíveis causas de uma produção baixa.' },
          { texto: 'Informações do equipamento necessárias para um chamado de garantia.' },
        ],
        aviso:
          'Se a avaliação indicar necessidade de reparo elétrico ou de troca de equipamento, explicamos o que foi encontrado e quais são os próximos passos.',
      },
      {
        titulo: 'Como funciona',
        formato: 'passos',
        itens: [
          {
            titulo: 'Triagem',
            texto:
              'Pelo WhatsApp, você informa a cidade, a marca do inversor e o problema. Se der para resolver por ligação, sem visita, avisamos.',
          },
          {
            titulo: 'Orçamento',
            texto:
              'O valor depende do serviço e do deslocamento. Você recebe o orçamento antes de decidir.',
          },
          {
            titulo: 'Agendamento',
            texto: 'Combinamos data e horário conforme a disponibilidade da agenda e a sua.',
          },
          {
            titulo: 'Atendimento e registro',
            texto:
              'No fim, você recebe um resumo do que foi verificado, do que foi configurado e do que ainda precisa de atenção.',
          },
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Quanto custa a visita?',
        resposta:
          'O valor varia conforme o serviço e o deslocamento. Envie sua cidade e uma descrição do problema para receber um orçamento.',
      },
      {
        pergunta: 'Vocês atendem no mesmo dia?',
        resposta:
          'Depende da agenda e da sua localização. A data é combinada pelo WhatsApp, depois da triagem.',
      },
      {
        pergunta: 'O que devo preparar para a visita?',
        resposta:
          'Deixe livre o acesso ao inversor, tenha a senha do Wi-Fi e o celular em mãos e, se possível, separe a nota fiscal do equipamento.',
      },
    ],
    relacionados: [
      'inversor-solar-offline',
      'monitoramento-solar-cuiaba',
      'garantia-inversor-solar',
    ],
  },
  {
    slug: 'garantia-inversor-solar',
    h1: 'Acompanhamento de garantia de inversor solar',
    introducao: [
      'Acionar a garantia envolve reunir documentos, descrever a falha e responder às perguntas do fabricante. Cuidamos dessa parte com você, do primeiro registro até a resposta final.',
      'Somos um suporte independente. Não somos assistência autorizada nem representamos fabricantes.',
    ],
    cta: 'Consultar suporte de garantia',
    imagem: 'garantia',
    seo: {
      titulo: 'Garantia de inversor solar: apoio no chamado | Monitora Solar',
      descricao:
        'Apoio para reunir documentos, abrir o chamado de garantia do inversor solar com sua autorização e acompanhar as respostas do fabricante.',
      caminho: 'garantia-inversor-solar',
      trilha: 'Garantia do inversor',
      mensagem:
        'Olá! Preciso de apoio com a garantia do meu inversor solar. A marca é [marca] e o modelo é [modelo].',
    },
    blocos: [
      {
        titulo: 'Documentos e informações que reunimos',
        formato: 'lista',
        itens: [
          {
            titulo: 'Nota fiscal',
            texto: 'Do inversor ou do sistema completo, com a data da compra.',
          },
          {
            titulo: 'Modelo e número de série',
            texto:
              'Pela nota fiscal ou, se não constar, coletamos no equipamento durante a visita.',
          },
          {
            titulo: 'Registros do erro',
            texto: 'Capturas de tela do aplicativo e códigos que registramos no equipamento.',
          },
          {
            titulo: 'Histórico',
            texto: 'Quando o problema começou e o que já foi feito até agora.',
          },
        ],
      },
      {
        titulo: 'Como acompanhamos o chamado',
        formato: 'passos',
        itens: [
          {
            titulo: 'Conferência',
            texto: 'Verificamos se as informações estão completas e legíveis.',
          },
          {
            titulo: 'Autorização',
            texto: 'O chamado só é aberto depois que você autoriza o envio dos seus dados.',
          },
          {
            titulo: 'Abertura',
            texto: 'Registramos o problema no canal de atendimento do fabricante.',
          },
          {
            titulo: 'Acompanhamento',
            texto:
              'Repassamos as respostas e cuidamos dos testes ou documentos que o fabricante pedir.',
          },
        ],
      },
      {
        titulo: 'O que depende do fabricante',
        paragrafos: [
          'A cobertura, a aprovação do pedido, os prazos e a forma de reparo ou substituição são definidos pelo fabricante, conforme o termo de garantia do produto. Nosso trabalho é apresentar bem o caso e acompanhar as respostas; não podemos garantir o resultado.',
        ],
      },
    ],
    faq: [
      {
        pergunta: 'Não tenho a nota fiscal. Ainda posso acionar a garantia?',
        resposta:
          'Depende das regras do fabricante. Vale pedir uma segunda via à empresa que vendeu o sistema. O número de série também pode ajudar na consulta.',
      },
      {
        pergunta: 'Quanto tempo leva a análise?',
        resposta:
          'O prazo é definido pelo fabricante e varia de caso para caso. Avisamos você sempre que houver uma resposta.',
      },
      {
        pergunta: 'O apoio com a garantia é gratuito?',
        resposta:
          'Nosso serviço é independente do fabricante e tem orçamento próprio, informado antes de começarmos. Você também pode acionar o fabricante diretamente.',
      },
    ],
    relacionados: ['visita-tecnica', 'inversor-solar-offline'],
  },
];
