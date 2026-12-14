// Todas as fotos e textos dos pratos ficam aqui. Para trocar uma foto,
// salve o arquivo em img/ e altere o campo "src".
const commons = (arquivo) => ({
  src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arquivo)}?width=1200`,
  credito: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(arquivo)}`,
  nome: arquivo
});

const FOTOS = {
  hero: { src: 'img/cozinha-chama.webp' },
  tropeiro: commons('Feijão tropeiro.jpg'),
  frango: null,   // sem foto livre encontrada: adicionar foto do restaurante
  costelinha: commons('Costillas de cerdo (2), AA Quesada (Costa Rica) 2009.jpg'),
  tutu: null,     // sem foto livre encontrada: adicionar foto do restaurante
  torresmo: commons('Torresmo a Pururuca.jpg'),
  pao: commons('Pão de queijo.jpg'),
  doces: commons('Doce-de-leite-na-palha.jpg'),
  lenha: commons('Chaminé fogão a lenha.jpg'),
  chama: { src: 'img/cozinha-chama.webp' },
  fogao: { src: 'img/cozinha-fogao.webp' },
  panelas: { src: 'img/cozinha-panelas.webp' }
};

const PRATOS = [
  ['tropeiro', 'Feijão tropeiro', 'Feijão, farinha, linguiça, ovos e couve em uma mistura de sustância.'],
  ['frango', 'Frango com quiabo', 'Frango bem dourado, quiabo e caldo encorpado, com angu ao lado.'],
  ['costelinha', 'Costelinha suína', 'Macia por dentro, corada por fora e temperada com alho.'],
  ['tutu', 'Tutu de feijão', 'Feijão cremoso engrossado com farinha, do jeito do interior.'],
  ['torresmo', 'Torresmo', 'Pele crocante e carne suculenta para abrir o apetite.'],
  ['pao', 'Pão de queijo', 'Polvilho e queijo, casquinha leve e miolo puxento.'],
  ['doces', 'Doces mineiros', 'Doce de leite, compotas e queijo para encerrar sem pressa.']
];

const GALERIA = [
  ['chama', 'Fogo alto na cozinha'],
  ['torresmo', 'Torresmo à pururuca'],
  ['lenha', 'Fogão a lenha'],
  ['fogao', 'Panelas no fogo'],
  ['pao', 'Pão de queijo'],
  ['panelas', 'O preparo de perto'],
  ['doces', 'Doce de leite na palha']
];
