# Prompt — Site da Argento Escoramentos

Use este prompt para recriar, continuar ou ajustar o site em outra ferramenta (Claude, ChatGPT, Lovable, Cursor, v0 etc.). Ele descreve o site **exatamente como está** neste pacote. Se a ferramenta aceitar arquivos, envie junto o `.zip` com o código.

---

## Prompt

Crie um site institucional de uma página para a **Argento Escoramentos**, empresa do Rio de Janeiro especializada em **escoramento metálico para estruturas de concreto**: escoras reguláveis, torres de escoramento, vigas, forcados, projeto de escoramento, entrega, apoio à montagem e retirada. Atende edifícios, obras públicas, indústria e infraestrutura (viadutos, pontes e recuperação estrutural). Todo o texto é em **português do Brasil**.

**Tecnologia:** HTML + CSS + JavaScript puro, sem framework e sem etapa de build. Arquivos: `index.html`, `assets/css/style.css`, `assets/js/config.js` (dados de contato), `assets/js/hours.js` (calcula "aberto/fechado agora"), `assets/js/data.js` (obras e textos do raio-X) e `assets/js/main.js` (interações). Única biblioteca externa: **Leaflet 1.9.4** (unpkg). Fontes do Google: **Archivo** (eixo de largura `wdth`, usado nos títulos condensados) e **JetBrains Mono** (rótulos técnicos). Deve funcionar abrindo o `index.html` direto e em qualquer hospedagem comum (basta enviar os arquivos para a pasta `public_html`), com todos os caminhos relativos.

### Identidade visual
- **Logo:** hexágono amarelo com o ícone de um **forcado** (cabeçal em "U" de escora) em traço azul-petróleo, e ao lado "ARGENTO" com uma barra e "escoramentos" embaixo. Está em SVG em `assets/img/logo.svg` e `logo-full.svg`.
- **Cores:** fundo escuro `#0b2229` (ink), azul-petróleo `#164b57` / `#1f6272`, amarelo `#fee45b` (destaques e botões principais), papel `#f4f2ec` e areia `#e9e5db` nas seções claras.
- **Tipografia:** títulos grandes, pesados e condensados (Archivo 800–900, largura ~80–90). Rótulos em monoespaçada, em caixa alta, com espaçamento entre letras.
- **Motivos gráficos:** hexágonos (selos, marcadores do mapa, avatares), grade de "planta técnica" ao fundo, linhas amarelas.
- As seções alternam fundo claro e escuro. O site precisa funcionar bem no celular, sem rolagem horizontal, e respeitar `prefers-reduced-motion`, com uma exceção: a faixa de obras continua passando, só mais devagar (120s por ciclo).

