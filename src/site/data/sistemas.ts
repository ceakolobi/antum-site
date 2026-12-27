/**
 * Sistemas próprios da Antum: um banner com logo e uma página de venda para cada um.
 * Só entra função que existe no sistema. O que está em teste é dito na página.
 */
export interface Sistema {
  id: string;
  /** /sistemas/<url>. Não mudar depois de divulgado. */
  url: string;
  /** Página pronta em outro endereço (Marina já tem a dela). */
  paginaPropria?: string;
  nome: string;
  tipo: string;
  /** Cor da marca do sistema, usada nos botões e destaques. */
  cor: string;
  gancho: string;
  resumo: string;
  descricaoGoogle: string;
  imagem: string;
  alt: string;
  link: string;
  textoLink: string;
  situacao: string;
  projeto: string;
  paraQuem: Array<[string, string]>;
  dores: Array<[string, string]>;
  tituloFuncoes: string;
  /** Curtas viram grade; `itens` vira sanfona. */
  funcoes: Array<{ nome: string; texto?: string; itens?: string[] }>;
  passos: Array<[string, string]>;
  /** Segunda foto, para sistema sem telas públicas. */
  foto?: { imagem: string; alt: string };
  telas?: { aviso: string; itens: Array<{ imagem: string; legenda: string }> };
  seguranca: string[];
  preco: { valor: string; texto: string };
  duvidas: Array<[string, string]>;
}

const S = 'automacao-servicos-de-automacao-e-tecnologia-no-brasil';
const banner = (n: string) => `/imagens/banners/antum-${n}-${S}.jpg`;
const tela = (n: string) => `/imagens/sistemas/antum-${n}-${S}.jpg`;

