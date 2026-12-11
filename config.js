// ===== CONFIGURAÇÃO DA LOJA (editar aqui) =====
const SITE = {
  marca: "DS Dripp Superior",
  whatsapp: "258856988026",     // número do vendedor (258, sem + nem espaços)
  redes: {                       // se preencheres o "url", o nome passa a ser um link
    tiktok:    { texto: "ds dripp superior", url: "" },
    facebook:  { texto: "DS dripp superior", url: "" },
    instagram: { texto: "DS dripp superior", url: "" }
  },
  chamadas: "857568340",        // número para chamadas (sem +, com 258 à frente se quiseres: o site acrescenta)
  endereco: 'Hulene "B", Maputo, Moçambique',
  desde: 2023,
  horario: "",                   // opcional, ex: "Segunda a sábado, 8h às 18h"
  historia: [
    "A DS Dripp Superior surgiu em 2023 da visão ousada e determinada dos irmãos Milton e Carlos, que acreditaram que a moda pode ser muito mais do que vestir.",
    "A marca nasceu como um movimento, unindo estilo, identidade e atitude, para todos os que se recusam a ser comuns.",
    "Cada peça carrega a essência da superioridade: não no sentido de estar acima dos outros, mas de estar acima das próprias limitações, buscando sempre o próximo nível."
  ],
  fraseFinal: "DS Dripp Superior é sobre vestir confiança.",
  // fotos que correm no topo do site (ids de PRODUTOS), 3 colunas
  hero: [
    ["colete-balaclava","conjunto-chamas-laranja","casaco-longo-preto","conjunto-chamas-fogo"],
    ["conjunto-chamas-vermelho","colete-cargo-preto","casaco-longo-branco","conjunto-chamas-branco"],
    ["conjunto-verde","conjunto-branco-vermelho","conjunto-preto","conjunto-chamas-preto"]
  ]
};