### Estrutura, de cima para baixo
1. **Intro animada com botão "Pular intro →"** (também pula com Esc ou Enter). Fundo escuro com grade em movimento; o hexágono do logo se desenha, o forcado se monta peça por peça, as letras de "ARGENTO" sobem, aparecem a barra amarela e "escoramentos", a frase "Sustentamos a estrutura. Você constrói o futuro." e um contador de 0 a 100% "carregando estrutura". Duas placas fecham a tela e se abrem revelando o site.
2. **Topo fixo** com o logo e os links Soluções, Como funciona (abre o raio-X), Obras, Processo, Localização e Contato (sem botão de orçamento). O topo fica **sempre parado**: não some ao rolar. No celular o fundo é sólido, sem desfoque, para a rolagem não engasgar. Barra fina amarela de progresso da leitura no alto da página.
3. **Menu do celular** (botão ☰): lista compacta em cartões, cada um com ícone amarelo e seta (Soluções, Como funciona, Obras, Processo, Localização, Contato). O item da seção atual fica destacado. No rodapé do menu: botão "WhatsApp" (largura inteira) e o contato da gerente comercial.
4. **Capa (hero):** rótulo "Escoramento metálico · Engenharia · Obras de concreto"; título "Sustentamos a **estrutura.**" com "Você constrói o futuro." em fonte fina; texto curto; um único botão amarelo "Ver obras realizadas →"; atalho em pílula "★ Obra em destaque · Hospital Barra D'Or · Barra da Tijuca". À direita, três fotos de obras em estilo polaroide que se mexem com o mouse, um selo "Projeto · Entrega · Montagem · Retirada" e o desenho de uma torre de escoramento ao fundo. **Sem números/estatísticas na capa.**
5. **Faixa de obras sempre em movimento, fina e discreta** (cerca de 40px de altura): fundo azul-escuro `#0f2e37` com um fio claro em cima e embaixo, texto pequeno em maiúsculas na fonte JetBrains Mono (0,74rem, espaçado, cinza-claro) e as bordas esquerda/direita esmaecendo. Passa da direita para a esquerda, em loop contínuo e sem pulos (a lista é duplicada no código e animada de 0 a -50%, 70s por ciclo; pausa ao passar o mouse). Nomes: ★ Hospital Barra D'Or · Barra da Tijuca, RJ (único item em amarelo) / FAETEC · RJ / Tribunal de Justiça · MG / Epic Tower · Sorriso, MT / Escola Técnica · Paranoá, DF / SESC · Rio das Ostras, RJ / SESC · Itaperuna, RJ / Recuperação de Viaduto · RJ / Escola · Saquarema, RJ / Centro de Convenções · RJ, separados por pequenos hexágonos amarelos. Nada de faixa amarela grande.
6. **01 — Soluções:** **carrossel lateral** (arrastar para o lado, com setas e marcadores) de 6 cartões iguais em que a **foto real ocupa o cartão inteiro**, com um degradê escuro embaixo e, por cima, o selo hexagonal amarelo com a letra, o título e o texto em branco. Texto de abertura da seção: "Reunimos equipamento, engenharia e logística num só parceiro — sem você precisar coordenar três fornecedores." Ordem: A Torres de escoramento · B Escoramento de lajes · C Projeto de escoramento (texto: "Dimensionamento conforme a ABNT NBR 15696, com projeto executivo de locação das peças e assinatura de responsabilidade técnica (ART). O equipamento certo, na quantidade certa.") · D Vigas e pilares · E Infraestrutura & recuperação estrutural · F Logística, montagem e retirada (texto: "Apoio técnico da montagem até a retirada no final da obra.", com o link "Ver o processo →" em amarelo). Desktop mostra 3 por vez, tablet 2 e celular ~1,2.
7. **02 — Raio-X do escoramento:** faixa escura com o título "Entenda, peça por peça, o que segura uma laje.", uma frase curta e o botão amarelo **"Ver o raio-X →"**. O botão abre uma **tela própria** (janela por cima do site, tela cheia no celular) com o diagrama SVG interativo de uma laje escorada que **se monta ao abrir** (escoras sobem, depois forcados, vigas, barrotes e a laje) e 7 pontos numerados clicáveis (laje, barrotes, vigas, forcado, escora, contraventamento, base). Cada ponto destaca a peça e mostra num painel a explicação e uma dica técnica, com setas e marcadores.
8. **03 — Obras:**
   - Bloco "★ Obra em destaque" do **Hospital Barra D'Or** (Barra da Tijuca, RJ, segmento Saúde): texto, três pontos (cargas elevadas, entreforros técnicos, cronograma sem folga) e o botão "Ver no mapa". A imagem é uma **vista aérea por satélite** do prédio, com contorno amarelo e crédito "Esri, Maxar". Quando houver fotos reais em `DESTAQUE.fotos`, o bloco vira uma galeria.
   - Galeria em mosaico com **filtro por estado** (Todas, RJ, MG, MT, DF). Cada obra abre um **lightbox** com setas, teclado, deslizar no celular e miniaturas.
   - Obras: FAETEC (RJ), Tribunal de Justiça (MG), Residencial Epic Tower (Sorriso/MT), Escola Técnica Paranoá (DF), SESC Rio das Ostras (RJ), SESC Itaperuna (RJ), Recuperação Estrutural de Viaduto (RJ), Escola Saquarema (RJ) e Centro de Convenções (RJ).