export const SISTEMAS: Sistema[] = [
  {
    id: 'nexus-rpa',
    url: 'nexus-rpa',
    nome: 'NEXUS RPA',
    tipo: 'RPA e contabilidade',
    cor: '#C50810',
    gancho: 'Seu cliente manda a foto. O NEXUS lê, organiza e deixa pronto para aprovar.',
    resumo:
      'Robôs, inteligência artificial e contabilidade no mesmo sistema, para escritórios contábeis e pequenas empresas.',
    descricaoGoogle:
      'NEXUS RPA: robôs de software, IA e contabilidade no mesmo sistema. Lançamentos, conciliação bancária, folha, eSocial, SPED e Reforma Tributária.',
    imagem: banner('nexus-rpa-contabilidade'),
    alt: 'Contador conferindo documentos e calculadora na mesa de trabalho',
    link: 'https://nexus.antum.com.br',
    textoLink: 'Abrir o NEXUS',
    situacao: 'Em uso, com novas funções a cada mês',
    projeto: 'nexus-rpa',
    foto: { imagem: `/imagens/antum-rpa-contabilidade-documentos-${S}.jpg`, alt: 'Profissional somando documentos com calculadora ao lado do notebook' },
    paraQuem: [
      ['Escritório de contabilidade', 'Atende várias empresas no mesmo lugar e troca de uma para outra com um clique.'],
      ['Pequena empresa e MEI', 'Manda a foto, a nota ou o extrato. O contador só confere e aprova.'],
      ['Equipe do escritório', 'Cada pessoa com o próprio acesso: contador, fiscal, folha ou somente leitura.'],
    ],
    dores: [
      ['Cliente manda comprovante solto no WhatsApp', 'Ele envia por um portal com PIN, sem precisar criar login.'],
      ['Alguém digita nota por nota', 'O sistema lê foto, XML, OFX e planilha e já sugere a classificação.'],
      ['A conciliação do banco vira madrugada', 'O que bate é baixado sozinho. A dúvida vai para uma fila de revisão.'],
      ['Entrar em portal por portal, todo mês', 'O robô faz o caminho repetido e registra cada passo.'],
    ],
    tituloFuncoes: 'Tudo o que o NEXUS faz',
    funcoes: [
      { nome: 'Robôs (RPA)', itens: ['Criação de robôs a partir do passo a passo da tarefa', 'Execução com registro de cada etapa', 'Pausa para aprovação humana', 'Cofre criptografado para senhas e certificados'] },
      { nome: 'Contabilidade', itens: ['Lançamentos e plano de contas por empresa', 'Balancete, balanço, DRE e razão', 'Custo da mercadoria vendida', 'Classificação de documentos com IA'] },
      { nome: 'Conciliação bancária', itens: ['Importação de extratos OFX e CSV', 'Baixa automática só quando há prova', 'Fila de revisão para os casos de dúvida', 'Contas a pagar e a receber'] },
      { nome: 'Conciliação fiscal', itens: ['Leitura de XML: NF-e, NFC-e, NFS-e e CT-e', 'Comparação das notas com o extrato', 'Aviso do que falta conferir', 'Lançamento da conta a partir da nota'] },
      { nome: 'Folha e eSocial', itens: ['Folha mensal, férias, 13º e rescisão', 'Holerites e encargos', 'Eventos do eSocial, envio e consulta de retorno', 'Em validação com contadores: confira os primeiros resultados'] },
      { nome: 'Reforma Tributária', itens: ['Validador de documentos fiscais', 'Sugestão de NCM e NBS com IA', 'Apuração assistida de CBS e IBS', 'Painel de prontidão e calendário de prazos'] },
      { nome: 'Imposto de Renda e SPED', itens: ['Controle das declarações de pessoa física', 'ECF, DEFIS e DASN-SIMEI', 'Documentos, prazos e recibos em um lugar', 'Geração do SPED ECD'] },
      { nome: 'Importação (DI e DUIMP)', itens: ['Registro, embarque e desembaraço', 'Simulação de custos e tributos', 'Variação cambial com a PTAX do Banco Central'] },
      { nome: 'Nota de serviço (NFS-e)', itens: ['Emissão direta no padrão nacional, com certificado A1', 'Individual ou em lote', 'Em testes no ambiente do governo, ainda não emite em uso real'] },
      { nome: 'Assistente de IA', itens: ['Responde com os dados da sua empresa', 'Consulta a sua base de conhecimento', 'Leva você até a tela certa'] },
    ],
    passos: [
      ['O cliente envia', 'Foto de comprovante, XML, extrato ou planilha, pelo celular ou computador.'],
      ['A IA lê e propõe', 'O documento vira um lançamento sugerido, com a classificação.'],
      ['O sistema confere', 'Cruza com o banco e com as notas e aponta o que não bate.'],
      ['Você aprova', 'Um clique. Nada com impacto fiscal vale sem uma pessoa confirmar.'],
    ],
    seguranca: [
      'Os dados de cada empresa ficam separados no banco',
      'Senhas e certificados criptografados no cofre',
      'Permissão por módulo e por ação',
      'Fechar e reabrir o período fica registrado',
    ],
    preco: { valor: 'Proposta conforme o tamanho', texto: 'Mostramos o sistema com exemplos do seu dia a dia e combinamos o plano para o seu escritório ou empresa.' },
    duvidas: [
      ['A IA lança sozinha na contabilidade?', 'Não por padrão. Ela lê e sugere, e você aprova. A IA propõe, o sistema valida, a pessoa decide.'],
      ['Preciso trocar o sistema que já uso?', 'Dá para começar por uma parte, como a conciliação ou um robô, e ver funcionando antes de mudar o resto.'],
      ['O NEXUS já emite nota fiscal?', 'A NFS-e está em testes no ambiente do governo. A liberação para uso real vem depois dessa validação.'],
      ['Folha e eSocial estão prontos?', 'Estão em validação com contadores. As tabelas de 2026 estão no sistema, e pedimos que você confira os primeiros resultados.'],
      ['Como meus clientes enviam os documentos?', 'Por um link com PIN, sem criar conta. Eles tiram a foto ou anexam o arquivo e pronto.'],
      ['Posso limitar o que a equipe vê?', 'Pode. Você convida por e-mail, escolhe o perfil e retira o acesso quando quiser.'],
    ],
  },
  {
    id: 'marina-sdr',
    url: 'marina-sdr',
    paginaPropria: '/marina-sdr',
    nome: 'Marina SDR',
    tipo: 'Atendente de IA no WhatsApp',
    cor: '#6D28D9',
    gancho: 'Quem responde o seu WhatsApp às 23h?',
    resumo: 'A Marina atende, descobre quem quer comprar, chama de volta quem sumiu e agenda a conversa com você.',
    descricaoGoogle: '',
    imagem: banner('marina-sdr-whatsapp'),
    alt: 'Lojista de avental respondendo clientes pelo celular',
    link: 'https://sdr.antum.com.br',
    textoLink: 'Testar 7 dias grátis',
    situacao: 'R$ 59,90 por mês, com 7 dias grátis',
    projeto: 'marina-sdr-produto',
    paraQuem: [], dores: [], tituloFuncoes: '', funcoes: [], passos: [], seguranca: [],
    preco: { valor: 'R$ 59,90 / mês', texto: '' },
    duvidas: [],
  },
  {
    id: 'drlhealth',
    url: 'drlhealth',
    nome: 'DrLHealth',
    tipo: 'Sistema para consultórios',
    cor: '#0A5FA8',
    gancho: 'O dia do consultório numa linha só.',
    resumo: 'Quem é o próximo, quem chegou e quem faltou. Agenda, prontuário, documentos e financeiro no mesmo lugar.',
    descricaoGoogle:
      'DrLHealth: agenda, prontuário, receitas e financeiro do consultório em um só sistema, com agendamento pelo link e atendente virtual no WhatsApp.',
    imagem: banner('drlhealth-sistema-para-consultorio'),
    alt: 'Médica atendendo uma paciente por vídeo no notebook',
    link: 'https://drlhealth.antum.com.br',
    textoLink: 'Abrir o DrLHealth',
    situacao: 'Em fase de testes: ainda não use com pacientes reais',
    projeto: 'drlhealth',
    paraQuem: [
      ['Médico', 'Abre o dia, atende, prescreve e finaliza sem trocar de programa.'],
      ['Recepção', 'Marca, confirma e recebe, sem ver o prontuário.'],
      ['Dono da clínica', 'Vê quem veio, quem faltou e quanto entrou no mês.'],
    ],
    dores: [
      ['Dois pacientes no mesmo horário', 'O sistema não aceita.'],
      ['Ficha de papel que ninguém acha', 'O histórico do paciente abre na hora do atendimento.'],
      ['Paciente que esquece a consulta', 'A atendente virtual confirma a presença e lembra antes.'],
      ['Não saber quanto sobrou no mês', 'O pagamento fica ligado à consulta e o resultado aparece sozinho.'],
    ],
    tituloFuncoes: 'Da marcação ao recibo',
    funcoes: [
      { nome: 'Agenda', texto: 'A recepção marca, com os horários que você definiu e sem conflito.' },
      { nome: 'Agendamento pelo link', texto: 'O paciente escolhe o dia e a hora só entre os horários livres.' },
      { nome: 'Prontuário', texto: 'Salva enquanto você escreve. Cada correção vira uma versão nova, com autor, data e motivo.' },
      { nome: 'Receitas e documentos', texto: 'Receita, atestado, exames e encaminhamento em PDF, com código de verificação.' },
      { nome: 'Evolução do paciente', texto: 'Pressão, peso, frequência e IMC viram gráfico a partir das consultas.' },
      { nome: 'Financeiro', texto: 'O que entrou, o que venceu e quanto sobrou, com recibo na hora.' },
      { nome: 'Relatórios', texto: 'Presenças, faltas e origem do dinheiro por período, com planilha para o contador.' },
      { nome: 'Atendente virtual', texto: 'Marca, confirma e lembra pelo WhatsApp. Se não souber, deixa recado para a recepção.' },
      { nome: 'Acessos por função', texto: 'Médico, recepção, financeiro e administrador, cada um com o que precisa.' },
    ],
    passos: [
      ['Definimos os horários', 'Dias de atendimento, duração da consulta e quem usa o sistema.'],
      ['O paciente marca', 'Pela recepção, pelo link ou pelo WhatsApp.'],
      ['Você atende', 'O prontuário e a receita ficam na mesma tela.'],
      ['O dia fecha sozinho', 'Pagamentos, faltas e retornos já aparecem no relatório.'],
    ],
    telas: {
      aviso: 'Telas reais do sistema, com pacientes fictícios.',
      itens: [
        { imagem: tela('drlhealth-tela-agenda'), legenda: 'Agenda da semana' },
        { imagem: tela('drlhealth-tela-prontuario'), legenda: 'Atendimento, com salvamento automático' },
      ],
    },
    seguranca: [
      'O prontuário abre só para o médico que atende o paciente',
      'Cada abertura de prontuário fica registrada',
      'A equipe da Antum não vê pacientes, só clínicas e mensalidades',
      'Mensagem só para quem autorizou',
    ],
    preco: { valor: 'Valores em definição', texto: 'Quem entrar em contato agora acompanha a fase de testes e recebe os valores assim que saírem.' },
    duvidas: [
      ['Já posso usar com meus pacientes?', 'Ainda não. O sistema está em testes, com pacientes fictícios. Você pode conhecer e dizer o que falta para o seu consultório.'],
      ['A recepção vê o prontuário?', 'Não. Ela vê a agenda, o cadastro e o pagamento do paciente.'],
      ['O paciente precisa baixar aplicativo?', 'Não. Ele marca pelo link, no navegador do celular, ou conversa pelo WhatsApp.'],
      ['E se eu corrigir um prontuário?', 'A versão anterior continua guardada, com quem mudou, quando e por quê.'],
    ],
  },
  {
    id: 'drivo',
    url: 'drivo',
    nome: 'Drivo',
    tipo: 'Gestão de frotas',
    cor: '#1D4ED8',
    gancho: 'Você sabe onde está cada veículo agora?',
    resumo: 'Mapa, manutenção, checklist e custos da frota em um lugar, com cada empresa vendo só os seus veículos.',
    descricaoGoogle:
      'Drivo: sistema de gestão de frotas com rastreamento no mapa, manutenção preventiva, checklists, abastecimento, motoristas e custos.',
    imagem: banner('drivo-gestao-de-frotas'),
    alt: 'Motorista na cabine de um caminhão amarelo',
    link: 'https://drivo.antum.com.br',
    textoLink: 'Abrir o Drivo',
    situacao: 'Disponível para demonstração',
    projeto: 'drivo',
    foto: { imagem: tela('drivo-inspecao-de-caminhao'), alt: 'Motorista de colete conferindo o caminhão no pátio' },
    paraQuem: [
      ['Transportadora', 'Acompanha a frota no mapa e sabe qual veículo precisa parar.'],
      ['Empresa com frota própria', 'Controla entregas, visitas e gastos sem depender de planilha.'],
      ['Central de rastreamento', 'Atende vários clientes, cada um com o próprio acesso e os próprios veículos.'],
    ],
    dores: [
      ['A manutenção só acontece quando quebra', 'O sistema avisa antes, por quilometragem ou por data.'],
      ['Checklist de papel que ninguém lê', 'O motorista preenche no celular, com foto, e a falha vira ordem de serviço.'],
      ['Documento vencido na estrada', 'Os vencimentos aparecem antes do prazo.'],
      ['Ninguém sabe quanto custa cada veículo', 'Combustível, peças e serviços somados por veículo.'],
    ],
    tituloFuncoes: 'Tudo da frota em um painel',
    funcoes: [
      { nome: 'Rastreamento no mapa', texto: 'Posição dos veículos em tempo real, com rastreadores GPS compatíveis.' },
      { nome: 'Checklists digitais', texto: 'Inspeção antes da viagem, com fotos e apontamento do que precisa de conserto.' },
      { nome: 'Manutenção preventiva', texto: 'Planos por quilometragem ou tempo, com aviso do que está chegando.' },
      { nome: 'Ordens de serviço', texto: 'Do problema encontrado até a liberação do veículo, com peças e mão de obra.' },
      { nome: 'Abastecimentos', texto: 'Notas, hodômetro e consumo por quilômetro.' },
      { nome: 'Custos e indicadores', texto: 'Quanto cada veículo gasta e onde está o excesso.' },
      { nome: 'Motoristas', texto: 'Cadastro, habilitação e vencimentos.' },
      { nome: 'Clientes e contratos', texto: 'Para quem administra a frota de outras empresas, com planos e faturas.' },
      { nome: 'Assistente de IA', texto: 'Ajuda a cadastrar e tira dúvidas sobre o sistema e o rastreamento.' },
    ],
    passos: [
      ['Cadastramos a frota', 'Veículos, motoristas e documentos. Se houver planilha, ela é o ponto de partida.'],
      ['Testamos o rastreador', 'O aparelho passa por uma área de testes antes de ir para o veículo.'],
      ['A equipe usa no celular', 'Checklist, abastecimento e avisos no dia a dia.'],
      ['Você decide com números', 'Custos e manutenções em um painel só.'],
    ],
    seguranca: [
      'Cada empresa vê só os próprios veículos',
      'Verificação em duas etapas para administradores',
      'Exclusões podem ser desfeitas',
      'Acesso por função para cada usuário',
    ],
    preco: { valor: 'Proposta pelo tamanho da frota', texto: 'Diga quantos veículos você tem e se já usa rastreador. Montamos a proposta com esses dois dados.' },
    duvidas: [
      ['Funciona com o rastreador que eu já tenho?', 'Depende do modelo. Testamos o seu aparelho antes de instalar nos veículos.'],
      ['Preciso de rastreador para usar?', 'Não. Manutenção, checklist, documentos e custos funcionam sem ele. O mapa precisa do aparelho.'],
      ['Serve para carro e moto?', 'Serve. Você cadastra carros, motos, vans, caminhões e máquinas.'],
      ['Tenho clientes com frotas diferentes. Dá para separar?', 'Dá. Cada cliente entra com o próprio acesso e vê só o que é dele.'],
    ],
  },
  {
    id: 'hagoth',
    url: 'hagoth',
    nome: 'Hagoth',
    tipo: 'Posts prontos com IA',
    cor: '#7C3AED',
    gancho: 'O que postar hoje? O Hagoth já fez.',
    resumo: 'Conte o que você vende e receba a legenda, as hashtags e a arte com a sua logo. Dá para testar sem cadastro.',
    descricaoGoogle:
      'Hagoth: crie posts para Instagram com inteligência artificial. Legenda, hashtags e arte com foto e logo, no estilo do seu ramo.',
    imagem: banner('hagoth-posts-instagram-ia'),
    alt: 'Pessoa fotografando um vestido no ateliê com o celular',
    link: 'https://hagoth.antum.com.br',
    textoLink: 'Testar sem cadastro',
    situacao: 'No ar, com teste sem cadastro',
    projeto: 'hagoth',
    paraQuem: [
      ['Quem cuida do próprio Instagram', 'Salão, oficina, loja, clínica: descreva o negócio e pronto.'],
      ['Social media', 'Atende vários clientes, com logo e histórico de cada negócio.'],
      ['Quem não sabe usar programa de arte', 'Você pede a mudança escrevendo, sem editor complicado.'],
    ],
    dores: [
      ['Perfil parado há semanas', 'Um post completo em poucos cliques.'],
      ['Arte igual à de todo mundo', '10 modelos diferentes, escolhidos conforme o ramo.'],
      ['Legenda que não sai', 'O texto vem no tom que você escolher.'],
      ['Esquecer de postar', 'Uma agenda mostra o que está programado.'],
    ],
    tituloFuncoes: 'O que vem em cada post',
    funcoes: [
      { nome: 'Legenda e hashtags', texto: 'Texto no tom da sua marca, com hashtags do seu ramo.' },
      { nome: 'Arte com foto real', texto: '10 modelos, com a sua cor e uma foto que combina com o assunto.' },
      { nome: 'Mudança por pedido', texto: 'Escreva "deixe mais claro" ou "troque o título" e a arte muda.' },
      { nome: 'Sua logo na arte', texto: 'Escolha a posição, o tamanho e a transparência.' },
      { nome: 'Agenda', texto: 'Programe o dia de cada post e veja tudo em um calendário.' },
      { nome: 'Histórico', texto: 'Busca, filtros e favoritos para reaproveitar o que deu certo.' },
    ],
    passos: [
      ['Descreva o negócio', 'O ramo e o assunto do post.'],
      ['Receba pronto', 'Legenda, hashtags e arte, criados juntos.'],
      ['Peça ajustes', 'Com as suas palavras, até ficar do seu jeito.'],
      ['Baixe e publique', 'A imagem baixa e a legenda já fica copiada.'],
    ],
    telas: {
      aviso: 'Exemplos criados no Hagoth, com negócios fictícios.',
      itens: [
        { imagem: tela('hagoth-post-barbearia'), legenda: 'Barbearia' },
        { imagem: tela('hagoth-post-pizzaria'), legenda: 'Pizzaria' },
        { imagem: tela('hagoth-post-pet-shop'), legenda: 'Pet shop' },
      ],
    },
    seguranca: [
      'Cada conta vê só os próprios posts',
      'Você revisa tudo antes de publicar',
      'A logo e os textos continuam seus',
      'Entrada com e-mail e senha',
    ],
    preco: { valor: 'Teste sem pagar', texto: 'Crie um post de teste sem cadastro. Os planos ficam no site do Hagoth.' },
    duvidas: [
      ['Ele publica sozinho no Instagram?', 'Ainda não. Hoje você baixa a arte, copia a legenda e publica.'],
      ['Preciso saber mexer com arte?', 'Não. Você escreve o que quer mudar e o Hagoth refaz.'],
      ['Posso usar para mais de um negócio?', 'Pode. O histórico fica separado por ramo.'],
      ['Os textos podem ter erro?', 'Podem, como qualquer texto de IA. Leia antes de publicar, principalmente preços e datas.'],
    ],
  },
  {
    id: 'yafit',
    url: 'yafit',
    nome: 'Yafit',
    tipo: 'Gestão para salões e estética',
    cor: '#BE123C',
    gancho: 'Cadeira vazia não paga aluguel.',
    resumo: 'Agenda, clientes, vendas, estoque e comissões do salão em uma tela, para você ver onde está perdendo dinheiro.',
    descricaoGoogle:
      'Yafit: sistema para salão de beleza, barbearia e estética, com agenda, clientes, vendas, estoque, comissões e financeiro. Veja a demonstração.',
    imagem: banner('yafit-sistema-salao-de-beleza'),
    alt: 'Cabeleireira secando o cabelo de uma cliente no salão',
    link: 'https://yafit.antum.com.br',
    textoLink: 'Abrir a demonstração',
    situacao: 'Em demonstração, com dados de exemplo',
    projeto: 'yafit',
    paraQuem: [
      ['Salão de beleza', 'Vários profissionais, vários serviços e uma agenda só.'],
      ['Barbearia', 'Horário marcado, venda no balcão e comissão de cada barbeiro.'],
      ['Estética', 'Histórico do cliente, produtos usados e próximos retornos.'],
    ],
    dores: [
      ['Horário marcado no caderno', 'A agenda mostra o dia por profissional.'],
      ['Comissão calculada na mão', 'O extrato de cada profissional sai das vendas.'],
      ['Produto que acaba sem aviso', 'O estoque mínimo acende um alerta.'],
      ['Conta esquecida', 'O financeiro mostra o que vence.'],
    ],
    tituloFuncoes: 'O salão inteiro em um sistema',
    funcoes: [
      { nome: 'Agenda', texto: 'Por dia ou por profissional, com lista de espera.' },
      { nome: 'Clientes', texto: 'Cadastro e histórico de atendimentos.' },
      { nome: 'Serviços e combos', texto: 'Preços, duração e pacotes.' },
      { nome: 'Vendas no balcão', texto: 'Serviço e produto na mesma venda.' },
      { nome: 'Estoque', texto: 'Entrada, saída e aviso de produto acabando.' },
      { nome: 'Financeiro e comissões', texto: 'Fluxo de caixa, contas a pagar e repasse da equipe.' },
      { nome: 'Fidelidade', texto: 'Ações para o cliente voltar.' },
      { nome: 'Relatórios', texto: 'Serviços mais vendidos e ocupação da agenda.' },
      { nome: 'Mais de uma unidade', texto: 'Troque de salão sem sair do sistema.' },
    ],
    passos: [
      ['Veja a demonstração', 'Navegue pela agenda, clientes e vendas. Os dados são de exemplo.'],
      ['Conte como o salão funciona', 'Profissionais, serviços, comissões e horários.'],
      ['Preparamos o seu', 'Com a sua logo, os seus preços e o seu banco de dados.'],
      ['A equipe começa a usar', 'Mostramos cada parte e acompanhamos o início.'],
    ],
    telas: {
      aviso: 'Telas da demonstração, com salão e clientes fictícios.',
      itens: [
        { imagem: tela('yafit-tela-agenda'), legenda: 'Agenda dos profissionais' },
        { imagem: tela('yafit-tela-servicos'), legenda: 'Serviços e combos' },
      ],
    },
    seguranca: [
      'Cada salão com o próprio banco de dados',
      'Senha para cada pessoa da equipe',
      'O dono escolhe quem vê o financeiro',
      'Você pode pedir a cópia dos seus dados',
    ],
    preco: { valor: 'Sob consulta', texto: 'O valor depende do número de profissionais e do que você quer usar primeiro.' },
    duvidas: [
      ['Já posso usar no meu salão?', 'O endereço aberto é uma demonstração. Para uso real, preparamos o seu, com banco de dados e acessos próprios.'],
      ['Funciona no celular?', 'Funciona no navegador do celular, do tablet e do computador.'],
      ['Tem atendente no WhatsApp?', 'A Marina SDR pode atender o WhatsApp do salão. Combinamos a ligação entre os dois na proposta.'],
      ['Tenho duas unidades. Serve?', 'Serve. Você troca de uma para outra no mesmo acesso.'],
    ],
  },
];

export const sistemaPorUrl = (url: string) => SISTEMAS.find((s) => s.url === url && !s.paginaPropria);
export const caminhoSistema = (s: Sistema) => s.paginaPropria ?? `/sistemas/${s.url}`;
export const sistemaDoProjeto = (projeto: string) => SISTEMAS.find((s) => s.projeto === projeto);
