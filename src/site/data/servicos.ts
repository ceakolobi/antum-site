/** Banners e explicações de cada serviço. Imagens: 1990x600 em public/imagens/banners. */
export interface ServicoBanner {
  productSlug: string;
  /** Final do endereço: /servicos/<url>. Não mudar depois de divulgado. */
  url: string;
  aba: string;
  gancho: string;
  resumo: string;
  imagem: string;
  alt: string;
  oQueE: string;
  passos: [string, string, string];
  exemplo: string;
  /** Ids de projetos do portfólio que mostram este serviço funcionando. */
  projetos: string[];
  duvidas: Array<{ pergunta: string; resposta: string }>;
}

const img = (nome: string) =>
  `/imagens/banners/antum-${nome}-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg`;

export const SERVICOS: ServicoBanner[] = [
  {
    productSlug: 'rpa-robos-de-software',
    url: 'robos-de-software-rpa',
    aba: 'RPA',
    gancho: 'Ainda tem gente copiando e colando o dia inteiro?',
    resumo:
      'O robô de software faz a parte repetitiva: abre o sistema, preenche, baixa, confere e avisa quando termina.',
    imagem: img('rpa-robo-de-software'),
    alt: 'Profissional conferindo documentos e contas à mão no escritório',
    oQueE:
      'RPA é um robô que não tem braço nem perna: é um programa que usa o computador como uma pessoa usaria, clicando e digitando, só que sem cansar.',
    passos: [
      'Você mostra a tarefa repetitiva, do jeito que faz hoje.',
      'Ensinamos o robô a fazer igual e testamos juntos.',
      'Ele roda sozinho, registra o que fez e avisa se algo der errado.',
    ],
    exemplo:
      'Todo mês alguém entra em um portal, baixa documentos de cada empresa e salva nas pastas. O robô faz, a pessoa só confere.',
    projetos: ['nexus-rpa'],
    duvidas: [
      {
        pergunta: 'O robô pode errar?',
        resposta: 'Pode, por exemplo quando o site que ele usa muda de tela. Por isso ele registra cada passo e avisa quando algo sai do esperado.',
      },
      {
        pergunta: 'Ele substitui a minha equipe?',
        resposta: 'Ele fica com o copiar e colar. A equipe confere o resultado e cuida do que precisa de gente.',
      },
      {
        pergunta: 'Por onde eu começo?',
        resposta: 'Por uma tarefa só, de preferência a mais repetida. Você vê funcionar antes de pensar na próxima.',
      },
    ],
  },
  {
    productSlug: 'saas-sob-medida',
    url: 'sistema-sob-medida',
    aba: 'SaaS',
    gancho: 'Sua empresa cresceu. A planilha não aguenta mais.',
    resumo:
      'Criamos o sistema da sua empresa, com o seu jeito de trabalhar. Abre no computador, no tablet e no celular.',
    imagem: img('saas-sistema-sob-medida'),
    alt: 'Responsável pelo estoque usando um sistema no tablet',
    oQueE:
      'SaaS é um sistema que funciona pela internet, sem instalar nada. Pode ser só para a sua equipe ou virar um produto que você vende por mensalidade.',
    passos: [
      'Entendemos como o trabalho é feito hoje, passo a passo.',
      'Montamos o sistema por partes, e você testa cada uma.',
      'Cada pessoa entra com a própria senha e vê só o que precisa.',
    ],
    exemplo:
      'Um médico abre a agenda, o prontuário e o financeiro no mesmo lugar, em vez de usar três programas diferentes.',
    projetos: ['drlhealth', 'drivo', 'prisma', 'yafit'],
    duvidas: [
      {
        pergunta: 'Por que fazer um sistema se já existem prontos?',
        resposta: 'Se um pronto resolve, dizemos isso. O sob medida vale quando você precisa mudar o seu jeito de trabalhar para caber no programa.',
      },
      {
        pergunta: 'Preciso esperar tudo ficar pronto para usar?',
        resposta: 'Não. O sistema é entregue por partes e você testa cada uma.',
      },
      {
        pergunta: 'Posso vender esse sistema para outras empresas?',
        resposta: 'Pode. É só avisar no começo, porque nesse caso os dados de cada empresa já nascem separados.',
      },
    ],
  },
  {
    productSlug: 'crms-saas',
    url: 'crm-de-vendas',
    aba: 'CRM',
    gancho: 'Cliente anotado no caderno é venda esquecida.',
    resumo:
      'O CRM guarda cada cliente, mostra em que pé está a conversa e lembra você de voltar a falar com ele.',
    imagem: img('crm-vendas'),
    alt: 'Vendedor conversando com uma cliente em uma loja',
    oQueE:
      'CRM é a agenda inteligente das suas vendas. Em vez de papel, conversa perdida e memória, tudo fica em um quadro só, do primeiro contato ao fechamento.',
    passos: [
      'O cliente entra pelo site, WhatsApp ou cadastro.',
      'Você arrasta o cartão dele: novo, orçamento, negociando, fechado.',
      'O sistema mostra quem está parado e precisa de retorno.',
    ],
    exemplo:
      'Três orçamentos ficaram sem resposta na semana passada. Com o CRM, você vê os três na tela e liga hoje.',
    projetos: ['harmony', 'brasil-redutores', 'madcorte'],
    duvidas: [
      {
        pergunta: 'Meus clientes estão em uma planilha. E agora?',
        resposta: 'Ela vira o ponto de partida. Na proposta combinamos como trazer esses clientes para o CRM.',
      },
      {
        pergunta: 'Um vendedor vê os clientes do outro?',
        resposta: 'Você escolhe. Cada pessoa tem a própria senha e vê o que você permitir.',
      },
      {
        pergunta: 'Funciona no celular?',
        resposta: 'Funciona. O CRM abre no navegador do celular, do tablet e do computador.',
      },
    ],
  },
  {
    productSlug: 'aplicativos-celular',
    url: 'aplicativos-de-celular',
    aba: 'Aplicativos',
    gancho: 'Seu cliente vive com o celular na mão. Sua empresa está nele?',
    resumo:
      'Criamos aplicativos para Android e iPhone, ligados ao sistema da sua empresa. Cada pessoa vê só o que é dela.',
    imagem: img('aplicativo-android-iphone'),
    alt: 'Mulher usando um aplicativo no celular',
    oQueE:
      'É o programa que fica no celular, com o ícone da sua empresa. Serve para o cliente marcar e consultar, ou para a equipe trabalhar fora do escritório.',
    passos: [
      'Definimos o que a pessoa precisa resolver pelo celular.',
      'Você instala uma versão de teste no seu aparelho e diz o que mudar.',
      'Depois de aprovado, preparamos a publicação nas lojas.',
    ],
    exemplo:
      'A profissional da clínica abre o aplicativo, vê a agenda do dia e pede para remarcar um horário, sem ligar para a recepção.',
    projetos: ['neurovoz'],
    duvidas: [
      {
        pergunta: 'Funciona em Android e iPhone?',
        resposta: 'Funciona. O mesmo projeto atende os dois. Você pode começar por um e lançar o outro depois.',
      },
      {
        pergunta: 'Preciso mesmo de um aplicativo?',
        resposta: 'Nem sempre. Um sistema que abre no navegador do celular resolve muitos casos e custa menos. Dizemos isso antes de começar.',
      },
      {
        pergunta: 'Quem paga a conta das lojas?',
        resposta: 'O Google e a Apple cobram a conta de desenvolvedor direto de quem publica. O ideal é que ela fique no nome da sua empresa, e ajudamos a abrir.',
      },
    ],
  },
  {
    productSlug: 'marina-sdr',
    url: 'marina-sdr',
    aba: 'Marina SDR',
    gancho: 'Quantos clientes você perdeu hoje por demorar a responder?',
    resumo:
      'A Marina é uma atendente de inteligência artificial que responde seu WhatsApp na hora, tira dúvidas e passa o cliente pronto para você.',
    imagem: img('marina-sdr-whatsapp'),
    alt: 'Lojista de avental respondendo clientes pelo celular',
    oQueE:
      'Uma atendente virtual que conversa pelo WhatsApp da sua empresa. Ela não dorme, não tira folga e só fala do que você ensinou.',
    passos: [
      'Você ensina: preços, horários e dúvidas mais comuns.',
      'Ela atende quem chama, a qualquer hora, e entende o que a pessoa quer.',
      'Quando o cliente está pronto, ela chama você para fechar.',
    ],
    exemplo:
      'São 22h e alguém pergunta o preço. Em vez de esperar até amanhã, e comprar do vizinho, a pessoa é atendida ali mesmo.',
    projetos: ['marina-sdr-produto', 'citrino-semijoias'],
    duvidas: [
      {
        pergunta: 'Preciso trocar o número do meu WhatsApp?',
        resposta: 'Não. A Marina atende no número que a sua empresa já usa.',
      },
      {
        pergunta: 'E se ela não souber responder?',
        resposta: 'Ela não inventa. Chama uma pessoa da sua equipe e passa a conversa.',
      },
      {
        pergunta: 'Vou pagar por mensagem?',
        resposta: 'Não. O plano é único, R$ 59,90 por mês, e você testa por 7 dias antes da primeira mensalidade.',
      },
    ],
  },
  {
    productSlug: 'sites-landing-pages',
    url: 'sites-e-landing-pages',
    aba: 'Sites',
    gancho: 'Seu cliente procurou no Google. Achou você ou o concorrente?',
    resumo:
      'Um site bonito, rápido no celular e feito para a pessoa entender o que você vende e chamar no WhatsApp.',
    imagem: img('site-landing-page'),
    alt: 'Mulher pesquisando empresas no notebook em casa',
    oQueE:
      'O site é a sua vitrine na internet. A landing page é uma página só, com um único objetivo: fazer a pessoa pedir orçamento, agendar ou comprar.',
    passos: [
      'Você conta o que vende e manda logo e fotos.',
      'A gente escreve, desenha e mostra o site pronto para você aprovar.',
      'Publicamos no seu endereço e preparamos para o Google encontrar.',
    ],
    exemplo:
      'Uma clínica recebe o pedido de agendamento já com nome, assunto e melhor horário, sem troca de dez mensagens.',
    projetos: ['unity-clinic', 'brasil-redutores', 'b4-digital'],
    duvidas: [
      {
        pergunta: 'Preciso escrever os textos?',
        resposta: 'Não. Você conta o que vende, a Antum escreve e você aprova antes de publicar.',
      },
      {
        pergunta: 'Site ou landing page: qual é o meu caso?',
        resposta: 'Se você quer apresentar a empresa inteira, é site. Se quer anunciar uma coisa só, como um curso ou uma promoção, é landing page.',
      },
      {
        pergunta: 'Já tenho um site. Dá para melhorar?',
        resposta: 'Dá. Olhamos o que você tem hoje e dizemos se vale reformar ou começar outro.',
      },
    ],
  },
  {
    productSlug: 'automacoes-ia-n8n',
    url: 'automacoes-com-ia',
    aba: 'Automações com IA',
    gancho: 'Seus sistemas não conversam? A gente apresenta.',
    resumo:
      'Ligamos WhatsApp, site, planilha, agenda e cobrança para a informação andar sozinha de um para o outro.',
    imagem: img('ia-n8n-integracao'),
    alt: 'Equipe em reunião acompanhando informações na tela do computador',
    oQueE:
      'Automação é a ponte entre os programas que você já usa. Aconteceu algo em um, o outro fica sabendo na hora, sem ninguém digitar de novo.',
    passos: [
      'Listamos os programas que você usa e onde a informação trava.',
      'Criamos as ligações entre eles (usamos a ferramenta n8n).',
      'Quando algo acontece, o resto anda sozinho e você é avisado.',
    ],
    exemplo:
      'O cliente preenche o formulário do site. Na mesma hora ele entra no CRM, recebe uma mensagem e o vendedor é avisado.',
    projetos: ['marina-sdr-produto', 'citrino-semijoias'],
    duvidas: [
      {
        pergunta: 'Preciso trocar os programas que uso?',
        resposta: 'Na maioria das vezes, não. Ligamos os que você já tem, sempre que eles permitem.',
      },
      {
        pergunta: 'Automação ou RPA: qual é o meu caso?',
        resposta: 'Se os seus programas conseguem conversar entre si, é automação. Se um deles não conversa com ninguém, o robô de RPA faz os cliques.',
      },
      {
        pergunta: 'Como sei que está funcionando?',
        resposta: 'Você recebe avisos do que aconteceu, e combinamos quem é avisado se algo parar.',
      },
    ],
  },
];

export const servicoPorSlug = (slug: string) => SERVICOS.find((s) => s.productSlug === slug);
