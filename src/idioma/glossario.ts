import { FRASES } from './frases.ts';

/** Português do Brasil para português de Portugal. A ordem importa: expressões antes de palavras. */
const TROCAS: Array<[string, string]> = [
  ['sob medida', 'à medida'], ['loja virtual', 'loja online'], ['lojas virtuais', 'lojas online'],
  ['folha de pagamento', 'processamento salarial'],
  ['numa tela', 'num ecrã'], ['uma tela', 'um ecrã'], ['nas telas', 'nos ecrãs'], ['na tela', 'no ecrã'], ['das telas', 'dos ecrãs'], ['da tela', 'do ecrã'], ['às telas', 'aos ecrãs'], ['à tela', 'ao ecrã'], ['as telas', 'os ecrãs'], ['a tela', 'o ecrã'], ['telas', 'ecrãs'], ['tela', 'ecrã'],
  ['um aplicativo', 'uma aplicação'], ['os aplicativos', 'as aplicações'], ['o aplicativo', 'a aplicação'], ['dos aplicativos', 'das aplicações'], ['do aplicativo', 'da aplicação'], ['no aplicativo', 'na aplicação'], ['aplicativos', 'aplicações'], ['aplicativo', 'aplicação'],
  ['planilhas', 'folhas de cálculo'], ['planilha', 'folha de cálculo'],
  ['equipes', 'equipas'], ['equipe', 'equipa'], ['contatos', 'contactos'], ['contato', 'contacto'],
  ['celulares', 'telemóveis'], ['celular', 'telemóvel'], ['usuários', 'utilizadores'], ['usuário', 'utilizador'],
  ['uma senha', 'uma palavra-passe'], ['senhas', 'palavras-passe'], ['senha', 'palavra-passe'],
  ['arquivos', 'ficheiros'], ['arquivo', 'ficheiro'], ['estoques', 'stocks'], ['estoque', 'stock'],
  ['atendentes', 'assistentes'], ['atendente', 'assistente'], ['caminhões', 'camiões'], ['caminhão', 'camião'],
  ['cadastros', 'registos'], ['cadastro', 'registo'], ['registros', 'registos'], ['registro', 'registo'], ['registrar', 'registar'], ['registrada', 'registada'], ['registrado', 'registado'], ['cadastrar', 'registar'], ['cadastrado', 'registado'], ['cadastrada', 'registada'],
  ['varejo', 'retalho'], ['atacado', 'comércio por grosso'], ['recepção', 'receção'], ['gerenciar', 'gerir'], ['gerenciamento', 'gestão'],
  ['rastreamento', 'localização'], ['ônibus', 'autocarro'], ['nota fiscal', 'fatura'], ['notas fiscais', 'faturas'],
  ['notebook', 'portátil'], ['banheiro', 'casa de banho'], ['esporte', 'desporto'], ['academia', 'ginásio'], ['academias', 'ginásios'],
  ['fatos', 'factos'], ['fato', 'facto'], ['planejamento', 'planeamento'], ['planejar', 'planear'], ['controle', 'controlo'],
  ['econômico', 'económico'], ['eletrônico', 'eletrónico'], ['eletrônica', 'eletrónica'], ['eletrônicos', 'eletrónicos'], ['telefônico', 'telefónico'], ['autônomo', 'autónomo'], ['autônoma', 'autónoma'], ['gênero', 'género'], ['anônimo', 'anónimo'], 
  ['baixar', 'descarregar'], ['baixa', 'descarrega'], ['postagens', 'publicações'], ['postagem', 'publicação'], ['postar', 'publicar'],
  ['time', 'equipa'], ['times', 'equipas'], ['trem', 'comboio'], ['café da manhã', 'pequeno-almoço'],
];

const mapa = new Map(TROCAS);
const LETRA = 'A-Za-zÀ-ÖØ-öø-ÿ';
const padrao = new RegExp(
  `(?<![${LETRA}0-9@./_-])(${[...mapa.keys()].sort((a, b) => b.length - a.length).join('|')})(?![${LETRA}0-9@/_-])`, 'gi');

function mesmaCaixa(origem: string, destino: string) {
  if (origem.length > 1 && origem === origem.toUpperCase()) return destino.toUpperCase();
  return origem[0] === origem[0].toUpperCase() ? destino[0].toUpperCase() + destino.slice(1) : destino;
}

/** Em Portugal o sujeito "você" fica subentendido: "Você ensina" vira "Ensina". */
function semVoce(texto: string) {
  return texto
    .replace(/para você (?=[a-zà-ú]+[aeio]r(?![a-zà-ú]))/gi, (m) => (m[0] === 'P' ? 'Para ' : 'para '))
    .replace(/com você(?![a-zà-ú])/gi, 'consigo')
    .replace(/(para|por|de|em) você(?=[\s]*([.,;:!?]|$|\se\s|\sno\s|\sna\s))/gi, '$1 si')
    .replace(/Você ([a-zà-ú])/g, (_, l: string) => l.toUpperCase())
    .replace(/você /g, '');
}

/** Em Portugal o possessivo leva artigo: "Seu cliente" vira "O seu cliente". */
function comArtigo(texto: string) {
  return texto
    .replace(/(^|[.!?] )(Seus|Seu|Suas|Sua|Nossa|Nosso|Meus|Meu|Minha)(?= [a-zà-úA-Z])/g, (_, a: string, p: string) => {
      const art = p.endsWith('os') || p === 'Seus' || p === 'Meus' ? 'Os' : p.endsWith('as') ? 'As' : p.endsWith('a') ? 'A' : 'O';
      return `${a}${art} ${p.toLowerCase()}`;
    })
    .replace(/(deixar|registar|conhecer|perder|gerar|chamar|responder|receber) (seu|meu|sua|minha|seus|nossos)(?= )/g, (_, v: string, p: string) =>
      `${v} ${p.endsWith('os') || p.endsWith('us') ? 'os' : p.endsWith('a') ? 'a' : 'o'} ${p}`)
    .replace(/(?<![A-Za-zÀ-ú])(E|e)m (um|uma)(?= )/g, (_, e: string, u: string) => (e === 'E' ? 'N' : 'n') + u);
}

export function traduzir(texto: string) {
  let t = texto;
  for (const [de, para] of FRASES) if (t.includes(de)) t = t.split(de).join(para);
  return comArtigo(aplicarGlossario(semVoce(t)));
}

function aplicarGlossario(texto: string) {
  return texto.replace(padrao, (m) => mesmaCaixa(m, mapa.get(m.toLowerCase()) ?? m));
}