// ===== PEÇAS =====
// preco: número em MT (ex: 2899). Com null, o preço não aparece.
// cat: Conjuntos, Casacos, T-shirts, Camisas ou Acessórios (cria os filtros sozinho)
// foto: img/<id>.webp (grande) e img/peq/<id>.webp (leve). w e h são o tamanho da foto leve.
// extra: (opcional) outras fotos da mesma peça, ex: extra: ["conjunto-polo-preto-2"]
const PRODUTOS = [
 {
  "id": "conjunto-chamas-laranja",
  "n": 1,
  "nome": "Conjunto Chamas Laranja",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em laranja, com chamas brancas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "conjunto-cruz-vermelho",
  "n": 2,
  "nome": "Conjunto Cruz Vermelho",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta vermelha de mangas curtas e calças boca de sino pretas com painéis vermelhos, fechos e cruzes. Feito na oficina da DS.",
  "w": 640,
  "h": 683
 },
 {
  "id": "conjunto-verde",
  "n": 3,
  "nome": "Conjunto Verde",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo em verde, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "conjunto-chamas-vermelhas",
  "n": 4,
  "nome": "Conjunto Chamas Vermelhas",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta e calças largas em preto, com chamas vermelhas e o símbolo DS.",
  "w": 640,
  "h": 1227
 },
 {
  "id": "colete-cargo-preto",
  "n": 5,
  "nome": "Colete Cargo Preto",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Colete com bolso utilitário e calças cargo largas em preto, com o símbolo DS.",
  "w": 640,
  "h": 821
 },
 {
  "id": "conjunto-tiedye-laranja",
  "n": 6,
  "nome": "Conjunto Tie-dye Laranja",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "T-shirt tie-dye em laranja e preto, com calças pretas de riscas desgastadas.",
  "w": 640,
  "h": 1422
 },
 {
  "id": "conjunto-chamas-preto",
  "n": 7,
  "nome": "Conjunto Chamas Preto",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em preto, com chamas brancas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "conjunto-cruz-preto-branco",
  "n": 8,
  "nome": "Conjunto Cruz",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "T-shirt branca curta com cruz preta e calças pretas largas com cruz branca.",
  "w": 640,
  "h": 1462
 },
 {
  "id": "casaco-longo-preto",
  "n": 9,
  "nome": "Casaco Longo Preto",
  "cat": "Casacos",
  "preco": null,
  "desc": "Casaco longo preto de corte largo, com o símbolo DS ao peito.",
  "w": 580,
  "h": 1050
 },
 {
  "id": "conjunto-denim-azul",
  "n": 10,
  "nome": "Conjunto Denim Azul",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "T-shirt e calças de ganga azul lavada, com cruz aplicada e corrente.",
  "w": 640,
  "h": 959
 },
 {
  "id": "conjunto-branco",
  "n": 11,
  "nome": "Conjunto Branco",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo em branco, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "conjunto-polo-preto",
  "n": 12,
  "nome": "Conjunto Polo Preto",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Polo e calças pretas com o símbolo DS. Nas fotos, com boné Be Superior e luvas azuis.",
  "w": 640,
  "h": 1137,
  "extra": [
   "conjunto-polo-preto-2"
  ]
 },
 {
  "id": "conjunto-chamas-vermelho",
  "n": 13,
  "nome": "Conjunto Chamas Vermelho",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em vermelho, com chamas brancas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "conjunto-listras",
  "n": 14,
  "nome": "Conjunto Listras",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "T-shirt branca de listas pretas e calças pretas com faixas brancas, com o símbolo DS.",
  "w": 640,
  "h": 1252
 },
 {
  "id": "conjunto-vermelho",
  "n": 15,
  "nome": "Conjunto Vermelho",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo em vermelho, com o símbolo DS.",
  "w": 640,
  "h": 968
 },
 {
  "id": "tshirt-tiedye-vermelha",
  "n": 16,
  "nome": "T-shirt Tie-dye Vermelha",
  "cat": "T-shirts",
  "preco": null,
  "desc": "T-shirt tie-dye em vermelho e rosa, com a frase Be Superior to Yourself.",
  "w": 640,
  "h": 1137
 },
 {
  "id": "conjunto-branco-vermelho",
  "n": 17,
  "nome": "Conjunto Branco e Vermelho",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta branca e calças cargo vermelhas, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "ds-bag",
  "n": 18,
  "nome": "DS Bag",
  "cat": "Acessórios",
  "preco": 1200,
  "desc": "Saco de viagem preto com o símbolo DS.",
  "w": 640,
  "h": 404
 },
 {
  "id": "conjunto-ds-preto",
  "n": 19,
  "nome": "Conjunto DS Preto",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "T-shirt curta e calças largas em preto, com o logótipo DS Dripp Superior a branco.",
  "w": 640,
  "h": 958
 },
 {
  "id": "conjunto-chamas-branco",
  "n": 20,
  "nome": "Conjunto Chamas Branco",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em branco, com chamas vermelhas e o símbolo DS.",
  "w": 640,
  "h": 848
 },
 {
  "id": "conjunto-preto-branco",
  "n": 21,
  "nome": "Conjunto Preto e Branco",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "T-shirt branca larga e calças pretas largas, com bolsa DS.",
  "w": 640,
  "h": 1226
 },
 {
  "id": "colete-balaclava",
  "n": 22,
  "nome": "Colete Cargo com Balaclava",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Colete utilitário, calças cargo largas e balaclava DS, tudo em preto.",
  "w": 640,
  "h": 785
 },
 {
  "id": "tshirt-crop-branca",
  "n": 23,
  "nome": "T-shirt Crop Branca",
  "cat": "T-shirts",
  "preco": null,
  "desc": "T-shirt curta branca com o logótipo DS Dripp Superior a preto.",
  "w": 640,
  "h": 425
 },
 {
  "id": "casaco-longo-branco",
  "n": 24,
  "nome": "Casaco Longo Branco",
  "cat": "Casacos",
  "preco": null,
  "desc": "Casaco longo branco de corte largo, com o símbolo DS.",
  "w": 580,
  "h": 1050
 },
 {
  "id": "conjunto-tiedye-azul",
  "n": 25,
  "nome": "Conjunto Tie-dye Azul",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "T-shirt tie-dye azul e calças pretas com faixas brancas e o símbolo DS.",
  "w": 640,
  "h": 1422
 },
 {
  "id": "conjunto-chamas-fogo",
  "n": 26,
  "nome": "Conjunto Chamas Fogo",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta de mangas curtas e calças largas em preto, com chamas em tons de laranja e o símbolo DS.",
  "w": 640,
  "h": 849
 },
 {
  "id": "tshirt-ds-2026",
  "n": 27,
  "nome": "T-shirt DS 2026",
  "cat": "T-shirts",
  "preco": null,
  "desc": "T-shirt preta e branca em duas partes, com o logótipo DS 2026.",
  "w": 640,
  "h": 640
 },
 {
  "id": "conjunto-verde-branco",
  "n": 28,
  "nome": "Conjunto Verde e Branco",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta verde e calças cargo brancas, com o símbolo DS.",
  "w": 640,
  "h": 989
 },
 {
  "id": "conjunto-preto",
  "n": 29,
  "nome": "Conjunto Preto",
  "cat": "Conjuntos",
  "preco": 2899,
  "desc": "Jaqueta e calças cargo pretas, com o símbolo DS.",
  "w": 640,
  "h": 976
 },
 {
  "id": "conjunto-denim-cruz",
  "n": 30,
  "nome": "Conjunto Denim Cruz",
  "cat": "Conjuntos",
  "preco": null,
  "desc": "Jaqueta e calças em ganga preta desgastada, com aplicações em cruz.",
  "w": 640,
  "h": 642
 },
 {
  "id": "camisas-ds",
  "n": 31,
  "nome": "Camisas DS",
  "cat": "Camisas",
  "preco": null,
  "desc": "Camisas preta e branca com o nome DS Dripp Superior.",
  "w": 640,
  "h": 773
 }
];