9. **04 — Processo:** "Seis etapas. Zero improviso." Linha do tempo vertical cuja linha amarela se preenche com a rolagem: conversa e levantamento → projeto de escoramento → proposta clara → entrega programada → montagem e acompanhamento → desforma e retirada. Abaixo, quatro pilares: Segurança normativa (NBR 15696, NR-18, NR-35), Ritmo da obra, Engenharia de verdade e Gente que atende.
10. **05 — Localização:** seção escura com o título "Onde a gente **já está.**" e o texto "Veja no mapa a sede da Argento e as obras em andamento. Use os filtros para mostrar só a sede, só as obras, ou tudo junto." Abaixo, o mapa interativo:
    - **Mapa Leaflet somente em satélite** (Esri World Imagery + rótulos World_Boundaries_and_Places + ruas World_Transportation a partir do zoom 12), zoom até 18. Filtros Sede, Obras e Ver tudo.
    - Marcadores hexagonais amarelos: a sede com o logo, cada obra com a sigla do estado e o Barra D'Or com ★.
    - Balões com foto, nome e os botões "Ver galeria", **"Ver de perto"** (voa até o local no zoom 17) e **"Como chegar"**. Obras sem endereço público confirmado são marcadas `aprox: true` em `data.js`: o pino fica no centro da cidade, o balão mostra "Localização aproximada (cidade)" e só tem "Ver galeria".
    - Localizações confirmadas: Hospital Barra D'Or (`-22.98446, -43.36282`, ao lado do Via Parque) e Escola Técnica do Paranoá (`-15.7808, -47.7849`, ao lado do Estádio JK). As demais são aproximadas.
    - Botão amarelo "Como chegar ↗" no canto do mapa.
11. **06 — Contato:** título "Vamos sustentar a sua **próxima obra?**" e o texto "Fale direto com a equipe técnica. Envie plantas, fotos ou só uma ideia do que precisa — a gente ajuda a transformar em projeto." Logo abaixo, "Alguma dúvida?" com o botão amarelo **"Chamar no WhatsApp"**, que abre a conversa com a mensagem "Olá, Bibiana! Vim pelo site da Argento Escoramentos e tenho uma dúvida." Cartões:
    - Destaque da **Bibiana Lemos Mendes Vassallo — Gerente Comercial — +55 21 99973-2284**, com botões WhatsApp e Ligar.
    - E-mail.
    - **Horário de funcionamento**, com um aviso "Aberto agora / Fechado agora" calculado pelo horário de São Paulo (`businessHours` em `config.js`).
12. **Rodapé** com logo, links, contato da gerente comercial, WhatsApp e endereço.

### Elementos fixos na tela
- **Um único botão redondo flutuante**, no canto inferior direito: **WhatsApp** (verde). Abre a conversa com "Olá, Bibiana! Vim pelo site da Argento Escoramentos e gostaria de mais informações." Ele some enquanto o menu do celular está aberto. **Não há botão flutuante de mapa nem de assistente.**
- **"Como chegar"** (balões do mapa e botão amarelo no canto do mapa): abre uma janela com o nome do local e 4 opções, **Uber, Mapas do iPhone, Waze e Google Maps**, cada uma com a rota até aquele local. No celular a janela sobe de baixo da tela.

### Dados (editáveis em `assets/js/config.js`)
- WhatsApp e telefone: **+55 21 99973-2284** (links `wa.me/5521999732284` e `tel:+5521999732284`). O número aparece escrito sempre neste formato: "+55 21 99973-2284".
- Contato: **Bibiana Lemos Mendes Vassallo**, **Gerente Comercial**.
- Pendentes (provisórios): **e-mail** (`contato@argentoescoramentos.com.br`), **endereço da sede** e coordenadas do pino (hoje no centro do Rio), **horário** (Seg. a sex., 8h às 18h · Sáb., 8h às 12h).
- Hospital Barra D'Or (unidade nova, ao lado do Via Parque): coordenadas `-22.98446, -43.36282`.

### Regras de conteúdo
- **O site não tem nada de "solicitar orçamento"**: nenhum botão, seção, formulário ou simulador de orçamento (a Argento não trabalha assim).
- **O site não tem assistente virtual / chatbot / IA**: nenhum botão "Fale com a assistente". Dúvidas e contato comercial são sempre pelo **WhatsApp** da gerente comercial.
- Não inventar números da empresa (anos, obras, clientes). Não usar fotos de terceiros sem licença.
- A seção de avaliações foi removida. Se voltar, usar só depoimentos reais de clientes, com autorização; nunca textos inventados.

---

## Pendências antes de publicar
1. Endereço real da sede (atualiza contato, rodapé, pino do mapa e "Como chegar").
2. E-mail real e horário de atendimento.
3. Endereços das obras sem localização confirmada (FAETEC, TJ-MG, Epic Tower, SESC Rio das Ostras, SESC Itaperuna, viaduto, escola de Saquarema e centro de convenções), para tirar o "aproximada" dos pinos.
4. Fotos reais do Hospital Barra D'Or (de preferência a fachada e o escoramento durante a obra), para trocar a vista aérea.
5. Fotos originais das obras em alta resolução, se existirem (as atuais vieram do Canva, com ~700 px).
