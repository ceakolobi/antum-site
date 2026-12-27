/** Modelos de site para o cliente escolher. Base: Projetos PRIME (Metamove), licença que permite personalizar,
 *  publicar e prestar serviço. É proibido vender o modelo em si: aqui oferecemos o serviço de criação do site. */
export interface ModeloSite {
  id: string;
  ramo: string;
  titulo: string;
  descricao: string;
  serveTambem: string;
  imagem: string;
  demo: string;
}

const img = (nome: string) =>
  `/imagens/modelos/antum-modelo-site-${nome}-automacao-servicos-de-automacao-e-tecnologia-no-brasil.jpg`;

export const MODELOS: ModeloSite[] = [
  {
    id: 'estetica-automotiva',
    ramo: 'Estética automotiva',
    titulo: 'O carro entra sujo e sai brilhando na tela',
    descricao: 'Conforme a pessoa rola a página, o carro passa por cada etapa: chegada, enxágue, polimento e revelação.',
    serveTambem: 'Lava-rápido, oficina, funilaria',
    imagem: img('estetica-automotiva'),
    demo: 'https://aspectus-estetica.vercel.app',
  },
  {
    id: 'pizzaria-restaurante',
    ramo: 'Pizzaria e restaurante',
    titulo: 'Dá fome antes de chegar ao cardápio',
    descricao: 'Da massa ao forno, as imagens acompanham a rolagem e levam o cliente direto para montar o pedido.',
    serveTambem: 'Hamburgueria, padaria, cafeteria',
    imagem: img('pizzaria-restaurante'),
    demo: 'https://frameform-web.lovable.app',
  },
  {
    id: 'barbearia',
    ramo: 'Barbearia',
    titulo: 'Do estilo ao horário marcado, sem ligação',
    descricao: 'Fotos grandes, apresentação dos barbeiros, preços à vista e um caminho direto até o agendamento.',
    serveTambem: 'Salão de beleza, estúdio de tatuagem',
    imagem: img('barbearia'),
    demo: 'https://screenshot-to-silhouette-861.lovable.app',
  },
  {
    id: 'manicure-nail-designer',
    ramo: 'Manicure e nail designer',
    titulo: 'O trabalho aparece de perto, em movimento',
    descricao: 'Uma mão em movimento mostra os estilos. Serviços, duração e valores ficam fáceis de encontrar.',
    serveTambem: 'Estética, sobrancelhas, maquiagem',
    imagem: img('manicure-nail-designer'),
    demo: 'https://pixel-perfect-replay-4194.lovable.app',
  },
  {
    id: 'piscinas',
    ramo: 'Piscinas',
    titulo: 'O cliente se imagina na própria casa',
    descricao: 'Da vista do jardim ao mergulho, a página apresenta formatos, acabamentos e como é a instalação.',
    serveTambem: 'Paisagismo, móveis planejados, construção',
    imagem: img('piscinas'),
    demo: 'https://bright-demo-story.lovable.app',
  },
  {
    id: 'loja-de-tintas',
    ramo: 'Loja de tintas',
    titulo: 'A cor escolhida pinta a página inteira',
    descricao: 'O visitante clica na cor e vê a lata, o fundo e até uma casa mudarem junto. Difícil esquecer.',
    serveTambem: 'Material de construção, decoração',
    imagem: img('loja-de-tintas'),
    demo: 'https://moba-five.vercel.app',
  },
  {
    id: 'farmacia',
    ramo: 'Farmácia',
    titulo: 'A porta abre e o cliente entra na loja',
    descricao: 'A fachada dá lugar ao interior em uma visita guiada pela rolagem, até chegar ao atendimento.',
    serveTambem: 'Clínica, ótica, loja física em geral',
    imagem: img('farmacia'),
    demo: 'https://pixel-to-page-studio-72.lovable.app',
  },
  {
    id: 'advocacia-juridico',
    ramo: 'Serviços jurídicos',
    titulo: 'Seriedade logo na primeira tela',
    descricao: 'Visual escuro com dourado, textos diretos e apresentação clara do que é oferecido.',
    serveTambem: 'Contabilidade, consultoria, sistemas',
    imagem: img('advocacia-juridico'),
    demo: 'https://vision-to-vertex-vessel.lovable.app',
  },
];
