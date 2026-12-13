/* ================= OBRAS ================= */
const IMG = (n) => `assets/img/obras/${n}.jpg`;

window.OBRAS = [
  {
    id: "faetec", nome: "Escola Técnica FAETEC", cidade: "Rio de Janeiro", uf: "RJ",
    seg: "Educação", coords: [-22.874, -43.335], aprox: true, size: "xl",
    desc: "Estrutura em concreto aparente com balanços inclinados e lajes em vários níveis — escoramento em torres para vencer alturas e grandes projeções.",
    fotos: ["faetec-01", "faetec-03", "faetec-02", "faetec-05", "faetec-04", "faetec-06"],
  },
  {
    id: "tjmg", nome: "Tribunal de Justiça", cidade: "Minas Gerais", uf: "MG",
    seg: "Judiciário", coords: [-19.9227, -43.9451], aprox: true,
    desc: "Edifício institucional de múltiplos pavimentos com escoramento de lajes e vigas pavimento a pavimento.",
    fotos: ["tjmg-01", "tjmg-02", "tjmg-04", "tjmg-03"],
  },
  {
    id: "epic", nome: "Residencial Epic Tower", cidade: "Sorriso", uf: "MT",
    seg: "Residencial", coords: [-12.5445, -55.7234], aprox: true, size: "tall",
    desc: "Torre residencial com ciclo vertical de concretagens, incluindo laje nervurada escorada com escoras metálicas reguláveis.",
    fotos: ["epic-01", "epic-02", "epic-03", "epic-04", "epic-05"],
  },
  {
    id: "paranoa", nome: "Escola Técnica Paranoá", cidade: "Paranoá", uf: "DF",
    seg: "Educação", coords: [-15.7808, -47.7849],
    desc: "Escoramento de lajes e vigas com torres para pé-direito elevado em edificação educacional.",
    fotos: ["paranoa-01", "paranoa-02", "paranoa-03"],
  },
  {
    id: "sesc-ro", nome: "SESC Rio das Ostras", cidade: "Rio das Ostras", uf: "RJ",
    seg: "Lazer & Cultura", coords: [-22.5269, -41.945], aprox: true,
    desc: "Complexo de lazer com lajes de grandes vãos e beirais em balanço.",
    fotos: ["sesc-ro-01", "sesc-ro-02", "sesc-ro-03"],
  },
  {
    id: "sesc-ita", nome: "SESC Itaperuna", cidade: "Itaperuna", uf: "RJ",
    seg: "Lazer & Cultura", coords: [-21.207, -41.8894], aprox: true, size: "wide",
    desc: "Edificação horizontal extensa com escoramento distribuído em várias frentes de concretagem.",
    fotos: ["sesc-ita-01", "sesc-ita-02", "sesc-ita-03"],
  },
  {
    id: "viaduto", nome: "Recuperação Estrutural de Viaduto", cidade: "Rio de Janeiro", uf: "RJ",
    seg: "Infraestrutura", coords: [-22.889, -43.255], aprox: true, size: "tall",
    desc: "Torres de escoramento sob tabuleiro e junto aos pilares para aliviar a estrutura durante o reforço e a recuperação.",
    fotos: ["viaduto-03", "viaduto-01", "viaduto-02", "viaduto-04", "viaduto-05"],
  },
  {
    id: "saquarema", nome: "Escola Saquarema", cidade: "Saquarema", uf: "RJ",
    seg: "Educação", coords: [-22.9324, -42.4969], aprox: true,
    desc: "Malha de escoramento com vigas metálicas e escoras para lajes da escola.",
    fotos: ["saquarema-01", "saquarema-02", "saquarema-03"],
  },
  {
    id: "convencao", nome: "Centro de Convenções", cidade: "Rio de Janeiro", uf: "RJ",
    seg: "Eventos", coords: [-22.975, -43.39], aprox: true,
    desc: "Estrutura de grande porte em concreto para centro de eventos e convenções.",
    fotos: ["convencao-01"],
  },
].map((o) => ({ ...o, fotos: o.fotos.map(IMG) }));

/* ================= OBRA EM DESTAQUE =================
   Para mostrar fotos, coloque os arquivos em assets/img/obras/ e liste
   os nomes em "fotos" (ex.: ["barra-dor-01", "barra-dor-02"]).
   Sem fotos, o site exibe a ilustração técnica.
   ===================================================== */
window.DESTAQUE = {
  id: "barra-dor", nome: "Hospital Barra D'Or", cidade: "Barra da Tijuca · Rio de Janeiro", uf: "RJ",
  seg: "Saúde", coords: [-22.98446, -43.36282],
  desc: "Participação da Argento no escoramento da estrutura de concreto de um dos hospitais mais renomados do Rio de Janeiro.",
  fotos: [],
};
window.DESTAQUE.fotos = window.DESTAQUE.fotos.map(IMG);

/* ================= RAIO-X ================= */
window.XRAY = [
  { part: "laje", t: "Laje de concreto", d: "O concreto fresco pesa cerca de 2.500 kg/m³. Até atingir a resistência de projeto, todo esse peso — mais o de pessoas e equipamentos — é transferido para o escoramento.", tip: "Laje de 12 cm ≈ 300 kg/m² só de concreto." },
  { part: "barrote", t: "Barrotes / vigas secundárias", d: "Ficam logo abaixo da fôrma e recebem a carga da laje, distribuindo-a para as vigas principais. O espaçamento deles define a deformação do assoalho.", tip: "Espaçamento errado = laje “barriguda”." },
  { part: "viga", t: "Vigas principais", d: "Metálicas ou de madeira, levam a carga dos barrotes até os forcados. A capacidade da viga e o vão entre escoras precisam conversar.", tip: "É aqui que o projeto economiza peças." },
  { part: "forcado", t: "Forcado (cabeçal)", d: "A peça em “U” no topo da escora — a mesma do nosso logo. Encaixa e trava a viga, garantindo que a carga desça centrada pela escora.", tip: "Carga excêntrica reduz muito a capacidade da escora." },
  { part: "escora", t: "Escora metálica regulável", d: "Tubos telescópicos com ajuste fino de altura por rosca e pino. Cada modelo tem capacidade de carga que varia com a altura de trabalho.", tip: "Quanto mais estendida, menor a carga admissível." },
  { part: "contraventamento", t: "Contraventamento", d: "Travamentos horizontais e diagonais que impedem a flambagem e o deslocamento lateral do conjunto — essencial em pés-direitos altos e torres.", tip: "Sem travamento, a escora trabalha “solta”." },
  { part: "base", t: "Base e apoio no solo", d: "Placas de base e calços distribuem a carga no piso ou solo. Terreno mole, aterro ou laje inferior sem reescoramento são riscos clássicos.", tip: "Escoramento é tão forte quanto o seu apoio." },
];
