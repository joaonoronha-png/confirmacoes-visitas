# Argento Escoramentos — site institucional

Site estático (HTML + CSS + JS puro, sem build). Basta abrir `index.html` ou publicar a pasta no GitHub Pages / Netlify / Vercel.

## O que tem
- **Intro animada** (logo montando + contagem) com botão **"Pular intro"** (também pula com Esc/Enter).
- **Capa** com fotos reais das obras e atalho para a obra em destaque.
- **Faixa de obras** fina e discreta, sempre em movimento.
- **Soluções A–F** em carrossel lateral, com a foto ocupando o cartão.
- **Raio-X do escoramento**: botão que abre o diagrama interativo numa tela própria.
- **Obras**: destaque do Hospital Barra D'Or, galeria filtrável por estado e lightbox (setas, teclado, swipe).
- **Processo** em 6 etapas com linha de progresso.
- **Dúvidas**: botão que leva ao WhatsApp.
- **Contato + mapa interativo** (Leaflet, satélite) com a sede, as obras e "Como chegar" (Uber, Mapas do iPhone, Waze, Google Maps).
- **Botão flutuante de WhatsApp.**

O site não tem pedido de orçamento nem assistente virtual: o contato é sempre pelo WhatsApp.

## Onde editar
| O quê | Arquivo |
|---|---|
| WhatsApp, telefone, e-mail, endereço, horário, coordenadas da sede | `assets/js/config.js` |
| Obras (nome, cidade, fotos, coordenadas) | `assets/js/data.js` → `OBRAS` |
| Textos do raio-X | `assets/js/data.js` → `XRAY` |
| Fotos | `assets/img/obras/` |

> Contato comercial: Bibiana Lemos Mendes Vassallo (Gestora Comercial) · WhatsApp/telefone +55 21 99973-2284.
> ⚠️ Ainda provisórios em `config.js`: **e-mail**, **endereço da sede** (e coordenadas do mapa) e **horário**.
