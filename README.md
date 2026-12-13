# Argento Escoramentos — site institucional

Site estático (HTML + CSS + JS puro, sem build). Basta abrir `index.html` ou enviar os arquivos para qualquer hospedagem (veja "Como colocar no domínio da empresa").

## O que tem
- **Intro animada** (logo montando + contagem) com botão **"Pular intro"** (também pula com Esc/Enter).
- **Capa** com fotos reais das obras e atalho para a obra em destaque.
- **Faixa de obras** fina e discreta, sempre em movimento.
- **Soluções A–F** em carrossel lateral, com a foto ocupando o cartão.
- **Raio-X do escoramento**: botão que abre o diagrama interativo numa tela própria.
- **Obras**: destaque do Hospital Barra D'Or, galeria filtrável por estado e lightbox (setas, teclado, swipe).
- **Processo** em 6 etapas com linha de progresso.
- **Localização**: mapa interativo (Leaflet, satélite) com a sede, as obras, filtros e "Como chegar" (Uber, Mapas do iPhone, Waze, Google Maps).
- **Contato**: cartão da gerente comercial (WhatsApp e Ligar), e-mail, horário com aviso de "aberto/fechado agora" e o atalho "Alguma dúvida? Chamar no WhatsApp".
- **Botão flutuante de WhatsApp.**

O site não tem pedido de orçamento nem assistente virtual: o contato é sempre pelo WhatsApp.

## Como colocar no domínio da empresa
O site é uma pasta de arquivos prontos: funciona em qualquer hospedagem (Hostinger, Locaweb, HostGator, GoDaddy, KingHost etc.), sem instalar nada.
1. No painel da hospedagem, abra o **Gerenciador de arquivos** e entre na pasta do site (`public_html`; em algumas, `www` ou `httpdocs`).
2. Se houver um site antigo, guarde uma cópia e apague os arquivos antigos (principalmente `index.html` / `index.php`).
3. Envie o `.zip` do site para essa pasta e use **Extrair** (ou envie os arquivos já descompactados).
4. O `index.html` e a pasta `assets` precisam ficar **direto** dentro de `public_html`.
5. Ative o SSL/HTTPS (cadeado) no painel e abra o domínio.

Se o domínio não tiver hospedagem, dá para publicar pelo Lovable e ligar o domínio lá (More → Domains → Connect a domain you own; exige plano pago do Lovable).

## Onde editar
| O quê | Arquivo |
|---|---|
| WhatsApp, telefone, e-mail, endereço, horário, coordenadas da sede | `assets/js/config.js` |
| Obras (nome, cidade, fotos, coordenadas) | `assets/js/data.js` → `OBRAS` |
| Textos do raio-X | `assets/js/data.js` → `XRAY` |
| Fotos | `assets/img/obras/` |

> Contato comercial: Bibiana Lemos Mendes Vassallo (Gerente Comercial) · WhatsApp/telefone +55 21 99973-2284.
> ⚠️ Ainda provisórios em `config.js`: **e-mail**, **endereço da sede** (e coordenadas do mapa) e **horário**.
