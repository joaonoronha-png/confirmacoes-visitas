# Jarvis: o que fazer com o Sanderson

## 1. Perguntas para ele
1. **Duração:** quando marcar um compromisso por voz, quer que o Jarvis deixe **1 hora como padrão** ou que **pergunte quanto tempo dura**?
2. **Resumo das 8h:** prefere que o celular **fale em voz alta** ou **só a notificação**?
3. **Voz:** a voz do Jarvis está boa?
4. **Agenda:** ver até **6 meses à frente** está bom?
5. **Segurança:** como prefere?
   - **(a) Como está:** você pede, o Jarvis faz, explica o que fez e mostra **Desfazer** (volta exatamente como estava, no Jarvis e no Outlook).
   - **(b) Com confirmação:** antes de fazer, aparece "Vou fazer X. Confirma?" com o botão **Confirmar** (é só tocar, não precisa falar). Depois de feito, continua tendo o **Desfazer**.
   - Pode ser só para ações perigosas (cancelar, mover/copiar vários de uma vez) ou para tudo.

## 2. Regravar o "E aí Amigo" com a voz dele
1. **Ajustes › Acessibilidade › Atalhos Vocais**.
2. Toque no **Amigo** › **Apagar** (ou Regravar).
3. **Adicionar Ação** › **Atalho** › **Amigo**.
4. Frase: **E aí Amigo**. **Ele** fala 3 vezes.
5. Se aparecer "Melhore Recursos de Auxílio por Voz", toque em **Não Compartilhar**.

## 3. Terminar o atalho (diálogo)
No app **Atalhos**, abra os **3 pontinhos** do **Amigo**. Hoje está assim:

> Repetir 5 vezes → Ditar texto → Obter conteúdo de URL → Obter Valor para **reply** → Falar → Obter Valor para **continuar** → **Se Tamanho do Arquivo…** (errado) → Caso Contrário → Terminar Se → Parar Repetição

Falta corrigir o **Se**:
1. No **Se**, toque em **Tamanho do Arquivo** e troque pelo **Valor do Dicionário** (o próprio valor; se aparecer tipo, escolha **Texto**).
2. **Condição:** **é**. No campo de texto, digite `nao` (sem acento).
3. Em **Buscar Ações**, digite **parar** e escolha **Parar Este Atalho** (ou "Interromper Este Atalho").
4. Arraste essa ação para **entre o "Se" e o "Caso Contrário"**.

Tem que ficar:
> **Se** Valor do Dicionário **é** nao → **Parar Este Atalho** → Caso Contrário → Terminar Se → Parar Repetição

**Teste:** celular fora do silencioso → **"E aí Amigo"** → espere ouvir → "marca uma reunião de teste amanhã às 10".
Se o Jarvis perguntar algo, o atalho **volta a ouvir sozinho**: responda (ex.: "meia hora"). Depois apague a reunião de teste.

## 4. Voz do atalho (já feito)
- Bloco **Falar**: Idioma **Português (Brasil)**, Voz **Felipe (Aprimorada)**.

## Lembretes
- A **chave** do atalho é como uma senha: não mande para ninguém e **não revogue** (o atalho para de funcionar).
- Se o celular for perdido: Jarvis › Ajustes › **Revogar chave**.

## Ideias
- **Histórico:** uma tela com tudo o que o Jarvis fez (por dia, com hora, resumo e botão **Desfazer**). No computador fica na barra da esquerda; no celular, em Ajustes. *Fica para quando tiver crédito no Lovable.*
