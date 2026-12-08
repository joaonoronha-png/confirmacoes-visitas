# Confirmação de visitas · Avanço Realizações

Sistema simples para confirmar visitas de clientes (leads) aos empreendimentos da Avanço, com as respostas caindo numa planilha do Google.

## Como funciona

1. **Coordenador** abre `coordenador.html`, escolhe imobiliária, corretor, cliente, empreendimento (o endereço entra sozinho), data e hora, e clica em **Gerar link e registrar visita**.
   - A visita entra na planilha como **Pendente**.
   - Sai uma mensagem pronta, que o coordenador manda para o corretor pelo WhatsApp.
2. **Corretor** encaminha a mensagem ao cliente.
3. **Cliente** abre o link e vê a página com a marca da imobiliária do corretor (Lopes, Sawala, Somma, Patrimóvel, ou o nome do autônomo), com o selo da Avanço no canto. Toca em **Sim** ou **Não** (com motivo e sugestão de novo horário).
   - A linha da planilha muda para **Confirmado** ou **Não vai**, com motivo e hora da resposta.
   - O WhatsApp do cliente abre com a resposta pronta, endereçada ao corretor.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página que o cliente abre |
| `coordenador.html` | Tela do coordenador para gerar os links |
| `assets/config.js` | **Empreendimentos, endereços, imobiliárias e a URL da planilha.** É o único arquivo que precisa editar no dia a dia |
| `planilha/Codigo.gs` | Script que vai dentro da planilha do Google |

## Conectar a planilha (uma vez só)

1. Crie uma planilha no Google Sheets (na conta da empresa, ou na sua e compartilhe com a empresa).
2. Menu **Extensões → Apps Script**. Apague o que tiver, cole o conteúdo de `planilha/Codigo.gs` e salve.
3. No topo, escolha a função **configurar** e clique em **Executar**. O Google vai pedir autorização: é o Google perguntando se o *script* pode mexer *nessa planilha*. Aceite (em "Avançado → Acessar", se aparecer o aviso de app não verificado).
4. **Implantar → Nova implantação → App da Web**. "Executar como": **Eu**. "Quem pode acessar": **Qualquer pessoa**. Implantar.
5. Copie a URL que termina em `/exec` e cole em `assets/config.js`, no `SCRIPT_URL`.

A aba **Visitas** é criada com colunas, filtro e cores de status (verde confirmado, vermelho não vai, amarelo pendente).

## Personalizar

- **Novo empreendimento ou endereço**: edite `EMPREENDIMENTOS` em `assets/config.js`.
- **Nova imobiliária**: acrescente em `IMOBILIARIAS` (nome, subtítulo e cor). Para usar o logo de verdade, coloque o arquivo em `assets/` e preencha `logo`.
- **Corretor autônomo**: na tela do coordenador, escolha "Corretor autônomo / outra" e digite o nome que deve aparecer no topo.
