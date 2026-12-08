// Configuração do sistema de confirmação de visitas.
// Para mudar um endereço, acrescentar empreendimento ou imobiliária, edite só este arquivo.
window.CONFIG = {
  // URL do Apps Script da planilha (Implantar → Nova implantação → App da Web).
  // Enquanto estiver vazia, o site funciona normalmente, mas não grava na planilha.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyd_G5x5K2nDmE_PH4VRodNXwcR2Jqtmxb-Z09hH2xS-2Yot1heD8wsmS-SWROTXIqzMg/exec",

  // Empreendimentos da Avanço Realizações (fonte: avancorealizacoes.com.br)
  EMPREENDIMENTOS: [
    { id: "marino", nome: "Marino by Breton", endereco: "Avenida Sobral Pinto, 4225 — Barra da Tijuca, Rio de Janeiro" },
    { id: "bhd", nome: "Barra Home Design", endereco: "Avenida Aldemir Martins, 750 — Barra da Tijuca, Rio de Janeiro" },
    { id: "signature", nome: "Signature Praia do Pepê", endereco: "Avenida do Pepê, 360 — Barra da Tijuca, Rio de Janeiro" },
    { id: "playa", nome: "Playa Exclusive Residences", endereco: "Avenida Sobral Pinto, 1385 (Posto 6) — Barra da Tijuca, Rio de Janeiro" },
    { id: "horizon", nome: "Horizon Pedra Branca", endereco: "Stand: Rua Benvindo de Novaes, esquina com Estrada dos Bandeirantes — Vargem Pequena, Rio de Janeiro",
      maps: "Rua Wellington Jones Paiva, 135, Vargem Pequena, Rio de Janeiro" },
    { id: "terrah", nome: "Terrah Américas Clube", endereco: "Rua Dom Bosco — Recreio dos Bandeirantes, Rio de Janeiro" },
    { id: "santahelena", nome: "Collection Santa Helena", endereco: "Avenida Luther King, 166 (Cond. Santa Helena) — Barra da Tijuca, Rio de Janeiro", unidades: ["Casa 1", "Casa 2"] },
    { id: "santahelena2", nome: "Collection Santa Helena 2", endereco: "Avenida Luther King, 99 — Barra da Tijuca, Rio de Janeiro" },
    { id: "alameda", nome: "Collection Alameda", endereco: "Rua José Leal da Silva, 135 (Cond. Alameda dos Eucaliptos) — Barra da Tijuca, Rio de Janeiro",
      unidades: ["Casa 1", "Casa 2", "Casa 3", "Casa 4", "Casa 5"] }
  ],

  // Imobiliárias parceiras: nome e cores aparecem no topo da página do cliente.
  // cor = botões; fundo = topo (cor ou degradê); logo = arquivo em assets/logos (branco/transparente); alturaLogo em px.
  IMOBILIARIAS: [
    { id: "lopes", nome: "Lopes", sub: "Prime", cor: "#e61746", fundo: "#e61746",
      logo: "assets/logos/lopes.png", alturaLogo: 46 },
    { id: "sawala", nome: "Sawala", sub: "Imobiliária", cor: "#d90d15",
      fundo: "radial-gradient(120% 140% at 50% 0%, #2b2b28 0%, #1b1b19 60%, #121211 100%)",
      logo: "assets/logos/sawala.png", alturaLogo: 74 },
    { id: "somma", nome: "Somma", sub: "Rio", cor: "#0a84e0",
      fundo: "linear-gradient(135deg, #0280f3 0%, #0aa8c8 55%, #12cf8d 100%)",
      botao: "linear-gradient(135deg, #0280f3 0%, #12cf8d 100%)",
      logo: "assets/logos/somma.png", alturaLogo: 82 },
    { id: "patrimovel", nome: "Patrimóvel", sub: "Imobiliária", cor: "#d6362b", fundo: "#d6362b",
      logo: "assets/logos/patrimovel.png", alturaLogo: 36 }
  ],

  // Visual usado para corretor autônomo (o nome digitado vira a "marca").
  AUTONOMO: { id: "autonomo", cor: "#1a2632", sub: "Corretor de imóveis" }
};
